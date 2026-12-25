"""Add a private JSON draft. Never overwrite a pattern or the source baseline."""
from pathlib import Path
import argparse,json,re
folder=Path(__file__).resolve().parents[1]/'content/patterns'
p=argparse.ArgumentParser()
for key in ['id','name','category','description']:p.add_argument(key)
a=p.parse_args()
if not re.fullmatch('UX[0-9]{3,6}',a.id) or (folder/(a.id+'.json')).exists():
    p.error('Choose an unused UX ID with 3–6 digits')
if not all(v.strip() for v in vars(a).values()):p.error('Provide a name, category and description.')
dest=folder/(a.id+'.json')
with dest.open('x',encoding='utf8') as f:
    json.dump(dict(id=a.id,name=a.name,cat=a.category,desc=a.description,aliases=[],guidance='',related=[],refs=[],cases=[],failures=[]),f,ensure_ascii=False,indent=2)
    f.write('\n')
print(dest)
