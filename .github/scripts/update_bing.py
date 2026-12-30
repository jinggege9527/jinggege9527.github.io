#!/usr/bin/env python3
"""每日增量拉取微软必应中国区官方壁纸接口，按年去重追加到 data/bing/<year>.json。"""
import json
import os
import re
import urllib.request
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA_DIR = os.path.join(ROOT, "data", "bing")
YEARS_PATH = os.path.join(DATA_DIR, "years.json")
API_URL = "https://cn.bing.com/HPImageArchive.aspx?format=js&idx=0&n=8&mkt=zh-CN"


def check_url_ok(url):
    try:
        req = urllib.request.Request(
            url,
            method="HEAD",
            headers={"User-Agent": "bing-gallery-sync/1.0"},
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            return 200 <= resp.status < 400
    except Exception:
        return False


def fetch_latest():
    req = urllib.request.Request(API_URL, headers={"User-Agent": "bing-gallery-sync/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    return payload.get("images") or []


def normalize(raw):
    enddate = str(raw.get("enddate") or "").strip()
    if not re.match(r"^\d{8}$", enddate):
        return None
    date_iso = f"{enddate[:4]}-{enddate[4:6]}-{enddate[6:8]}"
    year = int(enddate[:4])

    urlbase = (raw.get("urlbase") or "").strip()
    url = (raw.get("url") or "").strip()
    title = re.sub(r"\s+", " ", (raw.get("title") or "").strip())
    copyright_text = re.sub(r"\s+", " ", (raw.get("copyright") or "").strip())
    link = (raw.get("copyrightlink") or "").strip()

    if urlbase.startswith("/"):
        urlbase_full = "https://cn.bing.com" + urlbase
    else:
        urlbase_full = urlbase
    if url.startswith("/"):
        url_full = "https://cn.bing.com" + url
    else:
        url_full = url

    uhd_url = f"{urlbase_full}_UHD.jpg" if urlbase_full else ""
    hd_url = f"{urlbase_full}_1920x1080.jpg" if urlbase_full else url_full.split("&")[0]

    has_uhd = bool(uhd_url and check_url_ok(uhd_url))
    if has_uhd:
        full_url = uhd_url
        thumb_url = f"{uhd_url}&pid=hp&w=640&h=360&rs=1&c=4"
        fallback_url = hd_url
    else:
        full_url = hd_url
        thumb_url = f"{hd_url}&pid=hp&w=640&h=360&rs=1&c=4" if "bing.com/th?id=" in hd_url else hd_url
        fallback_url = hd_url

    if not title and copyright_text:
        title = copyright_text.split("(")[0].strip()

    item = {
        "d": date_iso,
        "t": title,
        "c": copyright_text,
        "u": full_url,
        "s": thumb_url,
    }
    if fallback_url and fallback_url != full_url:
        item["f"] = fallback_url
    if has_uhd:
        item["uhd"] = 1
    if link.startswith("https://") or link.startswith("http://"):
        item["l"] = link
    return year, item


def load_year(year):
    path = os.path.join(DATA_DIR, f"{year}.json")
    if not os.path.exists(path):
        return []
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def save_year(year, items):
    path = os.path.join(DATA_DIR, f"{year}.json")
    items = sorted(items, key=lambda x: x["d"], reverse=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, separators=(",", ":"))
    return items


def rebuild_years_index():
    years_meta = []
    total = 0
    latest_date = ""
    for name in sorted(os.listdir(DATA_DIR), reverse=True):
        if not re.match(r"^\d{4}\.json$", name):
            continue
        year = int(name[:4])
        items = load_year(year)
        if not items:
            continue
        uhd_count = sum(1 for x in items if x.get("uhd"))
        years_meta.append({"year": year, "count": len(items), "uhd": uhd_count})
        total += len(items)
        if items[0]["d"] > latest_date:
            latest_date = items[0]["d"]
    with open(YEARS_PATH, "w", encoding="utf-8") as f:
        json.dump(
            {"updated": latest_date, "total": total, "years": years_meta},
            f,
            ensure_ascii=False,
            separators=(",", ":"),
        )


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    raws = fetch_latest()
    added_by_year = defaultdict(list)

    year_cache = {}
    existing_dates = {}
    for raw in raws:
        res = normalize(raw)
        if not res:
            continue
        year, item = res
        if year not in year_cache:
            year_cache[year] = load_year(year)
            existing_dates[year] = {x["d"] for x in year_cache[year]}
        if item["d"] in existing_dates[year]:
            continue
        existing_dates[year].add(item["d"])
        year_cache[year].append(item)
        added_by_year[year].append(item["d"])

    if not added_by_year:
        print("No new Bing wallpapers.")
        return

    for year, dates in sorted(added_by_year.items()):
        save_year(year, year_cache[year])
        print(f"Updated {year}.json with: {', '.join(sorted(dates))}")

    rebuild_years_index()
    print("Rebuilt years.json")


if __name__ == "__main__":
    main()
