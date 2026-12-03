"""Build a read-only HTML preview from the native whiteboard's canonical JSON."""
import json
from html import escape
from pathlib import Path
import re

src = Path("artifacts/ideas/db")
dest = Path("_site/ideas")
dest.mkdir(parents=True, exist_ok=True)
meta = json.loads((src / "board/meta.json").read_text(encoding="utf-8"))
elements = [(i, json.loads((src / f"elements/{i}.json").read_text(encoding="utf-8"))) for i in meta["order"]]
colors = dict(yellow="#fff0b5", blue="#dceaff", green="#dff2d9", pink="#fadce7", white="#fff", peach="#ffe3d0", purple="#e8ddf9")
def text(value):
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", escape(value)).replace("\n", "<br>")
items = []
for ident, e in elements:
    if e["type"] not in ("shape", "container", "text"):
        continue
    kind = e["type"]
    style = f'left:{int(e["x"])}px;top:{int(e["y"])}px;'
    if kind != "text":
        style += f'width:{int(e["w"])}px;height:{int(e["h"])}px;--tint:{colors.get(e.get("color"), "#fff")}'
    else:
        style += f'font-size:{ {"title":48,"large":28,"body":16}.get(e.get("size"),16)}px'
    items.append(f'<div class="{kind}" style="{style}">{text(e.get("text",""))}</div>')
width = max(int(e.get("x",0))+int(e.get("w",600)) for _,e in elements)+50
height = max(int(e.get("y",0))+int(e.get("h",60)) for _,e in elements)+50
html = f"""<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ideas — Exams App</title>
<style>*{{box-sizing:border-box}}body{{margin:0;font:15px system-ui,sans-serif;color:#292927;background:#f9f9f7}}header{{padding:20px 28px;border-bottom:1px solid #ddd}}h1{{margin:8px 0;font-size:27px}}a{{color:inherit}}.scroll{{overflow:auto;padding:40px;background-image:radial-gradient(#d4d4d0 1px,transparent 1px);background-size:20px 20px}}.canvas{{position:relative;width:{width}px;height:{height}px}}.canvas>div{{position:absolute;white-space:normal}}.shape{{border-radius:7px;padding:20px;background:var(--tint);box-shadow:0 2px 5px #0002;line-height:1.5;font-size:17px}}.container{{border:1px dashed #b9b9b5;border-radius:14px;background:color-mix(in srgb,var(--tint) 23%,transparent);padding:0 12px;line-height:1.6;font-weight:600;transform:translateY(-28px);padding-bottom:28px;height:calc(100% + 28px)}}.text{{font-weight:600}}p{{margin:6px 0;color:#61615e}}</style>
<header><a href="../">Exams App</a><h1>Stage 0 — Ideas</h1><p>Tentativa 02 · prévia somente leitura. Edite e mova os cartões no Open Artifact local.</p><a href="https://github.com/ianmaciel7/exams-app/tree/dev/artifacts/ideas">Whiteboard no repositório</a></header><div class="scroll"><div class="canvas">{''.join(items)}</div></div></html>"""
(dest / "index.html").write_text(html, encoding="utf-8")
