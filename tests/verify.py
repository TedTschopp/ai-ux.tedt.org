"""Verify all generated pages and exercise independent record edits in a sandbox."""
import csv,hashlib,io,json,shutil,subprocess,sys,tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote,urljoin
from zipfile import ZipFile
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'app'))
import catalog as c

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links=[];self.ids=[];self.main=0;self.headings=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='main':self.main+=1
        if tag=='h1':self.headings+=1
        if 'id' in a:self.ids.append(a['id'])
        if tag in ['a','script','img','link'] and a.get('rel')!='canonical':
            url=a.get('href') or a.get('src')
            if url:self.links.append(url)

def verify(folder):
    data=json.loads((folder/'patterns.json').read_text(encoding='utf8'))
    assert data==c.compile_data(c.records())
    rows=data['patterns']
    html=list(folder.rglob('*.html'))
    assert len(html)==len(rows)+5+len(c.GROUPS)
    links={};ids={};external={}
    for f in html:
        text=f.read_text(encoding='utf8')
        assert '/Users/' not in text and (('noindex' in text)==(folder.name=='dist')), f
        parser=Links();parser.feed(text)
        assert parser.main==1 and parser.headings==1 and len(parser.ids)==len(set(parser.ids)),f
        ids[f]=set(parser.ids)
        links[f]=[];external[f]=Counter()
        for href in parser.links:
            parsed=urlsplit(href)
            if parsed.scheme or parsed.netloc:
                assert parsed.scheme in ('http','https'),(f,href)
                external[f][href]+=1
                continue
            dest=(f.parent/unquote(parsed.path)).resolve() if parsed.path else f
            if dest.is_dir():dest=dest/'index.html'
            assert dest.is_relative_to(folder) and dest.is_file(),(f,href)
            links[f].append((dest,parsed.fragment))
    for f,refs in links.items():
        for dest,anchor in refs:
            if anchor: assert anchor in ids[dest],(f,anchor)
    assert {x[0].parent.name for x in links[folder/'index.html'] if x[0].parent.parent.name=='patterns'}=={r['id'] for r in rows}
    for row in rows:
        leaf=folder/'patterns'/row['id']
        assert json.loads((leaf/'index.json').read_text())==row
        md=(leaf/'index.md').read_text(encoding='utf8')
        assert md==c.markdown(row,data)
        if row['discouraged']:
            assert c.reference_summary(row).startswith('Retired approach. Use '+row['web']['replacement'])
            assert md.index('Retired approach.')<md.index('Historical description')
            page_text=__import__('html').unescape((leaf/'index.html').read_text())
            assert '<p class="lead">'+c.reference_summary(row)+'</p>' in page_text
        original_links=Counter(t['url'] for t in row['references']+row['examples'])
        assert not (original_links-external[leaf/'index.html']),row['id']
        assert all(url in md for url in original_links)
        assert row['name'] in __import__('html').unescape((leaf/'index.html').read_text())
        assert len(row['failures'])==len(set(f['name'] for f in row['failures']))
        assert row['status']['interactive']==(row['id'] in c.WEB_IDS)
        if row['status']['interactive']:
            if row['discouraged']:
                assert row['web']['role']=='correction-only' and row['web']['replacement']==('UX294' if row['id']=='UX295' else 'UX270')
                assert not row['status']['verifiedComponents']
                assert row['status']['verifiedCorrections']==[{'UX283':'ux-consent-receipt','UX284':'ux-optional-release','UX295':'ux-recovery-choice'}[row['id']]]
            else:
                assert row['status']['verifiedComponents']==[row['web']['component']]
            assert row['web']['hosts']==list(c.HOSTS)
            assert row['web']['comparison'] in md and row['web']['components'] in md
            assert all((ROOT/path).is_file() for path in row['status']['verifiedTests'])
            assert 'data-try=' in (leaf/'index.html').read_text()
        else:
            assert not row['status']['verifiedComponents'] and not row['status']['verifiedTests']
    with ZipFile(folder/'downloads/approval-components.zip') as z:
        assert set(z.namelist())=={p.name for p in (ROOT/'web/components').glob('*') if p.is_file() and not p.name.startswith('.')}
        assert all(z.read(f)==(ROOT/'web/components'/f).read_bytes() for f in z.namelist())
    with ZipFile(folder/'downloads/approval-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/approval'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/privacy-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/privacy/components'/name).read_bytes()
            assert b'privacy-failure' not in z.read(name)
    with ZipFile(folder/'downloads/privacy-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/privacy'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/permissions-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/permissions/components'/name).read_bytes()
            assert b'permission-failure' not in z.read(name)
    with ZipFile(folder/'downloads/permissions-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/permissions'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/evidence-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/evidence/components'/name).read_bytes()
            assert b'evidence-failure' not in z.read(name)
    with ZipFile(folder/'downloads/evidence-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/evidence'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/recovery-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/recovery/components'/name).read_bytes()
            assert b'recovery-failure' not in z.read(name)
    with ZipFile(folder/'downloads/recovery-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/recovery'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/sharing-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/sharing/components'/name).read_bytes()
            assert b'sharing-failure' not in z.read(name)
    with ZipFile(folder/'downloads/sharing-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/sharing'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/studio-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/studio/components'/name).read_bytes()
            assert b'studio-failure' not in z.read(name)
    with ZipFile(folder/'downloads/studio-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/studio'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/press-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/press/components'/name).read_bytes()
            assert b'press-failure' not in z.read(name)
    with ZipFile(folder/'downloads/press-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/press'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/field-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/field/components'/name).read_bytes()
            assert b'field-failure' not in z.read(name)
    with ZipFile(folder/'downloads/field-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/field'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/museum-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/museum/components'/name).read_bytes()
            assert b'museum-failure' not in z.read(name)
    with ZipFile(folder/'downloads/museum-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/museum'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/sky-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/sky/components'/name).read_bytes()
            assert b'sky-failure' not in z.read(name)
    with ZipFile(folder/'downloads/sky-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/sky'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/workshop-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/workshop/components'/name).read_bytes()
            assert b'workshop-failure' not in z.read(name)
    with ZipFile(folder/'downloads/workshop-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/workshop'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/radio-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/radio/components'/name).read_bytes()
            assert b'radio-failure' not in z.read(name)
    with ZipFile(folder/'downloads/radio-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/radio'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/market-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/market/components'/name).read_bytes()
            assert b'market-failure' not in z.read(name)
    with ZipFile(folder/'downloads/market-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/market'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/blueprint-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/blueprint/components'/name).read_bytes()
            assert b'blueprint-failure' not in z.read(name)
    with ZipFile(folder/'downloads/blueprint-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/blueprint'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/cycle-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/cycle/components'/name).read_bytes()
            assert b'cycle-failure' not in z.read(name)
    with ZipFile(folder/'downloads/cycle-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/cycle'/(host+'.js')).read_bytes()
    with ZipFile(folder/'downloads/glow-components.zip') as z:
        assert set(z.namelist())=={'README.md','example.html','state.js','controls.js'}
        for name in z.namelist():
            assert z.read(name)==(ROOT/'web/glow/components'/name).read_bytes()
            assert b'glow-failure' not in z.read(name)
    with ZipFile(folder/'downloads/glow-examples.zip') as z:
        for host in ('javascript','react','angular','vue'):
            assert z.read('build/'+host+'.js')==(folder/'assets/glow'/(host+'.js')).read_bytes()
    for group,r in c.SERIES.items():
        with ZipFile(folder/f'downloads/{group}-components.zip') as z, ZipFile(folder/f'downloads/{group}-examples.zip') as demo:
            assert set(z.namelist())=={'README.md','example.html','state.js','controls.js','guard.js','view.js'}
            for name in z.namelist():
                assert z.read(name)==demo.read('components/'+name)
                assert b'../../shared/' not in z.read(name)
                if name.endswith('.js'):
                    assert all(mark not in z.read(name) for mark in (b'createLab',b'Anti-pattern',b'fixtureData',b'../../lab/',b'../lab/'))
            for host in ('javascript','react','angular','vue','inline','load'):
                assert demo.read('build/'+host+'.js')==(folder/'assets'/group/(host+'.js')).read_bytes()
            assert all(k in demo.read('lab/lesson.html').decode() for k in r['ids'])
    inventory=json.loads((folder/'coverage.json').read_text())
    assert inventory['version']==data['version'] and inventory['total']==len(rows)
    assert list(inventory['counts'].values())==[len(c.WEB_IDS)]*9
    for item,row in zip(inventory['patterns'],rows,strict=True):
        assert item['id']==row['id'] and item['correctionOnly']==row['discouraged']
        assert item['status']==('complete' if row['status']['interactive'] else 'reference')
        assert set(item['checks'].values())=={row['status']['interactive']}
    with (folder/'downloads/web-coverage.csv').open(encoding='utf-8-sig',newline='') as stream:
        table=list(csv.DictReader(stream))
    assert [r['ID'] for r in table]==[x['id'] for x in rows]
    assert [r['Web status'] for r in table]==[x['status'] for x in inventory['patterns']]
    with (folder/'downloads/patterns.csv').open(encoding='utf-8-sig',newline='') as stream:
        table=list(csv.DictReader(stream))
    assert [x['Pattern ID'] for x in table]==[x['id'] for x in rows]
    for row,export in zip(rows,table):
        assert all(v['url'] in export['References'] for v in row['references'])
        assert all(v['url'] in export['Product examples'] for v in row['examples'])
    baseline=[r for r in rows if r['original']]
    refs=[ref for r in baseline for ref in r['references']]
    examples=[ex for r in baseline for ex in r['examples']]
    assert (len(baseline),len(set(r['category'] for r in baseline)),len(refs),len(examples),len(set(ex['url'] for ex in examples)),sum(bool(r['examples']) for r in baseline))==(557,21,1673,910,481,85)
    with tempfile.TemporaryDirectory() as temp, ZipFile(folder/'downloads/ai-ux.zip') as z:
        assert set(z.namelist())==set(c.skill_files(data))
        assert z.read('references/patterns.json')==(folder/'patterns.json').read_bytes()
        z.extractall(temp)
        for q,top in [('UX176','UX176'),('ask before sending','UX176'),('review before sending','UX124'),('recipient changed','UX508'),('implied consent','UX283'),('focus ring','UX555'),('UX270','UX270'),('UX277','UX277'),('UX283','UX283'),('UX166','UX166'),('UX178','UX178'),('allow one read','UX178'),('read versus write','UX166'),('UX230','UX230'),('UX232','UX232'),('citation moved','UX230'),('weak evidence','UX232'),('UX257', 'UX257'), ('UX253', 'UX253'), ('UX254', 'UX254'), ('UX255', 'UX255'), ('UX256', 'UX256'), ('UX258', 'UX258'), ('UX259', 'UX259'), ('UX319', 'UX319'), ('UX341', 'UX341'), ('lost receipt', 'UX257'), ('barge in', 'UX319'), ('pulse timing', 'UX341'), ('agent-readable errors', 'UX259'),('UX274', 'UX274'), ('UX265', 'UX265'), ('UX266', 'UX266'), ('UX267', 'UX267'), ('UX268', 'UX268'), ('UX269', 'UX269'), ('UX271', 'UX271'), ('UX272', 'UX272'), ('UX273', 'UX273'), ('UX275', 'UX275'), ('UX276', 'UX276'), ('UX280', 'UX280'), ('changed partner', 'UX274'), ('why ask for data', 'UX265'), ('remove stored data', 'UX266'), ('permission setup scope', 'UX267'), ('permission at point of use', 'UX268'), ('separate marketing permission', 'UX269'), ('stop queued sharing', 'UX271'), ('dismiss without renewal', 'UX272'), ('permission timeline', 'UX273'), ('all travelers approval', 'UX275'), ('eligibility only', 'UX276'), ('expired link', 'UX280'),('UX171', 'UX171'), ('UX172', 'UX172'), ('UX173', 'UX173'), ('UX174', 'UX174'), ('UX175', 'UX175'), ('UX177', 'UX177'), ('UX183', 'UX183'), ('UX184', 'UX184'), ('UX187', 'UX187'), ('UX188', 'UX188'), ('UX189', 'UX189'), ('UX190', 'UX190'), ('UX191', 'UX191'), ('UX192', 'UX192'), ('edit an agent plan', 'UX171'), ('inherited audience', 'UX172'), ('irreversible action label', 'UX173'), ('warning before action', 'UX174'), ('cancel queued export', 'UX175'), ('escalate uncertain match', 'UX177'), ('set a call allowance', 'UX183'), ('stop at the cap', 'UX184'), ('partial action receipt', 'UX187'), ('undo one change', 'UX188'), ('restore saved selection', 'UX189'), ('branch from a saved edit', 'UX190'), ('block a late agent edit', 'UX191'), ('resume from saved progress', 'UX192'),('UX158', 'UX158'), ('UX159', 'UX159'), ('UX160', 'UX160'), ('UX161', 'UX161'), ('UX162', 'UX162'), ('UX163', 'UX163'), ('UX164', 'UX164'), ('UX165', 'UX165'), ('UX167', 'UX167'), ('UX168', 'UX168'), ('UX169', 'UX169'), ('UX170', 'UX170'), ('UX179', 'UX179'), ('UX180', 'UX180'), ('UX181', 'UX181'), ('UX182', 'UX182'), ('UX185', 'UX185'), ('UX186', 'UX186'), ('UX193', 'UX193'), ('UX489', 'UX489'), ('UX507', 'UX507'), ('discover agent tools', 'UX158'), ('missing measurement units', 'UX159'), ('authority receipt', 'UX160'), ('available specialist', 'UX161'), ('compare agent publishers', 'UX162'), ('agent sandbox setup', 'UX163'), ('pending owner transfer', 'UX164'), ('advice versus execution', 'UX165'), ('gradual agent authority', 'UX167'), ('supervise a worker', 'UX168'), ('away mode stop rule', 'UX169'), ('effective automation badge', 'UX170'), ('revoke persistent approval', 'UX179'), ('narrow tool access', 'UX180'), ('inherited agent role', 'UX181'), ('enforce a new guardrail', 'UX182'), ('mixed risk approval queue', 'UX185'), ('cross device approval', 'UX186'), ('defer an agent correction', 'UX193'), ('cancel outstanding work', 'UX489'), ('expire standing access', 'UX507'),('UX263', 'UX263'), ('UX264', 'UX264'), ('UX262', 'UX262'), ('UX504', 'UX504'), ('UX505', 'UX505'), ('UX250', 'UX250'), ('UX251', 'UX251'), ('UX252', 'UX252'), ('UX260', 'UX260'), ('UX261', 'UX261'), ('UX278', 'UX278'), ('UX279', 'UX279'), ('UX281', 'UX281'), ('UX282', 'UX282'), ('UX284', 'UX284'), ('review a human handoff', 'UX263'), ('route a stalled request', 'UX264'), ('missing observation date', 'UX262'), ('permitted alternative', 'UX504'), ('wrong passage report', 'UX505'), ('answer specific vote', 'UX250'), ('submit a field correction', 'UX251'), ('report a single reply', 'UX252'), ('confirm repair scope', 'UX260'), ('apology with restore', 'UX261'), ('temporary trusted contact', 'UX278'), ('shared screen privacy', 'UX279'), ('nearby recipient change', 'UX281'), ('preview an agent audience', 'UX282'), ('retired data marketplace', 'UX284'),('UX236', 'UX236'), ('UX231', 'UX231'), ('UX506', 'UX506'), ('UX233', 'UX233'), ('UX235', 'UX235'), ('UX224', 'UX224'), ('UX225', 'UX225'), ('UX226', 'UX226'), ('UX227', 'UX227'), ('UX228', 'UX228'), ('UX229', 'UX229'), ('UX234', 'UX234'), ('UX237', 'UX237'), ('UX238', 'UX238'), ('UX239', 'UX239'), ('UX240', 'UX240'), ('UX241', 'UX241'), ('UX242', 'UX242'), ('UX246', 'UX246'), ('UX247', 'UX247'), ('UX243', 'UX243'), ('UX244', 'UX244'), ('UX245', 'UX245'), ('UX248', 'UX248'), ('UX249', 'UX249'), ('contradicting archive dates', 'UX236'), ('preserve claim position', 'UX231'), ('keyboard source peek', 'UX506'), ('independent source check', 'UX233'), ('highlight a disputed phrase', 'UX235'), ('identify a machine draft', 'UX224'), ('durable generated label', 'UX225'), ('preserve human edits', 'UX226'), ('pin a model revision', 'UX227'), ('inspect an issuer record', 'UX228'), ('point of use limitation', 'UX229'), ('explain a confidence score', 'UX234'), ('deduplicate source votes', 'UX237'), ('history of a disputed claim', 'UX238'), ('trace a catalog decision', 'UX239'), ('hypothetical decision change', 'UX240'), ('public process overview', 'UX241'), ('agent unfinished checks', 'UX242'), ('separate requester approver executor', 'UX246'), ('approve only reviewed edits', 'UX247'), ('task performance trend', 'UX243'), ('compare evaluation groups', 'UX244'), ('versioned transparency report', 'UX245'), ('match simulation and observed run', 'UX248'), ('compare experiment tradeoffs', 'UX249'),('UX089', 'UX089'), ('UX090', 'UX090'), ('UX091', 'UX091'), ('UX092', 'UX092'), ('UX514', 'UX514'), ('UX080', 'UX080'), ('UX081', 'UX081'), ('UX082', 'UX082'), ('UX083', 'UX083'), ('UX084', 'UX084'), ('UX085', 'UX085'), ('UX086', 'UX086'), ('UX087', 'UX087'), ('UX088', 'UX088'), ('UX093', 'UX093'), ('UX094', 'UX094'), ('UX095', 'UX095'), ('UX098', 'UX098'), ('UX096', 'UX096'), ('UX097', 'UX097'), ('UX099', 'UX099'), ('UX488', 'UX488'), ('temporary chat carryover', 'UX089'), ('project only memory visibility', 'UX090'), ('edit an individual memory', 'UX091'), ('why a memory was recalled', 'UX092'), ('stop learning keep instructions', 'UX514'), ('choose ready knowledge sources', 'UX080'), ('review connector account access', 'UX081'), ('filter integrations by connection', 'UX082'), ('resume after connector expiry', 'UX083'), ('inspect active prompt inputs', 'UX084'), ('measure remaining context capacity', 'UX085'), ('preserve instructions when condensing', 'UX086'), ('compact agent handover', 'UX087'), ('start with empty thread history', 'UX088'), ('undo a learned correction', 'UX093'), ('personal default versus override', 'UX094'), ('tone without changing task authority', 'UX095'), ('keep familiar controls after personalization', 'UX098'), ('project instructions for agents', 'UX096'), ('current team records with access', 'UX097'), ('carry selected settings to another app', 'UX099'), ('confirm suggested club name', 'UX488'),('UX285', 'UX285'), ('UX286', 'UX286'), ('UX287', 'UX287'), ('UX288', 'UX288'), ('UX289', 'UX289'), ('UX290', 'UX290'), ('UX291', 'UX291'), ('UX292', 'UX292'), ('UX293', 'UX293'), ('UX294', 'UX294'), ('UX295', 'UX295'), ('UX296', 'UX296'), ('UX297', 'UX297'), ('UX298', 'UX298'), ('UX299', 'UX299'), ('UX300', 'UX300'), ('UX301', 'UX301'), ('UX302', 'UX302'), ('UX303', 'UX303'), ('UX304', 'UX304'), ('confirm the current account before opening a booking', 'UX285'), ('expired email link with saved return location', 'UX286'), ('cancel a provider sign in and return safely', 'UX287'), ('review optional registration fields before sharing', 'UX288'), ('alternative to scanning a mailed invitation', 'UX289'), ('registered device prompt and missing key alternative', 'UX290'), ('cancel a biometric prompt and choose another method', 'UX291'), ('alternative to a remembered unlock gesture', 'UX292'), ('expired one time code and whole value entry', 'UX293'), ('used backup code with another recovery route', 'UX294'), ('replace secret questions with supported recovery', 'UX295'), ('review a session change without losing work', 'UX296'), ('unattended terminal with accessible timeout warning', 'UX297'), ('accessible route around a visual challenge', 'UX298'), ('missing automation signal with human review', 'UX299'), ('report an unfamiliar sign in without approving it', 'UX300'), ('connection indicator is not proof of a trusted site', 'UX301'), ('return from an unsafe destination warning', 'UX302'), ('changed device resets contact verification', 'UX303'), ('review security settings changes before saving', 'UX304'),('UX359', 'UX359'), ('UX360', 'UX360'), ('UX361', 'UX361'), ('UX362', 'UX362'), ('UX363', 'UX363'), ('UX364', 'UX364'), ('UX365', 'UX365'), ('UX366', 'UX366'), ('UX367', 'UX367'), ('UX368', 'UX368'), ('UX369', 'UX369'), ('UX370', 'UX370'), ('UX371', 'UX371'), ('UX372', 'UX372'), ('UX373', 'UX373'), ('UX374', 'UX374'), ('UX375', 'UX375'), ('UX502', 'UX502'), ('UX376', 'UX376'), ('UX377', 'UX377'), ('UX378', 'UX378'), ('UX379', 'UX379'), ('UX380', 'UX380'), ('UX381', 'UX381'), ('UX382', 'UX382'), ('UX383', 'UX383'), ('UX384', 'UX384'), ('UX385', 'UX385'), ('UX515', 'UX515'), ('review workflow order before a run', 'UX359'), ('explain a workflow branch from clip length', 'UX360'), ('apply a workflow policy without inheriting grants', 'UX361'), ('save a reusable skill without guest data', 'UX362'), ('route work to a specialist with one owner', 'UX363'), ('supervisor handles a blocked specialist', 'UX364'), ('show the limits of a delegated role', 'UX365'), ('select an eligible agent environment', 'UX366'), ('read an orchestration diagram without color', 'UX367'), ('scope simultaneous agent activity to the current assignment', 'UX368'), ('expire stale agent and collaborator presence', 'UX369'), ('wait for required branches before merging work', 'UX370'), ('aggregate partitions without counting a duplicate', 'UX371'), ('compare independent agent results before choosing', 'UX372'), ('compare two candidates and explain ties', 'UX373'), ('distinguish an independent critique from self review', 'UX374'), ('stop an agent self review loop at a limit', 'UX375'), ('keep dissenting proposals for human review', 'UX502'), ('replan from the latest observation', 'UX376'), ('check the version consumed by a downstream stage', 'UX377'), ('let advisers suggest but only one writer apply edits', 'UX378'), ('keep workspaces isolated until an explicit transfer', 'UX379'), ('detect overlapping edits before merge', 'UX380'), ('share a minimal handoff brief with evidence', 'UX381'), ('show ownership before and after handoff acceptance', 'UX382'), ('pair agent replies with the original request', 'UX383'), ('show model fallback and its data limits', 'UX384'), ('roll back a staged agent release after regression', 'UX385'), ('document callable actions and their result receipts', 'UX515'),('UX343', 'UX343'), ('UX344', 'UX344'), ('UX345', 'UX345'), ('UX357', 'UX357'), ('UX350', 'UX350'), ('UX351', 'UX351'), ('UX352', 'UX352'), ('UX355', 'UX355'), ('UX356', 'UX356'), ('UX435', 'UX435'), ('UX557', 'UX557'), ('UX353', 'UX353'), ('UX354', 'UX354'), ('UX346', 'UX346'), ('UX347', 'UX347'), ('UX348', 'UX348'), ('UX349', 'UX349'), ('UX358', 'UX358'), ('UX432', 'UX432'), ('UX433', 'UX433'), ('UX434', 'UX434'), ('check for a matching lamp receipt', 'UX343'), ('compare seller delivery and returns', 'UX344'), ('who handles my gear return', 'UX345'), ('review saved pickup and payment choices', 'UX357'), ('remove the optional camping mug', 'UX350'), ('trace a review summary to its sources', 'UX351'), ('align tent weights in kilograms', 'UX352'), ('tell stock from a restock estimate', 'UX355'), ('explain a backpack size mismatch', 'UX356'), ('verify quote permission and attribution', 'UX435'), ('tell a paid result from an organic match', 'UX557'), ('opt in to a price drop reminder', 'UX353'), ('explain why a cart total changed', 'UX354'), ('approve a single agent purchase', 'UX346'), ('check remaining agent allowance', 'UX347'), ('reject a second use of a payment pass', 'UX348'), ('distinguish a pending order from a receipt', 'UX349'), ('resolve a missing delivery with a shopping assistant', 'UX358'), ('compare monthly fees and trip limits', 'UX432'), ('locate the next renewal after a trial', 'UX433'), ('match a credit note to an invoice line', 'UX434'),('UX490', 'UX490'), ('UX491', 'UX491'), ('UX492', 'UX492'), ('UX551', 'UX551'), ('UX553', 'UX553'), ('UX554', 'UX554'), ('UX496', 'UX496'), ('UX493', 'UX493'), ('UX498', 'UX498'), ('UX497', 'UX497'), ('UX494', 'UX494'), ('UX495', 'UX495'), ('select a component library and review updates', 'UX490'), ('keep button variants behavior and constraints together', 'UX491'), ('constrain a generator to approved components and tokens', 'UX492'), ('test a wireframe with realistic text lengths', 'UX551'), ('link wireframe numbers to open design questions', 'UX553'), ('follow screen transitions and gesture alternatives', 'UX554'), ('compare prototype branches against a shared revision', 'UX496'), ('review design drift and retain approved exceptions', 'UX493'), ('show an accessible design rule inside the editor', 'UX498'), ('keep a private design review on device', 'UX497'), ('review recurring component requests before changing a library', 'UX494'), ('compare a coded control with the design reference', 'UX495'),('UX468', 'UX468'), ('UX469', 'UX469'), ('UX470', 'UX470'), ('UX471', 'UX471'), ('UX472', 'UX472'), ('UX473', 'UX473'), ('UX484', 'UX484'), ('keep a dashboard filter and its drilldown in the same scope', 'UX468'), ('compare a metric to a matching period when the baseline is zero', 'UX469'), ('reconcile chart segments with the full total including unknowns', 'UX470'), ('show a missing observation as a gap in a trend line', 'UX471'), ('compare district rates using a denominator and a map key', 'UX472'), ('order late events by occurrence and deduplicate retries', 'UX473'), ('compare an estimate and prediction interval with a planning threshold', 'UX484'),('UX474', 'UX474'), ('UX475', 'UX475'), ('UX476', 'UX476'), ('UX477', 'UX477'), ('UX478', 'UX478'), ('UX479', 'UX479'), ('UX516', 'UX516'), ('UX538', 'UX538'), ('UX539', 'UX539'), ('pause a moving background and protect the text contrast', 'UX474'), ('keep the current view when an older transition finishes late', 'UX475'), ('keep gradient lettering readable when text clipping is unavailable', 'UX476'), ('animate a confirmed count without announcing intermediate values', 'UX477'), ('skip a staged text reveal and read the whole message immediately', 'UX478'), ('offer the same card details with hover touch and keyboard', 'UX479'), ('keep floating controls legible when blur or transparency is unavailable', 'UX516'), ('separate a sticky bar at the scroll edge without hiding keyboard focus', 'UX538'), ('preview a surface opacity setting without silently saving it', 'UX539'),('UX999999',None)]+[(q,r['id']) for r in rows if r.get('web',{}).get('group') in c.SERIES for q in (r['id'],r['aliases'][0])]:
            res=subprocess.run([sys.executable,str(Path(temp)/'scripts/find.py'),q],capture_output=True,text=True)
            result=json.loads(res.stdout)
            assert result['release']==data['version']
            if top is None:
                assert res.returncode==1 and result['matches']==[]
            else:
                assert res.returncode==0
                r=result['pattern'] if 'pattern' in result else result['matches'][0]
                assert r['id']==top,(q,r['id'])
    return dict(interactive=sum(r['status']['interactive'] for r in rows),pages=len(html),records=len(rows),localLinks=sum(map(len,links.values())),originalReferences=len(refs),
        exampleMappings=len(examples),productPages=481,illustrated=sum(bool(r['status']['illustration'])for r in rows),
        reviewNotes=sum(bool(r['failures']) for r in rows),failureCases=sum(len(r['failures']) for r in rows),version=data['version'])

def edit_fixtures():
    with tempfile.TemporaryDirectory() as tmp:
        target=Path(tmp)/'records'
        shutil.copytree(ROOT/'content/patterns',target)
        def expect_bad(payload,path):
            path.write_text(c.dump(payload))
            try:c.records(target)
            except (ValueError,KeyError,TypeError):return
            raise AssertionError('Malformed change accepted')
        k='UX989898'
        f=target/(k+'.json')
        expect_bad(dict(id='UX176',name='Duplicate',cat='Trial',desc='A duplicate.'),f)
        new=dict(id=k,name='Trial pattern',cat='Trial',desc='An isolated fixture.')
        expect_bad(dict(new,related=['UX999999']),f)
        expect_bad(dict(new,refs=[dict(src=1,url='javascript:bad',access='Public',kind='Link',title='Unsafe')]),f)
        f.write_text(c.dump(new))
        changed=target/'UX176.json'
        r=json.loads(changed.read_text())
        r['desc']='An edited draft.'
        changed.write_text(c.dump(r))
        rows=c.records(target)
        assert len(rows)==len(c.records())+1 and next(x for x in rows if x['id']=='UX176')['description']==r['desc']
        expect_bad(dict(r,refs=[]),changed)

if __name__=='__main__':
    if not __debug__:raise RuntimeError("Do not disable Python assertions")
    edit_fixtures()
    result=verify(ROOT/'dist')
    if '--candidate' in sys.argv:
        live=verify(ROOT/'candidate')
        assert result['records']==live['records'] and result['version']==live['version']
        for f in (ROOT/'dist').rglob('*'):
            if not f.is_file():continue
            rel=f.relative_to(ROOT/'dist')
            if str(rel).startswith('assets/header/') or f.name in ('robots.txt','version.json'):continue
            before=f.read_bytes()
            if f.suffix=='.html':
                base='../'*(len(rel.parts)-1)
                before=before.replace(b'<meta name="robots" content="noindex, nofollow">',b'').replace((base+'assets/header/header.js').encode(),b'https://tedt.org/assets/global-header/v1/header.js')
            assert (ROOT/'candidate'/rel).read_bytes()==before,rel
        result['candidateParity']=True
    print(json.dumps(result,indent=2))
    (ROOT/'review').mkdir(exist_ok=True)
    (ROOT/'review/verification.json').write_text(json.dumps(result,indent=2)+'\n')
