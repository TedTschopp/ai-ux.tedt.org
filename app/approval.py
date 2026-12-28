"""Build the interactive lessons, matching documents and offline downloads."""
from html import escape as e
import subprocess
import catalog
from visuals import icon

WEB=catalog.ROOT/'web'
SOURCES={'javascript':'javascript.js','react':'react.jsx','angular':'angular.ts','vue':'vue.js'}

def package(put,dest):
    # Explicit file lists keep faulty examples, dependencies and personal files
    # out of the component archives. Each host archive builds independently.
    required=['load.js','approval.css','notices.txt','inline.js','index.html']+[k+'.js' for k in SOURCES]
    shared=['package.json','package-lock.json','build.mjs','lab/approval.css']
    common=['README.md','tsconfig.json','components/README.md','components/example.html','lab/lesson.html',
            'lab/load.js','lab/session.js','lab/ui.js','lab/inline.js','tests/hosts.cjs']+['examples/'+v for v in SOURCES.values()]
    families={'approval':(WEB,['components/approval.js','components/approval-gate.js','components/focus-group.js',
                              'components/plan-change.js','tests/approval.test.mjs']),
              'privacy':(WEB/'privacy',['components/state.js','components/controls.js','lab/privacy.css','tests/privacy.test.mjs']),
              'glow':(WEB/'glow',['components/state.js','components/controls.js','lab/art.js','lab/glow.css','tests/glow.test.mjs']),
              'cycle':(WEB/'cycle',['components/state.js','components/controls.js','lab/art.js','lab/cycle.css','tests/cycle.test.mjs']),
              'blueprint':(WEB/'blueprint',['components/state.js','components/controls.js','lab/art.js','lab/blueprint.css','tests/blueprint.test.mjs']),
              'market':(WEB/'market',['components/state.js','components/controls.js','lab/art.js','lab/market.css','tests/market.test.mjs']),
              'radio':(WEB/'radio',['components/state.js','components/controls.js','lab/art.js','lab/radio.css','tests/radio.test.mjs']),
              'workshop':(WEB/'workshop',['components/state.js','components/controls.js','lab/art.js','lab/workshop.css','tests/workshop.test.mjs']),
              'sky':(WEB/'sky',['components/state.js','components/controls.js','lab/art.js','lab/sky.css','tests/sky.test.mjs']),
              'museum':(WEB/'museum',['components/state.js','components/controls.js','lab/art.js','lab/museum.css','tests/museum.test.mjs']),
              'field':(WEB/'field',['components/state.js','components/controls.js','lab/art.js','lab/field.css','tests/field.test.mjs']),
              'press':(WEB/'press',['components/state.js','components/controls.js','lab/art.js','lab/press.css','tests/press.test.mjs']),
              'studio':(WEB/'studio',['components/state.js','components/controls.js','lab/art.js','lab/studio.css','tests/studio.test.mjs']),
              'sharing':(WEB/'sharing',['components/state.js','components/controls.js','lab/sharing.css','tests/sharing.test.mjs']),
              'recovery':(WEB/'recovery',['components/state.js','components/controls.js','lab/clock.js','lab/recovery.css','tests/recovery.test.mjs']),
              'evidence':(WEB/'evidence',['components/state.js','components/controls.js','lab/evidence.css','tests/evidence.test.mjs']),
              'permissions':(WEB/'permissions',['components/state.js','components/controls.js','lab/permissions.css','tests/permissions.test.mjs'])}
    # Standalone projects and portable controls must work outside this repo.
    # Keep the interactive scenarios out of the production component archive.
    support={'components/guard.js','components/view.js','lab/flow.js','lab/layout.js','tests/exercise.cjs','tests/contract.mjs'}
    for name in catalog.SERIES:
        families[name]=(WEB/name,['components/state.js','components/controls.js','lab/'+name+'.css','tests/'+name+'.test.mjs'])
    for group,(folder,names) in families.items():
        inputs={name:WEB/name for name in shared}
        inputs.update({name:folder/name for name in common+names})
        if group in catalog.SERIES:
            inputs.update({key:WEB/'shared'/key.rsplit('/',1)[1] for key in sorted(support)})
        if any(p.is_symlink() or not p.is_file() for p in inputs.values()):
            raise ValueError('Missing web files '+str([str(p) for p in inputs.values() if not p.is_file()]))
        built=folder/'build'
        if not all((built/name).is_file() for name in required) or max(p.stat().st_mtime for p in inputs.values()) > (built/'index.html').stat().st_mtime:
            subprocess.run(['npm','run','build'],cwd=WEB,check=True)
        for name in required:
            if name!='index.html':
                put('assets/'+group+'/'+name,(built/name).read_bytes())
        files={name:p.read_bytes() for name,p in inputs.items()}
        if group in catalog.SERIES:
            for name,content in files.items():
                if name.endswith(('.js','.cjs','.mjs')):
                    files[name]=content.replace(b"'../../shared/",b"'./")
        reuse={name.removeprefix('components/'):b for name,b in files.items() if name.startswith('components/')}
        catalog.pack(dest/('downloads/'+group+'-components.zip'),reuse)
        catalog.pack(dest/('downloads/'+group+'-examples.zip'),{**files,**{'build/'+name:(built/name).read_bytes() for name in required}})

def activity(row):
    key=row['id']
    group=row.get('web',{}).get('group')
    if group in catalog.SERIES:
        intro=e(row['web']['steps'][0])
        setting=e(catalog.SERIES[group]['situation'])
        return f'''<div class="try-case {group}-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{intro} This is {setting}.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><span data-outcome></span><a href="../../learn/{group}/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>'''
    if key in catalog.RECOVERY_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case recovery-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional order.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/recovery/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.SHARING_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case sharing-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional trip.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/sharing/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.STUDIO_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case studio-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a sample album.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/studio/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.PRESS_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case press-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a sample print job.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/press/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.FIELD_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case field-inline" data-try="{key}"><div class="t-top"><strong>{'Try the UX270 correction' if row['discouraged'] else 'Try it'}</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional observation.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/field/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.MUSEUM_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case museum-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional collection.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/museum/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.SKY_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case sky-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional plan.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/sky/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.WORKSHOP_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case workshop-inline" data-try="{key}"><div class="t-top"><strong>{'Try the UX294 correction' if row['discouraged'] else 'Try it'}</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional workshop.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/workshop/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.RADIO_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case radio-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional radio show.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/radio/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.MARKET_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case market-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional shop.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/market/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.BLUEPRINT_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case blueprint-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional design review.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/blueprint/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.CYCLE_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case cycle-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional bike network.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/cycle/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.GLOW_IDS:
        prompt=e(row['web']['steps'][0])
        return f"""<div class="try-case glow-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} This is a fictional night garden.</p><div class="try-inner"></div>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/glow/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.EVIDENCE_IDS:
        prompt='Open each citation. Reverse the claims and find the bicycle rule again.' if key=='UX230' else 'Check the departure time. Change the evidence and compare what it supports.'
        return f"""<div class="try-case evidence-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt} The ferry and all sources are fictional.</p><div class="try-inner"></div><button class="button" type="button" data-next>Change example</button>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/evidence/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.PERMISSION_IDS:
        next_label='Read again' if key=='UX178' else 'Try write'
        prompt='Allow a read, then choose '+next_label+'. Check the counters before making another decision. The document is fictional.'
        return f"""<div class="try-case permissions-inline" data-try="{key}"><div class="t-top"><strong>Try it</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt}</p><div class="try-inner"></div><button class="button" type="button" data-next hidden>{next_label}</button>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/permissions/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    if key in catalog.PRIVACY_IDS:
        prompt={'UX270':'Continue without selecting sharing. Edit the saved choice to opt in or withdraw.',
            'UX283':'This is the UX270 correction. Finish setup without enabling optional sharing and inspect the receipt.',
            'UX277':'Test a masked copy. Reveal only the private view, then hide it again. The paste area is simulated.'}[key]
        title='Try the correction' if key=='UX283' else 'Try it'
        return f"""<div class="try-case privacy-inline" data-try="{key}"><div class="t-top"><strong>{title}</strong><button class="button" type="button" data-reset>Reset</button></div>
<p>{prompt}</p><div class="try-inner"></div><noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output></output><a href="../../learn/privacy/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>"""
    prompt={'UX176':'Approve or decline a simulated email. Nothing leaves this page.',
            'UX508':'Approve the draft for Ava, then switch to Jay. Watch what happens to the first approval.',
            'UX555':'Tab from Reset to Decline. Compare the outline as you move between the two actions.'}[key]
    button='<button type="button" class="button" data-change>Change to Jay</button>' if key=='UX508' else ''
    return f'''<div class="try-case" data-try="{key}"><div class="t-top"><strong>Try it</strong>{button}<button class="button" data-reset>Reset</button></div>
<p>{prompt}</p><ux-approval-gate></ux-approval-gate>
<noscript>Enable JavaScript to try this example.</noscript>
<div class="t-foot"><output>Outbox 0 · Nothing sent</output><a href="../../learn/approval/index.html?pattern={key}">Compare both versions {icon("ArrowRight")}</a></div></div>'''

def specification(row):
    web=row['web']
    states=''.join(f'<li>{e(s)}</li>' for s in web['states'])
    return f'''<h2>When to use it</h2><p>{e(web["purpose"])}</p><h3>States</h3><ol>{states}</ol>
<h3>Keyboard and feedback</h3><p>{e(web["keyboard"])}</p><h3>Exceptions</h3><p>{e(web["exceptions"])}</p>'''

def lesson(directory,group='approval'):
    folder=WEB if group=='approval' else WEB/group
    selected='UX508' if group=='approval' else catalog.GROUPS[group][0]
    code_label='Copy code' if group=='approval' else 'Select code'
    notes=''
    for key in catalog.GROUPS[group]:
        row=directory[key]
        web=row['web']
        steps=''.join(f'<li>{e(s)}</li>' for s in web['steps'])
        notes+=f'''<section class="lab-note" data-details="{key}"{'' if key==selected else ' hidden'}>
<div><h2>{e(web["lesson"])}</h2><p>{e(row["guidance"])}</p>
<a href="../../patterns/{key}/index.html">{key} · {e(row["name"])} {icon("ArrowRight")}</a></div>
<div><h3>Try this sequence</h3><ol>{steps}</ol></div></section>'''
    examples=''
    for host,filename in SOURCES.items():
        code=(folder/'examples'/filename).read_text()
        examples+=f'''<details data-host-code="{host}"{'' if host=='javascript' else ' hidden'}><summary>View the running host code</summary>
<div class="code-top"><span>examples/{filename}</span><button class="button" data-copy-source="src-{host}">{code_label}</button></div>
<pre tabindex="0"><code id="src-{host}">{e(code)}</code></pre></details>'''
    markup=(folder/'lab/lesson.html').read_text()
    return markup.replace('@@assets@@','../../assets/'+group+'/').replace('@@notes@@',notes).replace('@@examples@@',examples)

def extra(route):
    if route=='coverage/':
        return '<link rel="stylesheet" href="../assets/coverage.css"><script defer src="../assets/coverage.js"></script>'
    for group,ids in catalog.GROUPS.items():
        if route=='learn/'+group+'/': script='load'
        elif route in [f'patterns/{k}/' for k in ids]:script='inline'
        else:continue
        return f'<link rel="stylesheet" href="../../assets/{group}/approval.css"><script defer src="../../assets/{group}/{script}.js"></script>'
    return ''
