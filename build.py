"""Builds the site into _site/. Each folder library/ENT-002-light-trap/ becomes a chapter."""
import json, re, shutil, pathlib, markdown, mammoth
from PIL import Image
root = pathlib.Path(__file__).parent; out = root/'_site'
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(root, out, ignore=shutil.ignore_patterns('_site','library','.git*','*.py','.DS_Store'))
chapters = {c['id']: c for c in json.loads((root/'data/chapters.json').read_text('utf-8'))}

def to_png(src, folder):
    if src.suffix.lower() == '.png':
        return shutil.copy(src, folder/src.name).name
    Image.open(src).save(folder/(src.stem+'.png'))
    return src.stem+'.png'

for folder in sorted((root/'library').glob('ENT-*')):
    m = re.match(r'(ENT-\d+)-?(.*)', folder.name); cid, slug = m[1], m[2]
    img = out/'assets/images/chapters'/cid; img.mkdir(parents=True, exist_ok=True)
    web = f'../assets/images/chapters/{cid}/'
    names = {f.name: to_png(f, img) for f in folder.iterdir() if f.suffix.lower() in ('.png','.jpg','.jpeg','.webp')}
    meta = {'title': slug.replace('-',' ').title(), 'category': 'Field Sampling Methods', 'summary': '', 'contributor': '', 'status': 'draft'}
    info = folder/'info.txt'
    text = info.read_text('utf-8-sig') if info.exists() else ''
    md, docx = folder/'chapter.md', next(folder.glob('*.docx'), None)
    if md.exists():
        body = md.read_text('utf-8-sig')
        fm = re.match(r'\s*---\s*\n(.*?)\n---\s*\n', body, re.S)
        if fm: text += '\n'+fm[1]; body = body[fm.end():]
        html = markdown.markdown(body, extensions=['tables'])
        for old, new in names.items(): html = html.replace(f'src="{old}"', f'src="{web}{new}"')
    elif docx:
        count = []
        def picture(image):
            count.append(1); tmp = img/f'doc-{len(count)}.tmp'
            with image.open() as f: tmp.write_bytes(f.read())
            name = tmp.with_suffix('.png').name; Image.open(tmp).save(img/name); tmp.unlink(); return {'src': web+name}
        with docx.open('rb') as f:
            html = mammoth.convert_to_html(f, convert_image=mammoth.images.img_element(picture)).value
    else:
        print('Skipped (no chapter.md or .docx):', folder.name); continue
    for line in text.splitlines():
        k, sep, v = line.partition(':')
        if sep and k.strip().lower() in meta: meta[k.strip().lower()] = v.strip()
    # "Q: ..." followed by "A: ..." becomes a click-to-reveal card
    html = re.sub(r'<p>Q:\s*(.*?)(?:</p>\s*<p>|\s*<br />\s*|\n)A:\s*(.*?)</p>', r'<details><summary>\1</summary><p>\2</p></details>', html, flags=re.S)
    sections = []
    for i, part in enumerate(p for p in re.split(r'(?=<h[12]>)', html) if p.strip()):
        h = re.match(r'<h[12]>(.*?)</h[12]>', part, re.S)
        sections.append({'id': f's{i}', 'title': re.sub('<.*?>','',h[1]) if h else 'Overview', 'type': 'html', 'content': part[h.end():] if h else part})
    chapters[cid] = {'id': cid, 'title': meta['title'], 'category': meta['category'], 'summary': meta['summary'],
        'contributor': {'name': meta['contributor']}, 'reviewStatus': meta['status'], 'sections': sections}
    print('Added', cid, meta['title'])

(out/'data/chapters.json').write_text(json.dumps(sorted(chapters.values(), key=lambda c: int(c['id'][4:])), ensure_ascii=False), 'utf-8')
