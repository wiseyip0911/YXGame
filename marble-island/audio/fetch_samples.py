"""Fetch the CC0 source recordings used by render.py. No network is used by the game."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen
import json
import re
import time

CACHE = Path(__file__).resolve().parent / ".samples"
REPOS = {
    "meta": ("facebookincubator/Meta-open-sound", "514c926efecdb3c7812bf00eedf8e5c8d61dd681"),
    "vsco": ("sgossner/VSCO-2-CE", "440300901dfe9275fd84e0b7763af1f8443ae62e"),
    "vcsl": ("sgossner/VCSL", "c1ea7bcc3c7309650ab0da9d15c9cd1fbc4a4c7e"),
}
WATER = {
    "splash.mp3": "https://cdn.freesound.org/previews/478/478704_9961300-hq.mp3",
    "plop.ogg": "https://cdn.freesound.org/previews/860/860797_8908475-lq.ogg",
    "shore.ogg": "https://cdn.freesound.org/previews/352/352356_2309965-lq.ogg",
}
USER_AGENT = "Chaoxi Youlegang acoustic game audio"


def fetch(url, timeout=25):
    for attempt in range(3):
        try:
            with urlopen(Request(url, headers={"User-Agent": USER_AGENT}), timeout=timeout) as r:
                return r.read()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(1 + attempt)


def paths(project):
    repository, revision = REPOS[project]
    url = f"https://api.github.com/repos/{repository}/git/trees/{revision}?recursive=1"
    return [item["path"] for item in json.loads(fetch(url))["tree"] if item["type"] == "blob"]


def original(project, path):
    repository, revision = REPOS[project]
    return f"https://raw.githubusercontent.com/{repository}/{revision}/{quote(path, safe='/')}"


def source_files():
    with ThreadPoolExecutor(3) as pool:
        files = dict(zip(REPOS, pool.map(paths, REPOS)))
    result = {}

    def choose(name, project, pattern):
        found = sorted(path for path in files[project] if re.search(pattern, path, re.I))
        if not found:
            raise ValueError(f"No pinned sample found for {name}: {pattern}")
        result[name] = original(project, found[0])

    guitar = {
        "E2": "LowE", "G2": "LowE", "A2": "A", "C3": "A", "D3": "D",
        "F3": "D", "G3": "G", "A3": "G", "C4": "G", "D4": "G",
        "E4": "HighE", "G4": "HighE", "A4": "HighE", "C5": "HighE",
    }
    for note, string in guitar.items():
        choose(f"guitar-{note}.ogg", "meta",
               rf"meta-nylon-guitar/ogg/.*String{string}_(?:Vel01\w*|Vel02\w*)_{note}_01\.ogg$")
    for note in ("G2", "C3", "E3", "G3", "A3", "C4", "E4", "G4", "B4", "D5", "F5", "A5"):
        choose(f"piano-{note}.ogg", "meta", rf"meta-piano/ogg/.*Vel02_{note}_01\.ogg$")
    for note in ("A1", "E2"):
        for take in (1, 2):
            choose(f"bass-{note}-{take}.wav", "vsco", rf"Solo Contrabass/Pizz/.*_{note}_v1_rr{take}\.wav$")
    for note in ("F3", "C4", "G4", "B4", "F5"):
        choose(f"marimba-{note}.wav", "vsco", rf"^Percussion/Marimba/.*_{note}_loud_01\.wav$")
    for note in ("G3", "B3", "D4", "F4", "A4", "C5", "E5"):
        choose(f"vibes-{note}.wav", "vcsl", rf"Vibraphone/Soft Mallets/.*_{note}_v1_rr1_Main\.wav$")

    for name, pattern in {
        "wood-a": r"/claves_mf_2\.wav$",
        "wood-b": r"/claves_mf_3\.wav$",
        "wood-low-a": r"/slitdrum0_ff_1\.wav$",
        "wood-low-b": r"/slitdrum0_ff_3\.wav$",
        "scrape-a": r"/guiro_short2\.wav$",
        "scrape-b": r"/guiro_short4\.wav$",
        "shaker-a": r"/shake2\.wav$",
        "shaker-b": r"/shake5\.wav$",
        "shaker-c": r"/shake7\.wav$",
    }.items():
        choose(name + ".wav", "vsco", pattern)

    return result


def cache_file(entry):
    name, url = entry
    dest = CACHE / name
    if dest.exists():
        return
    data = fetch(url)
    if not (data[:4] in (b"OggS", b"RIFF") or data.startswith((b"ID3", b"\xff\xfb", b"\xff\xf3"))):
        raise ValueError(f"{name}: source did not return audio")
    dest.write_bytes(data)


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    manifest = CACHE / "sources.json"
    if manifest.exists():
        sources = json.loads(manifest.read_text(encoding="utf-8"))
    else:
        sources = source_files()
    sources.update(WATER)
    manifest.write_text(json.dumps(sources, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    with ThreadPoolExecutor(7) as pool:
        list(pool.map(cache_file, sources.items()))
    print(f"Prepared {len(sources)} CC0 source recordings in {CACHE.name}.")


if __name__ == "__main__":
    main()
