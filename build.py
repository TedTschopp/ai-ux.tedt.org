#!/usr/bin/env python3
"""Build the local release. Never publish, change DNS or push to a remote."""
import sys,os,shutil,hashlib,csv,io,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent/'app'))
import catalog as cat
import pages
import approval
import web_coverage

def series_links():
    return '\n'.join(f'''- [{v["title"]}](./learn/{k}/)
- [{v["label"]} controls](./downloads/{k}-components.zip)
- [{v["label"]} examples](./downloads/{k}-examples.zip)''' for k,v in cat.SERIES.items())

def build(dest,live=False):
    data=cat.compile_data(cat.records())
    directory={r['id']:r for r in data['patterns']}
    version=data['version']
    def put(path,body):
        f=dest/path
        f.parent.mkdir(exist_ok=True,parents=True)
        f.write_bytes(body.encode('utf8') if isinstance(body,str) else body)
    def page(route,title,body,tab='Patterns',description=None):
        put(route+'index.html',pages.wrap(body,title,data,route,tab,description,live))
    for f in (cat.ROOT/'assets').rglob('*'):
        if not f.is_file() or f.name.startswith('.') or f.name=='icons.json': continue
        if live and f.parent.name=='header' and f.name!='embed.css':continue
        put(f.relative_to(cat.ROOT),f.read_bytes())
    inventory=web_coverage.inventory(data)
    put('coverage.json',cat.dump(inventory))
    put('downloads/web-coverage.csv',web_coverage.csv_data(inventory))
    put('patterns.json',cat.dump(data))
    put('version.json',cat.dump(dict(version=version,count=len(directory),mode='candidate' if live else 'local')))
    put('.nojekyll','')
    put('robots.txt',('User-agent: *\nAllow: /\nSitemap: '+cat.BASE+'sitemap.xml\n') if live else 'User-agent: *\nDisallow: /\n')
    put('llms.txt',f"""# AI-UX design patterns
> {len(directory)} patterns by ID and user task. Catalog release {version}. Resolve paths against the current origin.

- [Catalog and original sources](./patterns.json)
- [Instructions and installation](./agents/)
- [Download the AI-UX skill](./downloads/ai-ux.zip)
- [Example record](./patterns/UX176/index.json)
- [Example Markdown](./patterns/UX176/index.md)
- [Guided comparisons](./learn/)
- [Approval examples](./learn/approval/)
- [Reusable web components](./downloads/approval-components.zip)
- [Four running host applications](./downloads/approval-examples.zip)

- [Privacy choices and masking](./learn/privacy/)
- [Reusable privacy controls](./downloads/privacy-components.zip)
- [Privacy example applications](./downloads/privacy-examples.zip)

- [Limit permissions](./learn/permissions/)
- [Action and one-time permission controls](./downloads/permissions-components.zip)
- [Permission example applications](./downloads/permissions-examples.zip)
- [Inspect a claim](./learn/evidence/)
- [Citation and evidence controls](./downloads/evidence-components.zip)
- [Evidence example applications](./downloads/evidence-examples.zip)

- [Recover an order](./learn/recovery/)
- [Recovery controls](./downloads/recovery-components.zip)
- [Order recovery demonstrations](./downloads/recovery-examples.zip)
- [Share a trip plan](./learn/sharing/)
- [Consent controls](./downloads/sharing-components.zip)
- [Trip sharing examples](./downloads/sharing-examples.zip)
- [Organize a photo library](./learn/studio/)
- [Agent controls](./downloads/studio-components.zip)
- [Photo library examples](./downloads/studio-examples.zip)
- [Run a print desk](./learn/press/)
- [Delegation controls](./downloads/press-components.zip)
- [Print desk examples](./downloads/press-examples.zip)
- [Get help with a field note](./learn/field/)
- [Feedback and consent controls](./downloads/field-components.zip)
- [Field note examples](./downloads/field-examples.zip)
- [Check a museum label](./learn/museum/)
- [Evidence and trust controls](./downloads/museum-components.zip)
- [Museum label examples](./downloads/museum-examples.zip)
- [Plan a stargazing night](./learn/sky/)
- [Context and personalization controls](./downloads/sky-components.zip)
- [Stargazing examples](./downloads/sky-examples.zip)
- [Visit the workshop](./learn/workshop/)
- [Sign-in and security controls](./downloads/workshop-components.zip)
- [Workshop access examples](./downloads/workshop-examples.zip)
- [Produce a radio show](./learn/radio/)
- [Agent coordination controls](./downloads/radio-components.zip)
- [Radio production examples](./downloads/radio-examples.zip)
- [Pack for a camping trip](./learn/market/)
- [Shopping and payment controls](./downloads/market-components.zip)
- [Shopping and payments examples](./downloads/market-examples.zip)
- [Design a train timetable](./learn/blueprint/)
- [Design system controls](./downloads/blueprint-components.zip)
- [Design system workflows examples](./downloads/blueprint-examples.zip)
- [Explore bike trips](./learn/cycle/)
- [Data visualization controls](./downloads/cycle-components.zip)
- [Data visualization examples](./downloads/cycle-examples.zip)
- [Light a night garden](./learn/glow/)
- [Visual feedback controls](./downloads/glow-components.zip)
- [Visual feedback examples](./downloads/glow-examples.zip)
{series_links()}
- [Web implementation coverage for each ID](./coverage.json)

{', '.join(cat.WEB_IDS)} have interactive comparisons. For UX253–UX259 test the actual effects of validation, repair and repeated actions. UX319 and UX341 simulate transcripts and tactile timing visually. Verify native behavior separately. For UX230 and UX232 follow each claim to its passage and inspect scope, date and limitations. For UX166 and UX178 test a different action, a new request, and a retry of the same request separately. The browser simulates effects. Verify service behavior independently. UX283 and UX284 are retired. Replace implicit agreement and bundled offers with UX270 and a receipt that reports the actual choice. Never implement implied consent. UX295 is a detection target only. Use UX294 or another approved recovery method. Never collect personal answers. Only the component archives are for reuse. The example applications contain deliberate failures.

Search patterns by id, name, description, category and aliases. Use each record's path plus index.json or index.md. Keep IDs and version together. Use status to distinguish illustrations and proposed checks from tested implementations. Respect the host design system. Do not implement a discouraged example.

Investigate before editing. When fixes are requested, repair and test confirmed issues in scope. Propose uncertain changes separately. Wait for explicit approval on those changes and continue independent confirmed work. Do not take public or irreversible actions when testing.
""")
    page('','AI design patterns',pages.catalog(data))
    page('learn/','Guided comparisons',pages.learn(),'Learn')
    page('learn/approval/','Approve an agent action',approval.lesson(directory),'Learn')
    page('learn/privacy/','Make a privacy choice',approval.lesson(directory,'privacy'),'Learn')
    page('learn/evidence/','Inspect a claim',approval.lesson(directory,'evidence'),'Learn')
    page('learn/recovery/','Recover an order',approval.lesson(directory,'recovery'),'Learn')
    page('learn/sharing/','Share a trip plan',approval.lesson(directory,'sharing'),'Learn')
    page('learn/studio/','Organize a photo library',approval.lesson(directory,'studio'),'Learn')
    page('learn/press/','Run a print desk',approval.lesson(directory,'press'),'Learn')
    page('learn/field/','Get help with a field note',approval.lesson(directory,'field'),'Learn')
    page('learn/museum/','Check a museum label',approval.lesson(directory,'museum'),'Learn')
    page('learn/sky/','Plan a stargazing night',approval.lesson(directory,'sky'),'Learn')
    page('learn/workshop/','Visit the workshop',approval.lesson(directory,'workshop'),'Learn')
    page('learn/radio/','Produce a radio show',approval.lesson(directory,'radio'),'Learn')
    page('learn/market/','Pack for a camping trip',approval.lesson(directory,'market'),'Learn')
    page('learn/blueprint/','Design a train timetable',approval.lesson(directory,'blueprint'),'Learn')
    page('learn/cycle/','Explore bike trips',approval.lesson(directory,'cycle'),'Learn')
    page('learn/glow/','Light a night garden',approval.lesson(directory,'glow'),'Learn')
    for key,row in cat.SERIES.items():
        page('learn/'+key+'/',row['title'],approval.lesson(directory,key),'Learn')
    page('coverage/','Web coverage',web_coverage.page(inventory))
    page('learn/permissions/','Limit permissions',approval.lesson(directory,'permissions'),'Learn')
    page('agents/','For coding agents',pages.agents(data),'For agents')
    page('sources/','Source directory',pages.sources(data),'Sources')
    buf=io.StringIO();w=csv.writer(buf)
    w.writerow(['Pattern ID','Name','Category','Description','Page','Aliases','References','Product examples','Status'])
    def safe(s): return "'"+s if s.lstrip().startswith(('=','+','-','@')) else s
    for uid,r in directory.items():
        route=r['path'].lstrip('/')
        page(route,uid+' · '+r['name'],pages.pattern(r,data,directory),description=cat.reference_summary(r))
        put(route+'index.md',cat.markdown(r,data))
        put(route+'index.json',cat.dump(r))
        w.writerow(map(safe,[uid,r['name'],r['category'],r['description'],r['url'],' | '.join(r['aliases']),
            '\n'.join(t['source']+' · '+t['title']+' ['+t['access']+'] '+t['url'] for t in r['references']),
            '\n'.join(t['title']+' '+t['url'] for t in r['examples']),'Discouraged · Interactive '+r['web']['replacement']+' correction' if r['discouraged'] and r['status']['interactive'] else 'Discouraged' if r['discouraged'] else ('Interactive web component' if r['status']['interactive'] else 'Reference')]))
    put('downloads/patterns.csv','\ufeff'+buf.getvalue())
    cat.pack(dest/'downloads/ai-ux.zip',cat.skill_files(data))
    approval.package(put,dest)
    urls=[cat.BASE+p for p in ('','agents/','learn/','learn/approval/','learn/privacy/','learn/permissions/','learn/evidence/','learn/recovery/','learn/sharing/','learn/studio/','learn/press/','learn/field/','learn/museum/','learn/sky/','learn/workshop/','learn/radio/','learn/market/','learn/blueprint/','learn/cycle/','learn/glow/',*('learn/'+k+'/' for k in cat.SERIES),'coverage/','sources/')]+[r['url'] for r in directory.values()]
    put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+url+'</loc></url>\n' for url in urls)+'</urlset>')
    print(version,len(directory),'records,',len(urls),'pages')

def main():
    live=sys.argv[1:]==['--candidate']
    if sys.argv[1:] and not live:raise SystemExit('Usage: python3 build.py [--candidate]')
    out=cat.ROOT/('candidate' if live else 'dist')
    with tempfile.TemporaryDirectory(dir=cat.ROOT,prefix='.build-') as tmp:
        ready=Path(tmp)/'site'
        build(ready,live)
        if out.exists():
            if out.is_symlink() or not (out/'version.json').is_file():raise RuntimeError('Unexpected output folder')
            out.rename(Path(tmp)/'old')
        ready.rename(out)
if __name__=='__main__': main()
