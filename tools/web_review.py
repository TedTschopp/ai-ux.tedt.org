"""Run a complete, nonoverlapping plan from the generated catalog and verify its evidence."""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import subprocess
from threading import Thread
import traceback

HOSTS = ('javascript', 'react', 'angular', 'vue')
ENGINES = ('chromium', 'webkit')
MODES = ('standalone', 'catalog')
HOST_MATRIX = {(engine, host) for engine in ENGINES for host in HOSTS}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return Path(path).read_text(encoding='utf-8')


def load(path):
    return json.loads(read(path))


def inventory(root):
    data = load(root/'dist/patterns.json')
    grouped = defaultdict(list)
    keys = set()
    for p in data['patterns']:
        key = p['id']
        require(key not in keys and re.fullmatch(r'UX[0-9]{3,6}', key), f'Invalid or duplicate ID {key}')
        keys.add(key)
        if not p['status']['interactive']:
            require(not p.get('web'), f'Unchecked implementation on {key}')
            continue
        name = p['web']['group']
        require(re.fullmatch('[a-z][a-z0-9-]*', name) and name != 'hosts', f'Invalid group {name}')
        grouped[name].append(key)
    declared = {p.parent.parent.name for p in (root/'web').glob('*/tests/hosts.cjs') if p.parent.parent.name != 'node_modules'}
    require(declared|{'approval'} == set(grouped), f'Catalog and web host folders differ: {declared ^ (set(grouped)-{"approval"})}')
    counts = load(root/'dist/coverage.json')['counts']
    require(set(counts.values()) == {sum(map(len, grouped.values()))}, 'Coverage differs between capabilities')
    return data['version'], dict(grouped)


def plan(groups, workers):
    # Allocate large groups first. All three runs of a group stay together.
    require(1 <= workers <= len(groups), 'Invalid number of partitions')
    packs = [[] for _ in range(workers)]
    weights = [0]*workers
    for g in sorted(groups, key=lambda g: (-len(groups[g]),g)):
        i = min(range(workers), key=lambda n: weights[n])
        packs[i].append(g)
        weights[i] += len(groups[g]) + 4 + (6 if g == 'approval' else 0)
    require(Counter(x for pack in packs for x in pack) == Counter(groups.keys()), 'Missing or repeated family')
    return packs


@dataclass(frozen=True)
class Task:
    script: str
    report: str
    group: str
    mode: str = ''


def cases(g):
    package = g!='approval'
    stem = g if package else 'hosts'
    folder = f'web/{g}' if package else 'web'
    if package:
        yield Task(f'tests/{g}.cjs', f'{g}-packages.json', g)
    else:
        yield Task('tests/browser.cjs', 'browser-results.json', g)
        yield Task('tests/packages.cjs', 'packages.json', g)
        yield Task('tests/decisions.cjs', 'decisions.json', g)
    for mode in MODES:
        yield Task(folder+'/tests/hosts.cjs', stem+'-'+mode+'.json', g, mode)


def validate(task, data, keys):
    identity = task.report
    records = data if isinstance(data,list) else [data]
    require(records, 'Empty report '+identity)
    c = Counter()
    for r in records:
        require(not any(r.get(k) for k in ['issues','failures','errors']), f'Failing checks in {identity}')
        scans = r.get('scans', r.get('scan',[]))
        for s in scans:
            if isinstance(s, dict):
                require(not s.get('violations') and not s.get('issues'), f'Accessibility issue in {identity}')
            else:
                require(s[2] == 0 and s[1] > 0, f'Failed scan in {identity}')
            c['scans'] += 1
        if not task.mode:
            continue
        require(len(records)==1 and r['mode']==task.mode, 'Wrong host test '+identity)
        require(len(r['runs'])==8 and {(a['engine'],a['host']) for a in r['runs']}==HOST_MATRIX, 'Wrong set of hosts '+identity)
        require(scans and {s['host'] for s in scans}==set(HOSTS), 'Missing host scans '+identity)
        for run in r['runs']:
            require(sorted(run['patterns'])==sorted(keys), f'Incorrect IDs in {identity}')
            require(run['keyboard'] and run['stale'], 'Missing keyboard or stale state check '+identity)
            for field in ['externalRequests','duplicateWrites','duplicateActions','clipboardCalls','realSubmissions']:
                require(not run.get(field), f'{field} in {identity}')
            ev=run['events']
            rejected=ev.get('rejected',ev.get('replaysRejected'))
            require(ev['observed']==ev['delivered']==ev['accepted']+rejected and ev['dropped']==0, f'Dropped or repeated event in {identity}')
            c.update({'runs':1,'hostPatterns':len(keys),'accepted':ev['accepted'],'rejected':rejected,'delivered':ev['delivered']})
    return c


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()


class WebHost(ThreadingHTTPServer):
    request_queue_size = 100


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--root',type=Path,default=Path.cwd())
    cli.add_argument('--partitions',type=int,default=1)
    cli.add_argument('--part',type=int,help='One-based index. Omit it to run every partition.')
    cli.add_argument('--groups',nargs='+',help='Limit local work to named families. Incomplete coverage is labeled.')
    cli.add_argument('--jobs',type=int,default=1)
    cli.add_argument('--plan',action='store_true')
    cli.add_argument('--existing',action='store_true',help='Only inspect reports already written by this build.')
    cli.add_argument('--output',type=Path)
    args=cli.parse_args()
    root=args.root.resolve()
    dataVersion, groups = inventory(root)
    require(not (args.groups and (args.part is not None or args.partitions!=1)), 'Use a single selection method')
    packs=plan(groups,args.partitions)
    for i,pack in enumerate(packs):
        print(f'{i+1}/{len(packs)}',sum(len(groups[k]) for k in pack),'patterns',', '.join(pack),flush=True)
    if args.plan:
        return
    if args.part is not None:
        require(1<=args.part<=len(packs), 'Missing partition')
        packs=[packs[args.part-1]]
    if args.groups:
        require(set(args.groups)<=set(groups) and len(set(args.groups))==len(args.groups), 'Invalid group selection')
        packs=[args.groups]
    selected=[g for pack in packs for g in pack]
    tasks=[task for g in selected for task in cases(g)]
    require(len({task.report for task in tasks})==len(tasks), 'Overlapping reports')
    require(all((root/task.script).is_file() for task in tasks),'Missing entry point')
    require(1<=args.jobs<=8, 'Choose 1 to 8 local jobs')
    reports=root/'review'
    server=None
    if not args.existing:
        reports.mkdir(exist_ok=True)
        server=WebHost(('127.0.0.1',0),partial(Handler,directory=str(root/'dist')))
        Thread(target=server.serve_forever,daemon=True).start()
        port=str(server.server_port)
    complete={}
    failures=[]
    def verify_group(group):
        successes={}
        for task in cases(group):
            path=reports/task.report
            if not args.existing:
                print('Run',task.report,flush=True)
                prior=path.stat().st_mtime_ns if path.exists() else None
                env=dict(os.environ, PORT=port, NODE_PATH=str(root/'web/node_modules'))
                for override in ('REPORT','AIUX_BASE'):
                    env.pop(override,None)
                if task.mode=='catalog':
                    env['AIUX_BASE']='http://127.0.0.1:'+port+'/learn/'+group+'/'
                subprocess.run(['node',task.script],cwd=root,env=env,check=True)
                require(path.is_file() and path.stat().st_mtime_ns!=prior, f'Missing new report for {task.report}')
            successes[task.report]=validate(task,load(path),groups[group])
        return successes
    try:
        with ThreadPoolExecutor(max_workers=args.jobs) as pool:
            futures={pool.submit(verify_group,g):g for g in selected}
            for future in as_completed(futures):
                try:
                    complete.update(future.result())
                except Exception:
                    traceback.print_exc()
                    failures.append(futures[future])
    finally:
        if server:
            server.shutdown()
            server.server_close()
    require(not failures, f'Incomplete suites: {", ".join(failures)}')
    require(set(complete)=={task.report for task in tasks},'Incomplete execution')
    totals=sum(complete.values(), Counter())
    total=sum(len(groups[g]) for g in selected)
    require(totals['runs']==16*len(selected) and totals['hostPatterns']==16*total,'Incomplete coverage')
    summary=dict(catalog=dataVersion,readOnly=args.existing,full=set(selected)==set(groups),groups=sorted(selected),patterns=total,totals=dict(totals),reports=sorted(complete))
    if args.output:
        args.output.write_text(json.dumps(summary,indent=2)+'\n')
    print('Full review' if summary['full'] else 'Partial review',dataVersion,total,'patterns',dict(totals))


if __name__=='__main__':
    main()
