"""Catalog compiler and validation. Python 3 standard library only."""
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from collections import Counter
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT=Path(__file__).resolve().parents[1]
BASE="https://ai-ux.tedt.org/"
ORIGINAL=json.loads((ROOT/'content/original.json').read_text(encoding='utf8'))
FEATURED="UX044 UX176 UX230 UX100 UX270 UX277 UX257 UX555 UX508 UX166 UX178 UX232 UX334 UX341 UX283 UX319 UX448 UX521 UX029 UX198 UX061 UX053 UX183 UX285".split()
SOURCES={r['id']:r for r in ORIGINAL['sources']}
APPROVAL_IDS=('UX176','UX508','UX555')
PRIVACY_IDS=('UX270','UX283','UX277')
PERMISSION_IDS=('UX166','UX178')
EVIDENCE_IDS=('UX230','UX232')
RECOVERY_IDS=('UX257', 'UX253', 'UX254', 'UX255', 'UX256', 'UX258', 'UX259', 'UX319', 'UX341')
SHARING_IDS=('UX274', 'UX265', 'UX266', 'UX267', 'UX268', 'UX269', 'UX271', 'UX272', 'UX273', 'UX275', 'UX276', 'UX280')
STUDIO_IDS=('UX171', 'UX172', 'UX173', 'UX174', 'UX175', 'UX177', 'UX183', 'UX184', 'UX187', 'UX188', 'UX189', 'UX190', 'UX191', 'UX192')
PRESS_IDS=('UX158', 'UX159', 'UX160', 'UX161', 'UX162', 'UX163', 'UX164', 'UX165', 'UX167', 'UX168', 'UX169', 'UX170', 'UX179', 'UX180', 'UX181', 'UX182', 'UX185', 'UX186', 'UX193', 'UX489', 'UX507')
FIELD_IDS=('UX263', 'UX264', 'UX262', 'UX504', 'UX505', 'UX250', 'UX251', 'UX252', 'UX260', 'UX261', 'UX278', 'UX279', 'UX281', 'UX282', 'UX284')
MUSEUM_IDS=('UX236', 'UX231', 'UX506', 'UX233', 'UX235', 'UX224', 'UX225', 'UX226', 'UX227', 'UX228', 'UX229', 'UX234', 'UX237', 'UX238', 'UX239', 'UX240', 'UX241', 'UX242', 'UX246', 'UX247', 'UX243', 'UX244', 'UX245', 'UX248', 'UX249')
SKY_IDS=('UX089', 'UX090', 'UX091', 'UX092', 'UX514', 'UX080', 'UX081', 'UX082', 'UX083', 'UX084', 'UX085', 'UX086', 'UX087', 'UX088', 'UX093', 'UX094', 'UX095', 'UX098', 'UX096', 'UX097', 'UX099', 'UX488')
WORKSHOP_IDS=('UX285', 'UX286', 'UX287', 'UX288', 'UX289', 'UX290', 'UX291', 'UX292', 'UX293', 'UX294', 'UX295', 'UX296', 'UX297', 'UX298', 'UX299', 'UX300', 'UX301', 'UX302', 'UX303', 'UX304')
RADIO_IDS=('UX359', 'UX360', 'UX361', 'UX362', 'UX363', 'UX364', 'UX365', 'UX366', 'UX367', 'UX368', 'UX369', 'UX370', 'UX371', 'UX372', 'UX373', 'UX374', 'UX375', 'UX502', 'UX376', 'UX377', 'UX378', 'UX379', 'UX380', 'UX381', 'UX382', 'UX383', 'UX384', 'UX385', 'UX515')
MARKET_IDS=('UX343', 'UX344', 'UX345', 'UX357', 'UX350', 'UX351', 'UX352', 'UX355', 'UX356', 'UX435', 'UX557', 'UX353', 'UX354', 'UX346', 'UX347', 'UX348', 'UX349', 'UX358', 'UX432', 'UX433', 'UX434')
BLUEPRINT_IDS=('UX490', 'UX491', 'UX492', 'UX551', 'UX553', 'UX554', 'UX496', 'UX493', 'UX498', 'UX497', 'UX494', 'UX495')
CYCLE_IDS=('UX468', 'UX469', 'UX470', 'UX471', 'UX472', 'UX473', 'UX484')
GLOW_IDS=('UX474', 'UX475', 'UX476', 'UX477', 'UX478', 'UX479', 'UX516', 'UX538', 'UX539')
GROUPS={'approval':APPROVAL_IDS,'privacy':PRIVACY_IDS,'permissions':PERMISSION_IDS,'evidence':EVIDENCE_IDS,'recovery':RECOVERY_IDS,'sharing':SHARING_IDS,'studio':STUDIO_IDS,'press':PRESS_IDS,'field':FIELD_IDS,'museum':MUSEUM_IDS,'sky':SKY_IDS,'workshop':WORKSHOP_IDS,'radio':RADIO_IDS,'market':MARKET_IDS,'blueprint':BLUEPRINT_IDS,'cycle':CYCLE_IDS,'glow':GLOW_IDS}
EXPANSION=json.loads((ROOT/'content/lessons.json').read_text(encoding='utf8'))
SERIES={r['group']:r for r in EXPANSION['series']}
if len(SERIES)!=len(EXPANSION['series']):raise ValueError('Repeated lesson group')
for key,row in SERIES.items():
    if key in GROUPS or not re.fullmatch('[a-z]+',key) or not row['ids']:raise ValueError('Invalid lesson group '+key)
    GROUPS[key]=tuple(row['ids'])
WEB_IDS=APPROVAL_IDS+PRIVACY_IDS+PERMISSION_IDS+EVIDENCE_IDS+RECOVERY_IDS+SHARING_IDS+STUDIO_IDS+PRESS_IDS+FIELD_IDS+MUSEUM_IDS+SKY_IDS+WORKSHOP_IDS+RADIO_IDS+MARKET_IDS+BLUEPRINT_IDS+CYCLE_IDS+GLOW_IDS+tuple(k for r in SERIES.values() for k in r['ids'])
if len(set(WEB_IDS))!=len(WEB_IDS):raise ValueError('A pattern was assigned more than once')
HOSTS=('Plain JavaScript','React','Angular','Vue')
def dump(x):
    return json.dumps(x,ensure_ascii=False,sort_keys=True,separators=(',',':'))

def check(ok,why):
    if not ok:
        raise ValueError(why)

def url_ok(url):
    u=urlsplit(url)
    return u.scheme in ('https','http') and u.hostname and not u.username and not re.search(r'[\s<>"]',url)

def records(folder=ROOT/'content/patterns'):
    base={r['id']:r for r in ORIGINAL['patterns']}
    check(set(base)=={'UX%03d'%i for i in range(1,558)},'original ID set')
    ids=set()
    rows=[]
    for f in sorted(folder.glob('*.json')):
        x=json.loads(f.read_text(encoding='utf8'))
        k=x['id']
        check(k not in ids and re.fullmatch('UX[0-9]{3,6}',k) and k==f.stem,'Duplicate or mismatched ID in '+f.name)
        ids.add(k)
        for key in ['cat','name','desc']:
            check(isinstance(x[key],str) and x[key].strip(),k+' '+key)
        if k in base:
            for key in ['refs','cases']:
                check(x[key]==base[k][key],k+' original '+key+' changed, reconcile original evidence first')
        refs=x.get('refs',[]);cases=x.get('cases',[])
        check(isinstance(refs,list) and isinstance(cases,list),k+' links')
        for item in refs+cases:
            check(item['src'] in SOURCES and url_ok(item['url']) and item['title'],k+' invalid source')
        for r in refs:
            check(r['access'] and r['kind'],k+' reference labels')
        for fail in x.get('failures',[]):
            check(all(str(fail[a]).strip() for a in ('name','detect','impact','repair','test')),k+' incomplete failure')
        aliases=list(dict.fromkeys(x.get('aliases',[])+[r['title'] for r in refs if r['title'].casefold()!=x['name'].casefold()]))
        check(all(isinstance(a,str) and a.strip() for a in aliases),k+' alternate terms')
        path='patterns/'+k+'/'
        status={'reference':True,'illustration':k in FEATURED,'reviewNotes':bool(x.get('failures')),'interactive':False,'verifiedComponents':[],'verifiedTests':[]}
        web={}
        if k in WEB_IDS:
            spec=x['web']
            check(all(spec[f] for f in ('purpose','keyboard','exceptions','states','lesson','steps','component')),k+' incomplete web example')
            check(all(f.get('exception') and f.get('areas') for f in x['failures']),k+' incomplete review checks')
            group=next(key for key,ids in GROUPS.items() if k in ids)
            folder='web' if group=='approval' else 'web/'+group
            test=group
            web={'web':dict(**spec,group=group,hosts=list(HOSTS),comparison=BASE+'learn/'+group+'/?pattern='+k,
                            components=BASE+'downloads/'+group+'-components.zip',examples=BASE+'downloads/'+group+'-examples.zip')}
            status.update(interactive=True,verifiedComponents=[spec['component']],verifiedTests=[folder+'/tests/'+test+'.test.mjs',folder+'/tests/hosts.cjs'],comparison=True)
            if x.get('discouraged'):
                check(spec.get('role')=='correction-only' and spec.get('replacement') in x['related'],k+' missing safe alternative')
                status.update(verifiedComponents=[],verifiedCorrections=[spec['component']])
        rows.append(dict(id=k,category=x['cat'],name=x['name'],description=x['desc'],aliases=aliases,original=k in base,
            url=BASE+path,markdown=BASE+path+'index.md',json=BASE+path+'index.json',path='/'+path,
            references=[dict(r,source=SOURCES[r['src']]['short']) for r in refs],
            examples=[dict(r,source=SOURCES[r['src']]['short']) for r in cases],
            related=x.get('related',[]),guidance=x.get('guidance',''),discouraged=x.get('discouraged',False),
            failures=x.get('failures',[]),status=status,**web))
    check(set(WEB_IDS)<=ids,'Unresolved pattern in a lesson')
    check(len({r['web']['component'] for r in rows if r['status']['interactive']})==len(WEB_IDS),'Duplicate component tag')
    check(set(base)<=ids,'Missing original records')
    check(set(FEATURED)<=ids,'Missing featured record')
    for r in rows:
        check(set(r['related'])<=ids and r['id'] not in r['related'],r['id']+' broken relationship')
    for s in SOURCES.values():
        check(url_ok(s['url']),s['short'])
    return rows

def compile_data(rows):
    data=dict(schemaVersion=2,base=BASE,sources=list(SOURCES.values()),patterns=rows)
    key=hashlib.sha256(dump(data).encode()).hexdigest()[:12]
    data['version']=EXPANSION['version']+'+'+key
    return data

def pack(path,files):
    with ZipFile(path,'w') as archive:
        for name,content in sorted(files.items()):
            info=ZipInfo(name,(2026,1,1,0,0,0))
            info.external_attr=0o100644<<16
            archive.writestr(info,content,compress_type=ZIP_DEFLATED,compresslevel=9)

def skill_files(data):
    s=ROOT/'skill/ai-ux'
    payload={f.relative_to(s).as_posix():f.read_bytes() for f in s.rglob('*') if f.is_file() and f.suffix in {'.md','.py','.yaml'} and '__pycache__' not in f.parts}
    payload['references/patterns.json']=dump(data).encode()
    return payload

def reference_summary(r):
    """Keep the source description intact while identifying retired designs first."""
    if not r['discouraged']:
        return r['description']
    alternative=' Use '+r['web']['replacement']+' instead.' if r['status']['interactive'] else ''
    return 'Retired approach.'+alternative+' Historical description — '+r['description']

def markdown(r,data):
    def clean(t):
        return re.sub(r'([\\\[\]\*_\x60<>])',r'\\\1',t.replace('\n',' '))
    listing=[f"# {r['id']} · {clean(r['name'])}",clean(r['category']),clean(reference_summary(r)),
      f"[Canonical page]({r['url']}) · [JSON]({r['json']}) · Release {data['version']}",
      'Reference with illustration.' if r['status']['illustration'] else 'Reference.',
      'No interactive demo, verified tests or verified component package in this release.']
    if r['status']['interactive']:
        web=r['web']
        listing=listing[:-1]+[f"[Try the comparison]({web['comparison']})",web['purpose'],
             ' → '.join(web['states']),web['keyboard'],web['exceptions'],
             ('## Correction only · use '+web['replacement'] if r['discouraged'] else '## Portable code'),f"[{web['component']}]({web['components']}) · [Host examples]({web['examples']})",
             'Web integrations tested with '+', '.join(web['hosts'])+'.',
             (SERIES[web['group']]['limits'] if web['group'] in SERIES else 'These garden scenes are fictional. Verify motion settings, contrast and assistive technology behavior in the target environment.' if web['group']=='glow' else 'These figures are fictional. Verify units, source permissions, time windows and data quality in your own system.' if web['group']=='cycle' else 'These are private design examples. Verify project permissions, revisions and test results in your own environment.' if web['group']=='blueprint' else 'These are fictional purchases. Check real amounts, permissions and receipts in your test environment.' if web['group']=='market' else 'These are fictional production tasks. Verify real agent actions, authority and outcomes in a test environment.' if web['group']=='radio' else 'These are interface simulations. The identity provider and service must enforce the access decision.' if web['group']=='workshop' else 'The plans, accounts and memory stores are simulated. Verify actual retention and downstream inputs separately.' if web['group']=='sky' else 'The exhibits, scores, credentials and runs are simulated. Check real records and service outcomes separately.' if web['group']=='museum' else 'The field notes, people, devices and reports are simulated. Verify actual transfers and saved state in a test environment.' if web['group']=='field' else 'The print desk, jobs, helper, phone and timer are simulated. Check actual worker decisions and saved effects in a test environment.' if web['group']=='press' else 'The album, worker and clock are simulated. Test the real operation log and saved state in an isolated fixture.' if web['group']=='studio' else 'The browser simulates consent decisions. Inspect the actual recipient and enforce scope at delivery.' if web['group']=='sharing' else 'The browser simulates the service, speech and haptic cues. Verify actual effects on the target platform.' if web['group']=='recovery' else 'Fictional excerpts. Review claim scope and source material independently.' if web['group']=='evidence' else 'Browser simulation only. Check each request and prevent repeat effects at the service.' if web['group']=='permissions' else 'Browser simulation only. Enforce the saved preference and access controls in the service.' if web['group']=='privacy' else 'Browser simulation only. Check the current approved revision again in the service before acting.')]
    if r['discouraged']:listing.append('**Discouraged. Do not implement as a recommended pattern.**')
    if r['guidance']: listing+=['## Guidance',clean(r['guidance'])]
    for fail in r['failures']:
        listing += ['## '+clean(fail['name'])]+['**'+label+'.** '+clean(fail[key]) for key,label in [('impact','Impact'),('detect','How to check'),('repair','Correction'),('test','Regression test' if r['status']['interactive'] else 'Proposed regression test')]]
        if 'severity' in fail:listing+=['**Example severity.** '+clean(fail['severity']).capitalize()]
        if 'exception' in fail:
            listing+=['**Check for false alarms.** '+clean(fail['exception']),' · '.join(fail['areas'])]
    if r['related']: listing+=['## Related patterns',' · '.join(f'[{k}](../{k}/index.md)' for k in r['related'])]
    if r['aliases']: listing+=['## Alternate terms',' · '.join(map(clean,r['aliases']))]
    for field,title in [('references','Sources'),('examples','Product examples')]:
        if r[field]:
            listing+=['## '+title]
            for ref in r[field]:
                name=clean(ref['source']+' · '+ref['title'])
                listing.append(f"[{name}](<{ref['url']}>)"+' · '+clean(ref.get('access',ref['kind']))+(' — '+clean(ref['note']) if ref.get('note') else ''))
    return '\n\n'.join(listing)+'\n'
