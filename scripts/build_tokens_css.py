#!/usr/bin/env python3
"""Compile design-system/tokens.json into design-system/tokens.css.

Usage: python3 scripts/build_tokens_css.py
The first theme is the default (:root); each further theme is a [data-theme="<id>"] block.
"""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent / "design-system"
t = json.loads((root / "tokens.json").read_text())
themes = [th["id"] for th in t["color"]["themes"]]
first = themes[0]

def val(v, theme):
    return v if isinstance(v, str) else v.get(theme, v.get(first))

out = [f"/* {t['name']} — generated from tokens.json by scripts/build_tokens_css.py. Do not edit by hand. */"]
for i, th in enumerate(themes):
    sel = f':root, [data-theme="{th}"]' if i == 0 else f'[data-theme="{th}"]'
    lines = [f"  --{tok['name']}: {val(tok['value'], th)};" for tok in t["color"]["tokens"]]
    lines += [f"  --{tok['name']}: {val(tok['value'], th)};" for tok in t.get("shadow", {}).get("tokens", [])]
    out.append(sel + " {\n" + "\n".join(lines) + "\n}")
lines = []
for fam in ("spacing", "radius"):
    lines += [f"  --{tok['name']}: {tok['value']};" for tok in t[fam]["tokens"]]
lines += [f"  --font-{k}: {v};" for k, v in t["type"]["families"].items()]
out.append(":root {\n" + "\n".join(lines) + "\n}")
for g in t["type"]["groups"]:
    for s in g["styles"]:
        props = [f"font-family: var(--font-{s.get('family', g['family'])})", f"font-size: {s['fontSize']}",
                 f"line-height: {s['lineHeight']}", f"font-weight: {s['fontWeight']}"]
        if "letterSpacing" in s:
            props.append(f"letter-spacing: {s['letterSpacing']}")
        if s["name"] == "label":
            props.append("text-transform: uppercase")
        out.append(f".{s['name']} {{ " + "; ".join(props) + "; }")
(root / "tokens.css").write_text("\n\n".join(out) + "\n")
print(f"wrote {root / 'tokens.css'} ({len(themes)} themes)")
