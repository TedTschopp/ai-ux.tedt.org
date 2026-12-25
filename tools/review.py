"""Assemble a local review bundle. This program cannot deploy or record an approval."""
from pathlib import Path
import hashlib,sys,json,subprocess,tempfile,shutil
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'app'))
from catalog import pack,compile_data,records,skill_files,dump

def sha(data):
    return hashlib.sha256(data).hexdigest()

def snapshot(folder):
    return {str(p.relative_to(folder)):p.read_bytes() for p in folder.rglob('*') if p.is_file() and not p.name.startswith('.DS_')}

def bundle(dest):
    subprocess.run([sys.executable,'tests/verify.py','--candidate'],cwd=ROOT,check=True)
    data=compile_data(records())
    release=snapshot(ROOT/'candidate')
    preview=snapshot(ROOT/'dist')
    assets={k:v for k,v in snapshot(ROOT/'integrations').items() if k in ('metadata.json','guide.md')}
    intake={f'submissions/ai-ux/{name}':content for name,content in skill_files(data).items()}
    intake['submissions/ai-ux/metadata.json']=assets.pop('metadata.json')
    intake['submissions/ai-ux/README.md']=assets.pop('guide.md')
    dest.mkdir(exist_ok=True,parents=True)
    files={'site.zip':release,'preview.zip':preview,'integrations.zip':{**assets,**intake}}
    for name,payload in files.items():
        pack(dest/name,payload)
    digests={f:sha((dest/f).read_bytes()) for f in files}
    digests['downloads/ai-ux.zip']=sha(release['downloads/ai-ux.zip'])
    manifest=dict(catalog=data['version'],sha256=digests)
    manifest['reviewId']=sha(dump(manifest).encode())
    (dest/'release.json').write_text(json.dumps(manifest,indent=2)+'\n')
    print('Prepared for review only.',manifest['reviewId'])
    return manifest

def check(directory,approved):
    m=json.loads((directory/'release.json').read_text())
    digest=m.pop('reviewId')
    if not approved or digest!=approved or sha(dump(m).encode())!=digest:
        raise ValueError('No match for the reviewed release.')
    for name,expected in m['sha256'].items():
        if name.startswith('downloads/'):continue
        if sha((directory/name).read_bytes())!=expected:
            raise ValueError(name+' changed. Rebuild, retest and request fresh review.')
    return True

def rehearse(directory):
    # Dummy decisions, only in a disposable copy. No publishing function exists.
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)/'rehearsal'
        shutil.copytree(directory,d)
        fixture=json.loads((d/'release.json').read_text())['reviewId']
        for wrong in (None,'no','older-test-build'):
            try:check(d,wrong)
            except ValueError:pass
            else:raise AssertionError('An unrecognized ID passed')
        assert check(d,fixture)
        with (d/'site.zip').open('ab') as f:f.write(b'changed')
        try:check(d,fixture)
        except ValueError:return
        raise AssertionError('Edited build passed')

if __name__=='__main__':
    dest=ROOT/'review/release'
    bundle(dest)
    rehearse(dest)
    print('Local comparison rehearsal passed. No approval recorded.')
