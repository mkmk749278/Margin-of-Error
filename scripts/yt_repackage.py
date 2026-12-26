#!/usr/bin/env python3
"""Change a live video's title and/or thumbnail, keeping everything else, and log the old and new package (PLAYBOOK §13.6).

  python3 scripts/yt_repackage.py VIDEO_ID --title "New title" [--thumbnail FILE.jpg] --log films/<slug>/youtube/package_log.md [--dry-run]
Only after Claude and Gemini both agree the pair and every word sits on a confirmed claims.csv row. The old thumbnail is saved beside the log.
"""
import argparse, json, os, time, urllib.error, urllib.parse, urllib.request
from datetime import date
from pathlib import Path
Y = "https://www.googleapis.com/youtube/v3/"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("--title"); ap.add_argument("--thumbnail"); ap.add_argument("--log", required=True)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    d = urllib.parse.urlencode(dict(client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
        refresh_token=os.environ["YT_REFRESH_TOKEN_MARGINOFERROR"], grant_type="refresh_token")).encode()
    h = {"Authorization": "Bearer " + json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", d))["access_token"]}
    def read():
        return json.load(urllib.request.urlopen(urllib.request.Request(f"{Y}videos?part=snippet,statistics&id={a.video}", headers=h)))["items"][0]
    v = read(); s = v["snippet"]; old = s["title"]
    if a.title and (len(a.title) > 100 or "<" in a.title or ">" in a.title):
        print("title refused: over 100 characters or angle brackets"); return 2
    print(f"{a.video}\n  old: {old}\n  new: {a.title or '(unchanged)'}\n  thumbnail: {a.thumbnail or '(unchanged)'}")
    if a.dry_run: return 0
    log = Path(a.log); log.parent.mkdir(parents=True, exist_ok=True)
    if a.thumbnail:
        t = s["thumbnails"]; url = (t.get("maxres") or t["high"])["url"]
        (log.parent / f"live_before_{date.today()}.jpg").write_bytes(urllib.request.urlopen(url).read())
    if a.title and a.title != old:
        keep = {k: s[k] for k in ("description", "tags", "categoryId", "defaultLanguage", "defaultAudioLanguage") if k in s}
        body = json.dumps({"id": a.video, "snippet": {**keep, "title": a.title}}).encode()
        urllib.request.urlopen(urllib.request.Request(f"{Y}videos?part=snippet", body, {**h, "Content-Type": "application/json"}, method="PUT"))
    if a.thumbnail:
        urllib.request.urlopen(urllib.request.Request(f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={a.video}",
            Path(a.thumbnail).read_bytes(), {**h, "Content-Type": "image/jpeg"}, method="POST"))
    for _ in range(6):                                # YouTube can serve the old title for some seconds
        n = read()["snippet"]
        if not a.title or n["title"] == a.title: break
        time.sleep(5)
    else:
        print("  title not confirmed live yet: read it again before trusting this log")
    same = all(n.get(k) == s.get(k) for k in ("description", "tags", "categoryId"))
    print("  live now:", n["title"], "| description, tags and category kept:", same)
    new = not log.exists()
    with log.open("a") as f:
        if new: f.write("# Package changes on the live video\n\n| Date | Views then | Old title | New title | Thumbnail |\n|---|---|---|---|---|\n")
        f.write(f"| {date.today()} | {v['statistics'].get('viewCount')} | {old} | {n['title']} | {Path(a.thumbnail).name if a.thumbnail else 'unchanged'} |\n")
    return 0 if same else 1


if __name__ == "__main__":
    raise SystemExit(main())
