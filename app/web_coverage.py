"""Inventory from canonical records. The release tests check the declared coverage."""
from html import escape as e
from catalog import BASE,HOSTS,SERIES
from collections import Counter
import csv,io
CHECKS={'specification':'Specifications','interactive':'Interactive examples','comparison':'Comparisons',
        'repair':'Detection and repair checks','portable':'Portable controls',**{k:k for k in HOSTS}}
AREAS=['Accessibility','Privacy','Security','Trust','Consent','Autonomous agent behavior']
def inventory(data):
    patterns=[]
    for p in data['patterns']:
        w=p.get('web',{})
        s=p['status']
        ids=s.get('verifiedComponents',[])+s.get('verifiedCorrections',[])
        checks={'specification':all(w.get(k) for k in ('purpose','states','keyboard','exceptions','steps')),
                'interactive':s['interactive'],'comparison':bool(s.get('comparison') and w.get('comparison')),
                'repair':bool(p['failures'] and s['verifiedTests'] and all(all(f.get(k) for k in ('impact','detect','repair','exception','test')) for f in p['failures'])),
                'portable':bool(ids and w.get('components'))}
        checks.update({h:bool(h in w.get('hosts',[]) and s['verifiedTests']) for h in HOSTS})
        stage='reference'
        if any(checks.values()):stage='complete' if all(checks.values()) else 'partial'
        areas={a if a!='Autonomous actions' else 'Autonomous agent behavior' for f in p['failures'] for a in f.get('areas',[])}
        patterns.append(dict(id=p['id'],name=p['name'],category=p['category'],path=p['path'],status=stage,checks=checks,
           areas=sorted(areas),group=w.get('group',''),components=ids,tests=s['verifiedTests'],comparison=w.get('comparison'),
           correctionOnly=bool(p['discouraged']),failures=len(p['failures']),current=w.get('group')==next(reversed(SERIES))))
    return dict(version=data['version'],platform='web',total=len(patterns),counts={k:sum(p['checks'][k] for p in patterns) for k in CHECKS},patterns=patterns)
def csv_data(report):
    buf=io.StringIO()
    w=csv.writer(buf)
    w.writerow(['ID','Pattern','Category','Web status',*CHECKS.values(),'Correction only','Review areas','Failures','Components','Tests','Pattern URL','Comparison URL'])
    def safe(s):return "'"+s if s.lstrip().startswith(('=','+','-','@')) else s
    for p in report['patterns']:
        w.writerow([p['id'],safe(p['name']),safe(p['category']),p['status'],*('Yes' if p['checks'][k] else 'Pending' for k in CHECKS),
          p['correctionOnly'],' | '.join(p['areas']),p['failures'],' | '.join(p['components']),' | '.join(p['tests']),BASE.rstrip('/')+p['path'],p['comparison'] or ''])
    return '\ufeff'+buf.getvalue()
def page(report):
    patterns=report['patterns']
    total=len(patterns)
    complete=sum(p['status']=='complete' for p in patterns)
    pending=sum(p['status']=='reference' for p in patterns)
    counts=Counter(p['category'] for p in patterns)
    tasks={'glow':'Light a night garden','cycle':'Explore bike trips','blueprint':'Design a train timetable','market':'Pack for a camping trip','radio':'Produce a radio show','workshop':'Visit the workshop','sky':'Plan a stargazing night','museum':'Check a museum label','field':'Get help with a field note','press':'Run a print desk','studio':'Organize a photo library','sharing':'Share a trip plan','recovery':'Recover an order','evidence':'Inspect a claim','permissions':'Limit permissions','privacy':'Make a privacy choice','approval':'Approve an action'}
    tasks={**{k:e(v['title']) for k,v in reversed(SERIES.items())},**tasks}
    series_options=''.join(f'<option value="{k}">{e(v["label"])}</option>' for k,v in reversed(SERIES.items()))
    links=''.join(f'<a href="../learn/{key}/index.html">{name} <b>{sum(p["group"]==key for p in patterns)}</b></a>' for key,name in tasks.items())
    metrics=''.join(f'<div><dt>{e(label)}</dt><dd>{report["counts"][k]} <small>/ {total}</small></dd></div>' for k,label in CHECKS.items())
    options=''.join(f'<option value="{e(name)}">{e(name)} ({count})</option>' for name,count in sorted(counts.items()))
    area_opts=''.join(f'<option>{e(name)}</option>' for name in AREAS)
    rows=''
    for p in sorted(patterns,key=lambda p:(not p['current'],p['status']!='complete',p['id'])):
        ident=p['id']
        dest='../patterns/'+ident+'/index.html'
        cls=p['status']
        label='Correction only' if p['correctionOnly'] else {'complete':'Interactive','reference':'Reference','partial':'Partial'}[cls]
        link=f'<a href="../learn/{p["group"]}/index.html?pattern={ident}">Compare <span>→</span></a>' if p['comparison'] else '<span class="remaining">Web example pending</span>'
        areas=' · '.join(p['areas'])
        rows+=f'''<li data-item="{ident}" data-state="{cls}" data-batch="{p["group"]}" data-topic="{e(p["category"])}" data-areas="{e(areas)}">
<span class="mono">{ident}</span><div><a href="{dest}">{e(p["name"])}</a><small>{e(p["category"])}</small></div>
<span class="avail">{label}</span>{link}</li>'''
    return f"""<article class="coverage"><div class="cov-top"><div><span class="kicker">Implementation progress</span>
<h1>Web coverage<span class="period">.</span></h1>
<p>Explore {total} patterns across {len(counts)} categories. Each pattern counts once, even when several review areas apply.</p></div>
<div class="exports"><a class="button" href="../downloads/web-coverage.csv" download>Download CSV</a> <a class="button" href="../coverage.json" download>JSON</a></div></div>
<section class="cov-overview" aria-label="Catalog progress"><div class="cov-number"><strong>{complete}</strong> of {total} have all nine checks</div>
<div class="track"><span style="width:{complete/total*100:.3f}%"></span></div>
<div class="cov-sub"><span>{pending} reference entries await web examples</span><span>{total-pending-complete} partial</span></div>
<details><summary>See counts by capability and framework</summary><dl>{metrics}</dl>
<p>UX283 and UX284 count only their explicit opt-in corrections. UX295 counts only the UX294 recovery alternative. Their retired behavior appears only in comparisons. Each host uses a portable component. Native toolkits are tracked separately.</p></details></section>
<h2>Working examples</h2><div class="task-links">{links}</div>
<h2>Pattern inventory</h2><div class="cov-inputs">
<label>Pattern<input type="search" id="lookup" placeholder="Search a name or ID"></label>
<label>Coverage<select id="stage"><option value="">All entries</option>{series_options}<option value="glow">Visual feedback</option><option value="cycle">Data visualization</option><option value="blueprint">Design system workflows</option><option value="market">Shopping and payments</option><option value="radio">Radio production</option><option value="workshop">Workshop access</option><option value="sky">Stargazing</option><option value="museum">Museum labels</option><option value="field">Field notes</option><option value="press">Print desk</option><option value="studio">Photo library</option><option value="sharing">Trip sharing</option><option value="recovery">Order recovery</option><option value="complete">Interactive</option><option value="reference">Reference</option><option value="partial">Partial</option></select></label>
<label>Category<select id="topic"><option value="">All categories</option>{options}</select></label>
<label>Documented failure area<select id="area"><option value="">All areas</option>{area_opts}</select></label>
<button id="clear-cov" class="button" type="button">Clear</button></div>
<div class="cov-count" role="status" id="matches">{total} patterns</div>
<ul class="cov-list">{rows}</ul></article>"""
