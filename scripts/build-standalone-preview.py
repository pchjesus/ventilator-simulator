#!/usr/bin/env python3
"""Bundle local static educational runtime into offline, directly openable review HTML.
Only generated preview links are rewritten; source files and Boyacto originals stay unchanged.
This is NOT a production bundler. CI verifies both outputs in a browser."""
from pathlib import Path
import re
import sys
import zipfile

root=Path(sys.argv[1]).resolve()
destination=Path(sys.argv[2]).resolve()
destination.mkdir(parents=True,exist_ok=True)
imp=re.compile(r"^\s*import\s*\{([^}]+)\}\s*from\s*['\"]([^'\"]+)['\"];?\s*$",re.M)
def code_for(entry):
    order,visited,imports=[],set(),{}
    def visit(path):
        if path in visited:return
        visited.add(path)
        source=(root/path).read_text(encoding="utf-8")
        found=[]
        for fields,dependency in imp.findall(source):
            dep=str(((root/path).parent/dependency).resolve().relative_to(root))
            found.append((fields.strip(),dep))
            visit(dep)
        imports[path]=found
        order.append((path,source))
    visit(entry)
    sections=['"use strict";','const __mods={};']
    for path,source in order:
        use="\n".join("const {"+fields+"}=__mods["+repr(dep)+"];" for fields,dep in imports[path])
        names=set(re.findall(r"^export\s+(?:const|let|var|function|class)\s+([a-zA-Z_$][\w$]*)",source,re.M))
        if path=="src/waveform-compare.js":names.update(["COMPARE_DURATION","COMPARE_COUNT"])
        if path=="src/learning-room.js":
            # The Boyacto link lives in a JavaScript template literal, not in learn.html.
            # Rewire ONLY the generated review; untouched original sources remain identical.
            old='href="./index.html"'
            if source.count(old)!=1:raise RuntimeError("unexpected Boyacto legacy-link contract")
            source=source.replace(old,'href="./Ventilator_Interactive_Review.html"')
        source=imp.sub("",source)
        source=re.sub(r"^export\s+(?=(?:const|let|var|function|class)\b)","",source,flags=re.M)
        publish="" if path==entry else "\n__mods["+repr(path)+"]={"+",".join(sorted(names))+"};"
        sections.append("(function(){\n"+use+"\n"+source+publish+"\n})();")
    return "\n".join(sections).replace("</script","<\\/script")
def build(input_html,style_paths,entry,out_name,old_link,new_link):
    html=(root/input_html).read_text(encoding="utf-8")
    html=re.sub(r'\s*<link rel="stylesheet" href="\./[a-zA-Z0-9_./-]+">',"",html)
    # Both <script src="..." type="module"> and Boyacto's reversed attribute order.
    html=re.sub(r'\s*<script\b(?=[^>]*\btype="module")(?=[^>]*\bsrc="\./src/[a-zA-Z0-9_./-]+")[^>]*></script>',"",html)
    if re.search(r'<script\b[^>]*\bsrc=',html):raise RuntimeError("unexpected external script in "+input_html)
    css="\n".join((root/f).read_text(encoding="utf-8") for f in style_paths)
    html=html.replace("</head>","<style>\n"+css+"\n</style>\n</head>")
    if old_link not in html:raise RuntimeError("missing original navigation "+old_link)
    html=html.replace(old_link,new_link)
    js=code_for(entry)
    if input_html=="index.html":
        # Original modular engine first, new presentation adapter afterward.
        adapter=(root/"src/workbench-v3-entry.js").read_text(encoding="utf-8")
        prefix='import "./app.js";'
        if not adapter.startswith(prefix):raise RuntimeError("unexpected workbench module")
        js+="\n"+adapter[len(prefix):]
        addon=(root/"src/learning-interiors.js").read_text(encoding="utf-8")
        addon_prefix="import './workbench-v3-entry.js';"
        if not addon.startswith(addon_prefix):raise RuntimeError("unexpected learning interiors import contract")
        js+="\n"+addon[len(addon_prefix):]
    html=html.replace("</body>","<script>\n"+js+"\n</script>\n</body>")
    result=destination/out_name
    result.write_text(html,encoding="utf-8")
    return result

studio=build("index.html",["styles.css","experience-rebuild.css","workbench-v2.css","workbench-v3.css","learning-interiors.css"],"src/app.js",
 "Ventilator_Interactive_Review.html",'href="./learn.html"','href="./Boyacto_Independent_Learning.html"')
boyacto=build("learn.html",["learning-room.css"],"src/learning-room.js",
 "Boyacto_Independent_Learning.html",'href="./index.html"','href="./Ventilator_Interactive_Review.html"')
readme=destination/"README_Review.txt"
readme.write_text("Ventilator Simulator · 직접 조작하는 UX 검토본\n\n"
 "1. Ventilator_Interactive_Review.html 파일을 브라우저에서 연다.\n"
 "2. 장비 조작 · 개념과 실습 · 가상 임상 사례를 직접 선택하고 조작한다.\n"
 "3. Boyacto 독립 학습실 버튼으로 원본 A/B/C 학습을 확인한다.\n\n"
 "두 HTML은 같은 폴더에 있어야 상호 이동한다. 모든 JavaScript/CSS는 각 파일에 내장된다.\n"
 "실제 환자 치료 및 실기기 조작 용도 아님. 학생·임상 전문가 검증 전 검토용이다.\n"
 "원 프로젝트의 learn.html, 생리학 엔진, 기존 기본 평가·CASE 정답 데이터는 유지했다. 심화 형성평가와 심화 CASE는 별도 검토용 문항이다.\n",encoding="utf-8")
with zipfile.ZipFile(destination/"Ventilator_UX_Interactive_Review.zip","w",compression=zipfile.ZIP_DEFLATED) as archive:
    for file in [studio,boyacto,readme]:archive.write(file,file.name)
print("Offline review created:",studio.stat().st_size,boyacto.stat().st_size)
