"""Build the approval example, matching documents and offline downloads."""
from html import escape as e
import subprocess
import catalog
from visuals import icon

WEB=catalog.ROOT/'web'
SOURCES={'javascript':'javascript.js','react':'react.jsx','angular':'angular.ts','vue':'vue.js'}

def package(put,dest):
    # Include the reviewed source files only. Exclude build caches, dependency
    # directories, credentials, test reports and other working files by design.
    inputs=[WEB/name for name in (
        'README.md','package.json','package-lock.json','tsconfig.json','build.mjs',
        'components/README.md','components/approval.js','components/approval-gate.js',
        'components/focus-group.js','components/plan-change.js','components/example.html',
        'lab/lesson.html','lab/approval.css','lab/load.js','lab/session.js','lab/ui.js','lab/inline.js',
        'tests/approval.test.mjs','tests/hosts.cjs')]
    inputs.extend(WEB/'examples'/name for name in SOURCES.values())
    if any(p.is_symlink() or not p.is_file() for p in inputs):
        raise ValueError('Check the web source file list before packaging.')
    built=WEB/'build'
    required=['load.js','approval.css','notices.txt','inline.js','index.html']+[k+'.js' for k in SOURCES]
    if not all((built/name).is_file() for name in required) or max(p.stat().st_mtime for p in inputs) > (built/'index.html').stat().st_mtime:
        subprocess.run(['npm','run','build'],cwd=WEB,check=True)
    for name in required:
        if name!='index.html':
            put('assets/approval/'+name,(built/name).read_bytes())
    files={p.relative_to(WEB).as_posix():p.read_bytes() for p in inputs}
    reuse={name.removeprefix('components/'):b for name,b in files.items() if name.startswith('components/')}
    catalog.pack(dest/'downloads/approval-components.zip',reuse)
    catalog.pack(dest/'downloads/approval-examples.zip',{**files,**{'build/'+name:(built/name).read_bytes() for name in required}})

def activity(row):
    key=row['id']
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

def lesson(directory):
    notes=''
    for key in ('UX176','UX508','UX555'):
        row=directory[key]
        web=row['web']
        steps=''.join(f'<li>{e(s)}</li>' for s in web['steps'])
        notes+=f'''<section class="lab-note" data-details="{key}"{'' if key=='UX508' else ' hidden'}>
<div><h2>{e(web["lesson"])}</h2><p>{e(row["guidance"])}</p>
<a href="../../patterns/{key}/index.html">{key} · {e(row["name"])} {icon("ArrowRight")}</a></div>
<div><h3>Try this sequence</h3><ol>{steps}</ol></div></section>'''
    examples=''
    for host,filename in SOURCES.items():
        code=(WEB/'examples'/filename).read_text()
        examples+=f'''<details data-host-code="{host}"{'' if host=='javascript' else ' hidden'}><summary>View the running host code</summary>
<div class="code-top"><span>examples/{filename}</span><button class="button" data-copy-source="src-{host}">Copy code</button></div>
<pre tabindex="0"><code id="src-{host}">{e(code)}</code></pre></details>'''
    markup=(WEB/'lab/lesson.html').read_text()
    return markup.replace('@@assets@@','../../assets/approval/').replace('@@notes@@',notes).replace('@@examples@@',examples)

def extra(route):
    if route=='learn/approval/': script='load'
    elif route in [f'patterns/{k}/' for k in catalog.WEB_IDS]:script='inline'
    else:return ''
    return f'<link rel="stylesheet" href="../../assets/approval/approval.css"><script defer src="../../assets/approval/{script}.js"></script>'
