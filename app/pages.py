import approval
from collections import Counter
from html import escape as e
from urllib.parse import urlencode
from catalog import SERIES, reference_summary, ORIGINAL, BASE, SOURCES, FEATURED, dump
from visuals import GROUPS, icon as I, logo, sketch, sketches

def plural(n,noun):
    return str(n)+' '+noun+('' if n==1 else 's')

def link(r,root=''):
    return root+r['path'].lstrip('/')+'index.html'

def wrap(content,title,data,route='',active='Patterns',desc=None,live=False):
    prefix='../'*route.count('/')
    header='https://tedt.org/assets/global-header/v1/' if live else prefix+'assets/header/'
    fallback=[('Ted Tschopp','https://tedt.org/'),('Tools',prefix+'index.html'),('Learn',prefix+'learn/index.html'),('AI Library',prefix+'agents/index.html')]
    fallback=''.join(f'<a href="{href}">{label}</a>' for label,href in fallback)
    nav=''
    for label,url in [('Patterns',''),('Learn','learn/'),('Sources','sources/'),('For agents','agents/')]:
        cur='aria-current="page"' if label==active else ''
        nav+=f'<a {cur} href="{prefix}{url}index.html">{label}</a>'
    robots='' if live else '<meta name="robots" content="noindex, nofollow">'
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} · AI-UX · Ted Tschopp</title>
<meta name="description" content="{e(desc or 'Explore interaction patterns, product examples and design guidance for AI applications.')}">
<meta name="color-scheme" content="light dark">{robots}<meta name="referrer" content="no-referrer">
<link rel="canonical" href="{BASE}{route}"><link rel="icon" href="{prefix}assets/favicon.svg">
<link rel="stylesheet" href="{prefix}assets/header/embed.css"><link rel="stylesheet" href="{prefix}assets/ui.css">
<script defer src="{header}header.js"></script><script defer src="{prefix}assets/ui.js"></script>{approval.extra(route)}</head>
<body data-root="{prefix}"><a class="skip" href="#main">Skip to content</a>
<tedt-global-header site="ai-ux" section="tools"><nav class="tedt-header-fallback" aria-label="Primary">{fallback}</nav></tedt-global-header>
<div class="local"><div class="wrap subnav"><a href="{prefix}index.html" class="brand" aria-label="AI-UX home">{logo()}AI-UX</a>
<nav aria-label="AI-UX">{nav}</nav><div class="actions"><a class="saved" href="{prefix}index.html?saved=1" data-saved>{I('Save')} Saved <span data-count>0</span></a>
<a class="button primary skill" href="{prefix}downloads/ai-ux.zip" download>{I('Download')} <span>Download skill</span></a></div></div></div>
<main id="main" tabindex="-1" class="wrap">{content}</main>
<footer><div class="wrap foot"><span>AI-UX &nbsp; / &nbsp; <a href="https://tedt.org/">Ted Tschopp</a></span>
<a href="{prefix}sources/index.html">Sources</a><a href="{prefix}patterns.json" download>JSON index</a><a href="{prefix}llms.txt">llms.txt</a>
<span class="version">v{data['version']}</span></div></footer>
<div class="toast" role="status" aria-live="polite"></div></body></html>'''

def savebutton(r):
    return f'''<button type="button" class="bookmark" data-save="{r['id']}" aria-label="Save {e(r['name'])}" title="Save pattern" aria-pressed="false">{I("Save")}{I("Bookmark")}</button>'''

def card(r):
    k=r['id']
    summary=sketch(k) if k in sketches else ''
    count=len(r['references'])
    examples=len(r['examples'])
    links=plural(count,'reference')
    if r['status']['interactive']:links='Interactive · '+links
    if examples: links+=' · '+plural(examples,'product example')
    if r['discouraged']:links='Interactive · Retired approach · See '+e(r['web']['replacement']) if r['status']['interactive'] else 'Retired approach'
    return f'''<article class="card{' illustrated' if summary else ''}" data-id="{k}">
{summary}<div class="info"><div class="meta"><span class="mono">{k}</span><span class="sep"></span>{e(r['category'])}</div>
<h3><a href="{link(r)}">{e(r['name'])}</a></h3><p>{e(reference_summary(r))}</p>
<div class="counts">{links}{I('ArrowRight')}</div></div>{savebutton(r)}</article>'''

def catalog(data):
    patterns=data['patterns']
    counts=Counter(x['category'] for x in patterns)
    cats={'':'LayerGroup',**GROUPS}
    for name in counts: cats.setdefault(name,'FolderOpen')
    cats={k:v for k,v in cats.items() if k in counts or not k}
    groups=''
    for name,icon in cats.items():
        groups+=f'''<button data-category="{e(name)}" aria-pressed="{'false' if name else 'true'}">{I(icon)}<span>{e(name or 'All patterns')}</span><small>{counts[name] if name else len(patterns)}</small></button>'''
    options=''.join(f'<option value="{i}">{e(s["short"])}</option>' for i,s in SOURCES.items())
    order={k:i for i,k in enumerate(FEATURED)}
    rows=sorted(patterns,key=lambda x:(order.get(x['id'],999),x['name'].casefold()))
    search=[]
    for row in rows:
        search.append(dict(id=row['id'],title=row['name'],cat=row['category'],desc=row['description'],terms=row['aliases']+[area for v in row['failures'] for area in v.get('areas',[])]+[row['guidance']]+[v['name']+' '+v['detect'] for v in row['failures']],
            refs=len(row['references']),cases=len(row['examples']),interactive=row['status']['interactive'],notes=row['status']['reviewNotes'],art=row['status']['illustration'],
            sources=sorted({t['src'] for t in row['references']+row['examples']})))
    dataset=dump(search).replace('<',r'\u003c')
    return f'''<div class="catalog"><header class="intro">
<div><h1>AI design patterns<span class="period">.</span></h1><p>Explore {len(patterns)} patterns across {len(counts)} categories for building AI interfaces. <a href="coverage/index.html">Web coverage</a></p></div>
<label class="search">{I('MagnifyingGlass')}<input id="query" aria-label="Search patterns" placeholder="Search by pattern, task or ID" type="search" autocomplete="off" spellcheck="false" maxlength="200"><kbd>/</kbd></label>
</header>
<noscript><p>All pattern pages and source links are available below. Enable JavaScript to search, filter or save items.</p></noscript>
<div class="layout"><aside id="rail" class="rail"><div class="railtitle"><h2>Categories</h2><button id="closefilter" aria-label="Close categories">{I('Xmark')}</button></div>{groups}</aside>
<section class="results" aria-label="Pattern results">
<div class="toolbar"><button id="filter" class="button" aria-controls="rail" aria-expanded="false">{I('Sliders')} Categories</button>
<h2 id="resultTitle" aria-live="polite" aria-atomic="true">All patterns <span>{len(rows)}</span></h2>
<div class="tools">
<label class="select"><select id="type" aria-label="Filter by availability"><option value="">All resources</option><option value="interactive">Interactive</option><option value="art">Illustrated</option><option value="notes">Review notes</option><option value="cases">Product examples</option><option value="multi">Multiple sources</option></select>{I('ChevronDown')}</label>
<label class="select"><select id="sort" aria-label="Sort patterns"><option value="">Featured</option><option value="name">Name A–Z</option><option value="id">Pattern ID</option><option value="refs">References</option></select>{I('ChevronDown')}</label>
<div class="segment" role="group" aria-label="View"><button data-view="grid" aria-label="Grid view" title="Grid view" aria-pressed="true">{I('TableCellsLarge')}</button><button data-view="list" aria-label="List view" title="List view" aria-pressed="false">{I('List')}</button></div></div></div>
<div id="applied" hidden><label class="select" hidden><select id="source" aria-label="Filter by source"><option value="">All sources</option>{options}</select>{I('ChevronDown')}</label><span id="appliedText"></span><button id="reset">Clear filters {I('Xmark')}</button></div>
<div id="cards" class="cards">{''.join(card(r) for r in rows)}</div>
<div id="empty" hidden><h3></h3><p></p><button class="button" id="clearAll">Browse all patterns</button></div>
<div id="pagination"></div></section></div>
<script type="application/json" id="entries">{dataset}</script></div>'''

def back(root):
    return f'<a class="back" data-back href="{root}index.html">{I("ArrowLeft")} All patterns</a>'
def references(rows):
    out=''
    for item in rows:
        access=e(item.get('access',item['kind']))
        note=e(item.get('note',''))
        out+=f'''<li><div><span class="source">{e(item['source'])}</span> <span class="badge">{access}</span>
<a href="{e(item['url'])}" target="_blank" rel="noopener noreferrer">{e(item['title'])} {I('ArrowUpRightFromSquare')}</a>{f'<small>{note}</small>' if note else ''}</div></li>'''
    return f'<ul class="refs">{out}</ul>'

def pattern(r,data,lookup):
    k=r['id']; root='../../'; art=''
    if k in sketches:
        art=f'''<figure>{sketch(k)}<figcaption><strong>Illustration</strong> · {e(sketches[k][1])}</figcaption></figure>'''
    interactive=r['status']['interactive']
    if interactive:
        illustration=f'<details class="prior-art"><summary>View the static illustration</summary>{art}</details>' if art else ''
        art=approval.activity(r)+illustration
    evidence=approval.specification(r) if interactive else ''
    if r['guidance']:
        evidence+=f'''<h2>{'Why to avoid it' if r['discouraged'] else 'Design guidance'}</h2><p>{e(r['guidance'])}</p>'''
    if r['failures']:
        evidence+='<h2>Anti-patterns to check</h2>'
        for v in r['failures']:
            evidence+=f'''<div class="failure"><h3>{e(v['name'])}</h3><p>{e(v['impact'])}</p><dl>'''
            for field,label in [('detect','Look for'),('repair','Correction'),('test','Test to run')]:
                evidence+=f'''<dt>{label}</dt><dd>{e(v[field])}</dd>'''
            if v.get('severity'):
                evidence+=f'<dt>Example severity</dt><dd>{e(v["severity"].capitalize())}</dd>'
            if v.get('exception'):
                evidence+=f'<dt>Check for false alarms</dt><dd>{e(v["exception"])}</dd><dt>Areas</dt><dd>{e(" · ".join(v["areas"]))}</dd>'
            evidence+='</dl></div>'
    if k in ('UX270','UX283') and not interactive:
        evidence+=f'<a class="textlink" href="{root}learn/index.html">Open the guided comparison {I("ArrowRight")}</a>'
    if r['references']: evidence+=f'<h2 id="references">References <small>{len(r["references"])}</small></h2>'+references(r['references'])
    if r['examples']: evidence+=f'<h2 id="examples">Product examples <small>{len(r["examples"])}</small></h2>'+references(r['examples'])
    related=r['related'] or [i['id'] for i in data['patterns'] if i['category']==r['category'] and i['id']!=k][:4]
    more=''.join(f'<a class="rel" href="{link(lookup[a],root)}"><span class="mono">{a}</span> {e(lookup[a]["name"])}</a>' for a in related)
    resources='<p>Working examples and verified components are not available for this pattern.</p>'
    if interactive:
        group=r['web']['group']
        resource_title='Correction components' if r['discouraged'] else 'Components'
        resources=f'<p>Interactive · Web</p><a href="../../learn/{group}/index.html?pattern={k}">{I("CirclePlay")} Compare both versions</a><a href="../../downloads/{group}-components.zip" download>{I("Download")} {resource_title}</a><a href="../../downloads/{group}-examples.zip" download>{I("Code")} Four example apps</a><p>Tested in plain JavaScript, React, Angular and Vue.</p>'
    aliases=''
    if r['aliases']:
        aliases='<details><summary>Alternate terms</summary><ul>'+''.join(f'<li>{e(s)}</li>' for s in r['aliases'])+'</ul></details>'
    return f'''<div class="reading"><div class="trail">{back(root)}<div>{savebutton(r)}<button class="button copylink">{I('Link')} Copy link</button></div></div>
<div class="split"><article><div class="meta"><span class="mono">{k}</span> · {e(r['category'])}</div>
<h1>{e(r['name'])}</h1><p class="lead">{e(reference_summary(r))}</p>{art}{evidence}</article>
<aside class="aside"><h2>Pattern resources</h2><p>{'Retired approach' if r['discouraged'] else 'Reference'}{' · Illustration' if art else ''}{' · Review notes' if r['failures'] else ''}</p>
{resources}
<a href="index.md">{I('FileLines')} Markdown</a><a href="index.json">{I('Code')} JSON record</a>
<a href="{root}agents/index.html">{I('Terminal')} Use with an agent</a>{aliases}
{('<h2>Related patterns</h2>'+more) if more else ''}</aside></div></div>'''

def sources(data):
    bits=''
    for s in SOURCES.values():
        n=sum(any(x['src']==s['id'] for x in r['references']+r['examples']) for r in data['patterns'])
        bits+=f'''<article class="sourcebox"><div class="meta">Source {s["id"]:02d}</div><h2><a href="{e(s['url'])}" rel="noopener noreferrer" target="_blank">{e(s['name'])} {I("ArrowUpRightFromSquare")}</a></h2>
<small>{e(s['creator'])}</small><p>{e(s['notes'])}</p><a class="textlink" href="../index.html?source={s['id']}">Browse {plural(n,'pattern')} {I("ArrowRight")}</a></article>'''
    return f'''<div class="reading directory">{back('../')}<h1>Source directory</h1>
<p class="lead">The {len(SOURCES)} resources behind the catalog, collected from <a href="{e(ORIGINAL['post'])}">Vitaly Friedman’s reading list</a>. Open any collection or browse the patterns it contributed.</p>
<p>Each pattern preserves the original terminology and links. Access labels describe what was available during research. Some examples require an account or a subscription.</p>
<div class="grid">{bits}</div></div>'''

def lesson_channels():
    bits=[]
    for key,row in reversed(SERIES.items()):
        title=e(row['title'])
        desc=e(row['description'])
        label=e(row['label'])
        prompt=e(row['question'])
        links=''.join(f'<a href="{key}/index.html?pattern={pattern}">{e(link)}</a>' for pattern,link in row['links'])
        bits.append(f'''<hr><span class="kicker">{label}</span><h2>{prompt}</h2>
<p>{desc}</p><p><a class="button" href="{key}/index.html">{title}</a></p><div class="lesslinks">{links}</div>''')
    return ''.join(bits)

def lesson_agents():
    return ''.join(f'''<p><a href="../learn/{key}/index.html">{e(row["title"])}</a> · {len(row["ids"])} patterns.
{e(row["agents"])} Download the <a href="../downloads/{key}-examples.zip">example apps</a> or
<a href="../downloads/{key}-components.zip">portable controls</a>.</p>''' for key,row in reversed(SERIES.items()))

def learn():
    return f'''<div class="reading lesson">{back('../')}<span class="kicker">Guided comparisons</span><h1>When does approval expire?</h1>
<p class="lead">A writing assistant prepares an email for Ava. You approve it. Before delivery, someone changes the recipient to Jay. What happens next?</p>
<p><a class="button primary" href="approval/index.html?pattern=UX508">{I("CirclePlay")} Compare approval decisions</a> <a class="button" href="privacy/index.html">Try privacy choices</a> <a class="button" href="permissions/index.html">Limit permissions</a> <a class="button" href="evidence/index.html">Inspect a claim</a> <a class="button" href="recovery/index.html">Recover an order</a> <a class="button" href="sharing/index.html">Share a trip plan</a> <a class="button" href="studio/index.html">Organize a photo library</a> <a class="button" href="press/index.html">Run a print desk</a> <a class="button" href="field/index.html">Get help with a field note</a> <a class="button" href="museum/index.html">Check a museum label</a> <a class="button" href="sky/index.html">Plan a stargazing night</a> <a class="button" href="workshop/index.html">Visit the workshop</a> <a class="button" href="radio/index.html">Produce a radio show</a> <a class="button" href="market/index.html">Pack for a camping trip</a> <a class="button" href="blueprint/index.html">Design a train timetable</a> <a class="button" href="cycle/index.html">Explore bike trips</a> <a class="button" href="glow/index.html">Light a night garden</a></p>
<div class="comparison">
<article class="wrong"><h2>{I("TriangleExclamation")} Stale approval</h2>
<p>The assistant delivers the email to Jay. Your earlier decision applied to a different person. The message has now reached someone you never approved.</p>
<div class="example"><b>Sent to Jay Park</b><small>Approved earlier for Ava Chen</small></div></article>
<article class="right"><h2>{I("CircleCheck")} Review the change</h2>
<p>The assistant pauses, shows which recipient changed and offers a fresh decision. You can check the draft or decline without sending anything.</p>
<div class="example"><b>Ava Chen → Jay Park</b><small>Waiting for a new approval</small></div></article></div>
<h2>Check it in your application</h2><ol><li>Use a test outbox. Approve a draft and change the recipient before sending.</li><li>Tab through the new prompt. The focus indicator should stay visible and Decline should be reachable.</li><li>Decline and confirm the outbox is empty. Repeat and approve the new recipient. Only one message should appear.</li></ol>
<div class="lesslinks"><a href="../patterns/UX176/index.html">UX176 · Approval gate</a><a href="../patterns/UX508/index.html">UX508 · Reapprove a changed plan</a><a href="../patterns/UX555/index.html">UX555 · Keyboard focus indicator</a></div>
<hr><span class="kicker">Privacy and consent</span><h2>Does Continue mean “share my data”?</h2>
<p>Imagine a setup screen with optional usage sharing. Continuing setup should let you finish the task either way.</p>
<div class="comparison"><article class="wrong"><h3>Implied consent</h3><p>The service turns sharing on when you select Continue. Someone finishing a required task may never have agreed to share.</p><a href="../patterns/UX283/index.html">UX283 · Implied consent</a></article>
<article class="right"><h3>Explicit opt-in</h3><p>Sharing starts off for a new account. Selecting Continue preserves the choice. A returning user who already opted in keeps that preference.</p><a href="../patterns/UX270/index.html">UX270 · Explicit opt-in</a></article></div>
<div class="lesslinks"><a href="privacy/index.html?pattern=UX270">Try explicit opt-in</a><a href="privacy/index.html?pattern=UX283">Compare implied consent</a><a href="privacy/index.html?pattern=UX277">Test a masked copy</a></div>
<p>Test with two accounts and compare their saved choices. A screenshot showing an enabled switch cannot establish how it was set.</p>
<hr><span class="kicker">Delegation and permissions</span><h2>What did one read allow?</h2>
<p>Let Atlas read a fictional brief once. Try to change the draft, read it again and retry the earlier request. Compare the completed actions.</p>
<div class="comparison"><article class="wrong"><h3>Access carries over</h3><p>A read unlocks a write or the next request runs without asking. A duplicate submission can change the same record twice.</p></article>
<article class="right"><h3>Check the request</h3><p>Show the action and document. Ask again on a new request and keep the earlier result when someone retries the same one.</p></article></div>
<div class="lesslinks"><a href="permissions/index.html?pattern=UX166">UX166 · Permission by action</a><a href="permissions/index.html?pattern=UX178">UX178 · One-time permission</a></div>
<hr><span class="kicker">Evidence and trust</span><h2>Does the last ferry leave at 18:30?</h2>
<p>Read a fictional timetable and a passenger’s account. Both mention 18:30. Only the timetable identifies the last sailing. Check which pier it covers.</p>
<p>Open the bicycle rule, reverse the claims and follow the marker again. Then switch to a timetable for the other pier. A matching time alone cannot support the answer.</p>
<div class="lesslinks"><a href="evidence/index.html?pattern=UX230">UX230 · Inline citations</a><a href="evidence/index.html?pattern=UX232">UX232 · Evidence quality disclosure</a></div>
<hr><span class="kicker">Feedback and recovery</span><h2>Did the order go through?</h2>
<p>Place a fictional order and lose its receipt. Compare the order count after a retry. Explore nine ways to recover, including a silent transcript and a pulse timing diagram.</p>
<div class="lesslinks"><a href="recovery/index.html?pattern=UX257">Retry an order</a><a href="recovery/index.html?pattern=UX319">Interrupt a transcript</a><a href="recovery/index.html?pattern=UX341">Check pulse timing</a><a href="../coverage/index.html">See web coverage</a></div>
<hr><span class="kicker">Data and consent</span><h2>Who gets the itinerary?</h2>
<p>Approve a fare estimate and then switch companies. Check the transfer count before and after the new decision. Try a group vote, withdraw a queued permission or reopen a link at its cutoff.</p>
<div class="lesslinks"><a href="sharing/index.html?pattern=UX274">Change partners</a><a href="sharing/index.html?pattern=UX275">Record group votes</a><a href="sharing/index.html?pattern=UX280">Test an expired link</a></div>
<hr><span class="kicker">Delegation and permissions</span><h2>What happens when you change the plan?</h2>
<p>Give a photo organizer three pictures and keep one out of the archive. Try a late command during a pause, undo one change or compare two edits from a saved checkpoint.</p>
<div class="lesslinks"><a href="studio/index.html?pattern=UX171">Edit a plan</a><a href="studio/index.html?pattern=UX188">Undo one move</a><a href="studio/index.html?pattern=UX191">Take control</a></div>
<hr><span class="kicker">Delegation and permissions</span><h2>Who can send a poster to print?</h2>
<p>Give a helper access to just one proof. Try a phone approval after the job changes, then stop a running press and see which sheets you can still save.</p>
<div class="lesslinks"><a href="press/index.html?pattern=UX180">Limit access</a><a href="press/index.html?pattern=UX186">Review on another device</a><a href="press/index.html?pattern=UX489">Stop a print run</a></div>
<hr><span class="kicker">Feedback and consent</span><h2>What should the field guide receive?</h2>
<p>Review a handoff without sharing a precise location. Correct a hide name, flag the passage that got it wrong or stop a transfer when the nearby device changes.</p>
<div class="lesslinks"><a href="field/index.html?pattern=UX263">Review a handoff</a><a href="field/index.html?pattern=UX251">Suggest a correction</a><a href="field/index.html?pattern=UX281">Check the receiver</a></div>
<hr><span class="kicker">Evidence and trust</span><h2>Which year belongs on the label?</h2>
<p>The catalog card and print ledger disagree. Check a railway poster, inspect the source behind its caption and decide which parts of the proposed label can stand.</p>
<div class="lesslinks"><a href="museum/index.html?pattern=UX236">Compare dates</a><a href="museum/index.html?pattern=UX506">Preview a citation</a><a href="museum/index.html?pattern=UX247">Review a change</a></div>
<hr><span class="kicker">Context and personalization</span><h2>What should the assistant remember?</h2>
<p>Plan a night under the stars. Keep a pickup note out of future chats, inspect the material used for a route, and decide which details another planner receives.</p>
<div class="lesslinks"><a href="sky/index.html?pattern=UX089">Try a temporary chat</a><a href="sky/index.html?pattern=UX085">Inspect the context budget</a><a href="sky/index.html?pattern=UX099">Move two settings</a></div>
<hr><span class="kicker">Sign-in and security</span><h2>Which workshop will open?</h2>
<p>Switch between two fictional workshops. Follow a delayed sign-in, return to a saved draft, or inspect a warning without opening a destination.</p>
<div class="lesslinks"><a href="workshop/index.html?pattern=UX285">Check the member</a><a href="workshop/index.html?pattern=UX297">Leave a shared screen</a><a href="workshop/index.html?pattern=UX302">Return from a warning</a></div>
<hr><span class="kicker">Agent coordination</span><h2>Who owns the next edit?</h2>
<p>Plan a radio segment with two teams. Check where tasks go, compare competing edits and find out who can change the show.</p>
<div class="lesslinks"><a href="radio/index.html?pattern=UX359">Arrange the workflow</a><a href="radio/index.html?pattern=UX370">Wait for captions</a><a href="radio/index.html?pattern=UX380">Check conflicting edits</a></div>
<hr><span class="kicker">Shopping and payments</span><h2>What did you agree to buy?</h2>
<p>Pack for a camping trip. Compare seller terms, review an assistant’s spending limit and follow a missing receipt.</p>
<div class="lesslinks"><a href="market/index.html?pattern=UX344">Check both stores</a><a href="market/index.html?pattern=UX346">Approve one order</a><a href="market/index.html?pattern=UX434">Match a credit</a></div>
<hr><span class="kicker">Design system workflows</span><h2>Which changes belong in the kit?</h2>
<p>Design a train timetable. Choose a component library, follow a note on a wireframe and check what the coded button actually does.</p>
<div class="lesslinks"><a href="blueprint/index.html?pattern=UX490">Choose a kit</a><a href="blueprint/index.html?pattern=UX493">Inspect a gap</a><a href="blueprint/index.html?pattern=UX495">Compare the code</a></div>
<hr><span class="kicker">Data visualization</span><h2>What changed in the bike network?</h2>
<p>Compare trips by day, inspect a gap in a trend and weigh a forecast against tomorrow’s capacity.</p>
<div class="lesslinks"><a href="cycle/index.html?pattern=UX468">Filter a dashboard</a><a href="cycle/index.html?pattern=UX471">Inspect a gap</a><a href="cycle/index.html?pattern=UX484">Check a forecast</a></div>
<hr><span class="kicker">Visual feedback</span><h2>Can you still read the sign?</h2>
<p>Try a moving background, follow a changing count and tune the opacity of a sign in a night garden.</p>
<div class="lesslinks"><a href="glow/index.html?pattern=UX474">Pause the lights</a><a href="glow/index.html?pattern=UX477">Check a count</a><a href="glow/index.html?pattern=UX539">Adjust opacity</a></div>
{lesson_channels()}
<p><a class="button primary" href="../agents/index.html">Review an app with a coding agent {I("ArrowRight")}</a></p></div>'''

def agents(data):
    return f'''<div class="reading">{back('../')}<div class="split"><article><span class="kicker">For coding agents</span>
<h1>Use AI-UX in your project</h1><p class="lead">Find a pattern, review an interaction or correct a confirmed problem. The skill includes a searchable offline copy of all {len(data['patterns'])} records.</p>
<a class="button primary" href="../downloads/ai-ux.zip" download>{I('Download')} Download the AI-UX skill</a>
<h2>Install the skill</h2>
<ol><li>Review the downloaded files. Unpack the ZIP into <code>.agents/skills/ai-ux/</code> in your project.</li><li>Check that <code>SKILL.md</code> is directly inside that folder. Reload your coding agent.</li><li>Open the project and give the agent a task. Use a test environment and fictional data for effects like sending email.</li></ol>
<h2>Try a review</h2><div class="prompt"><p id="instruction">Use $ai-ux to review this app’s approval flow. Check whether changing the recipient invalidates an earlier decision. Explain the evidence and user impact. Reuse the existing design system. Fix and test confirmed issues only. Propose uncertain changes separately and wait for my approval.</p>
<button class="button" data-copy="instruction">{I('Copy')} Copy prompt</button></div>
<h2>Search without a network connection</h2><p>From the unpacked folder, run either command with Python 3.</p>
<pre><code>python3 scripts/find.py "approval"
python3 scripts/find.py UX176</code></pre>
<h2>Check what is available</h2><p>A description or illustration can inform a design choice. UX176, UX508 and UX555 include <a href="../downloads/approval-components.zip">portable web components</a> and <a href="../downloads/approval-examples.zip">four tested host apps</a>. <a href="../learn/privacy/index.html">Privacy choices</a> adds UX270 and UX277 with a safe replacement for UX283. Download the <a href="../downloads/privacy-components.zip">privacy controls</a> or the <a href="../downloads/privacy-examples.zip">four privacy examples</a>.</p>
<p><a href="../learn/permissions/index.html">Limit permissions</a> covers UX166 and UX178. Compare the <a href="../downloads/permissions-examples.zip">four permission examples</a> and reuse the <a href="../downloads/permissions-components.zip">permission controls</a>. Verify effects in a test service before drawing conclusions from a prompt.</p><p><a href="../learn/evidence/index.html">Inspect a claim</a> covers UX230 and UX232. Use the <a href="../downloads/evidence-examples.zip">four evidence examples</a> to test reordering, incomplete sources and scope. Pass reviewed evidence into the <a href="../downloads/evidence-components.zip">citation controls</a>.</p>
<p><a href="../learn/recovery/index.html">Recover an order</a> covers UX253–UX259, UX319 and UX341. Run the <a href="../downloads/recovery-examples.zip">example applications</a> and adapt the <a href="../downloads/recovery-components.zip">recovery controls</a>. Verify durable results against a test service before changing retry behavior.</p>
<p><a href="../learn/sharing/index.html">Share a trip plan</a> covers UX265–UX269, UX271–UX276 and UX280. Try the <a href="../downloads/sharing-examples.zip">four hosts</a> or use the <a href="../downloads/sharing-components.zip">consent controls</a>. Check actual reads and recipient fields before proposing a repair.</p>
<p><a href="../learn/studio/index.html">Organize a photo library</a> covers UX171–UX175, UX177, UX183–UX184 and UX187–UX192. Try the <a href="../downloads/studio-examples.zip">four example apps</a> or integrate the <a href="../downloads/studio-components.zip">agent controls</a>. Check the worker’s effects before diagnosing a failure.</p>
<p><a href="../learn/press/index.html">Run a print desk</a> covers 21 delegation patterns. Try the <a href="../downloads/press-examples.zip">four print desk apps</a> or use the <a href="../downloads/press-components.zip">delegation controls</a>. All 39 entries in Delegation and permissions now have working web examples.</p>
<p><a href="../learn/field/index.html">Get help with a field note</a> covers 15 patterns in feedback, recovery and consent. Try the <a href="../downloads/field-examples.zip">four field guide apps</a> or use the <a href="../downloads/field-components.zip">portable controls</a>. UX284 provides only a UX270 correction.</p>
<p><a href="../learn/museum/index.html">Check a museum label</a> explores 25 evidence and trust patterns. Download the <a href="../downloads/museum-examples.zip">example apps</a> or <a href="../downloads/museum-components.zip">portable controls</a> to test a disputed claim, changed revision or incomplete report.</p>
<p><a href="../learn/sky/index.html">Plan a stargazing night</a> covers all 22 context and personalization patterns. Use the <a href="../downloads/sky-examples.zip">example apps</a> and <a href="../downloads/sky-components.zip">portable controls</a> to check what survives a new chat, a change of project or a transfer.</p>
<p><a href="../learn/workshop/index.html">Visit the workshop</a> covers all 20 sign-in and security patterns. Use the <a href="../downloads/workshop-examples.zip">example apps</a> and <a href="../downloads/workshop-components.zip">portable controls</a> to try an expired sign-in link, a shared terminal timeout or a late reply after a policy change. Treat UX295 as a detection target only. Offer a supported recovery method such as UX294.</p>
<p><a href="../learn/radio/index.html">Produce a radio show</a> covers all 29 agent coordination patterns. Use the <a href="../downloads/radio-examples.zip">example apps</a> and <a href="../downloads/radio-components.zip">portable controls</a> to trace ownership, hold incomplete returns and test handoffs with fictional data.</p>
<p><a href="../learn/market/index.html">Pack for a camping trip</a> covers all 21 shopping and payment patterns. Use the <a href="../downloads/market-examples.zip">example apps</a> and <a href="../downloads/market-components.zip">portable controls</a> to trace order status, catch changed prices and check purchase permissions with fictional data.</p>
<p><a href="../learn/blueprint/index.html">Design a train timetable</a> covers all 12 design system workflows. Use the <a href="../downloads/blueprint-examples.zip">example apps</a> and <a href="../downloads/blueprint-components.zip">portable controls</a> to review prototype branches, test a proposed correction and compare an implementation with its design.</p>
<p><a href="../learn/cycle/index.html">Explore bike trips</a> covers all seven data visualization patterns. Use the <a href="../downloads/cycle-examples.zip">example apps</a> and <a href="../downloads/cycle-components.zip">portable controls</a> to explore charts and tables, compare district rates and check prediction intervals.</p>
<p><a href="../learn/glow/index.html">Light a night garden</a> covers nine visual feedback patterns. Use the <a href="../downloads/glow-examples.zip">example apps</a> and <a href="../downloads/glow-components.zip">portable controls</a> to test decorative motion, keyboard access, legible type and surface preferences.</p>
{lesson_agents()}
<p>Keep the intentionally broken examples out of production. The agent should identify local implementations and say which checks it actually ran.</p></article>
<aside class="aside"><h2>Agent resources</h2>
<a href="../coverage/index.html">Web coverage</a><a href="../coverage.json">Coverage JSON</a>
<a href="../llms.txt">{I("FileLines")} llms.txt</a><a href="../patterns.json">{I("Code")} Full JSON catalog</a>
<a href="../patterns/UX176/index.md">{I("FileLines")} Sample Markdown</a>
<a href="../patterns/UX176/index.json">{I("Code")} Sample JSON</a>
<a href="../downloads/patterns.csv" download>{I("Download")} Pattern table</a>
<h2>Catalog version</h2><p class="mono">{data['version']}</p>
<p>All links on this page work against this copy of the catalog. The records also include their planned public URLs.</p></aside></div></div>'''
