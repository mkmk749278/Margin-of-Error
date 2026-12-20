#!/usr/bin/env python3
"""Measure YouTube demand per case (PLAYBOOK §3a step 1, the demand gate): top long films (8 min+) by views, the biggest
in the last 18 months, and the long films of the last 6 months. One search phrase per line in FILE.

  python3 scripts/demand_scan.py FILE        # uses YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN_MARGINOFERROR; never print them
About 200 quota units per phrase (two search.list calls). Results are leads from the top results, not Studio data."""
import json, os, re, sys, urllib.error, urllib.parse, urllib.request
from datetime import date, timedelta
def _post(url, data):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=urllib.parse.urlencode(data).encode()), timeout=30))
tok = _post("https://oauth2.googleapis.com/token", dict(client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
            refresh_token=os.environ["YT_REFRESH_TOKEN_MARGINOFERROR"], grant_type="refresh_token"))
H = {"Authorization": "Bearer " + tok["access_token"]}
def get(url, q):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(url + "?" + urllib.parse.urlencode(q), headers=H), timeout=30))
    except urllib.error.HTTPError as e: return {"error": e.code, "body": e.read().decode()[:300]}
D18 = str(date.today() - timedelta(days=548)); D6 = str(date.today() - timedelta(days=183))
API="https://www.googleapis.com/youtube/v3/"
def dur(s):
    m=re.match(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?",s); d,h,mi,se=[int(x or 0) for x in m.groups()]; return d*86400+h*3600+mi*60+se
Q=[l.strip() for l in open(sys.argv[1]) if l.strip()]
for q in Q:
    r=get(API+"search",dict(part="id",q=q,type="video",order="viewCount",maxResults=25,relevanceLanguage="en",videoDuration="any"))
    ids=[i["id"]["videoId"] for i in r.get("items",[])]
    r2=get(API+"search",dict(part="id",q=q,type="video",order="viewCount",maxResults=15,relevanceLanguage="en",publishedAfter=D6+"T00:00:00Z"))
    ids+= [i["id"]["videoId"] for i in r2.get("items",[])]
    if not ids: print(q,"ERR",r.get("error"),r.get("body","")[:120]); continue
    v=get(API+"videos",dict(part="snippet,statistics,contentDetails",id=",".join(dict.fromkeys(ids))))
    rows=[]
    for x in v.get("items",[]):
        d=dur(x["contentDetails"]["duration"]); n=int(x["statistics"].get("viewCount",0)); p=x["snippet"]["publishedAt"][:10]
        rows.append((n,d,p,x["snippet"]["channelTitle"][:22],x["snippet"]["title"][:60]))
    lng=[r for r in rows if r[1]>=480]
    big=max(lng,default=(0,))
    f18=max([r for r in lng if r[2]>=D18],default=(0,))
    f6=[r for r in lng if r[2]>=D6]
    f6s=sum(r[0] for r in f6)
    print(f"\n## {q}\n biggest long {big[0]:>10,} | fresh<18mo {f18[0]:>9,} | long films last 6 mo: {len(f6)} totalling {f6s:,}")
    for r in sorted(lng,reverse=True)[:3]: print("   ",f"{r[0]:>10,} {r[1]//60}m {r[2]} {r[3]} | {r[4]}")
    for r in sorted(f6,reverse=True)[:3]: print("  6mo",f"{r[0]:>10,} {r[1]//60}m {r[2]} {r[3]} | {r[4]}")
