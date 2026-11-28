#!/usr/bin/env python3
"""Drop photos into assets/portfolio/, run:  python3 scripts/sync-portfolio.py
It rebuilds portfolio.json (keeps captions you already wrote)."""
import json, os, re
D="assets/portfolio"; old={}
if os.path.exists("portfolio.json"): old={i["src"]:i.get("caption","") for i in json.load(open("portfolio.json"))}
items=[]
for f in sorted(os.listdir(D)):
    if f.lower().endswith((".jpg",".jpeg",".png",".webp")):
        src=f"{D}/{f}"; cap=old.get(src) or re.sub(r"^\d+[-_]*","",os.path.splitext(f)[0]).replace("-"," ").replace("_"," ").title()
        items.append({"src":src,"caption":cap})
json.dump(items,open("portfolio.json","w"),indent=2,ensure_ascii=False); print(len(items),"photos in portfolio.json")
