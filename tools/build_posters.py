"""Build offline small poster assets for the curated film cards."""
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from PIL import Image

web = Path(__file__).resolve().parents[1] / "web"
films = json.loads((web / "works.js").read_text(encoding="utf-8").split("const FILMS = ",1)[1].split(";\nconst WORKS",1)[0])
extra = (web / "actress-works.js").read_text(encoding="utf-8")
films.update(json.loads(extra.split("Object.assign(FILMS, ",1)[1].split(");\nObject.assign(WORKS",1)[0]))
out = web / "posters"
out.mkdir(exist_ok=True)

def poster(film):
    film_id = str(int(film["id"]))
    path = out / (film_id + ".jpg")
    if path.exists():
        with Image.open(path) as image:
            image.verify()
        return
    url = f"https://st.kp.yandex.net/images/film_iphone/iphone360_{film_id}.jpg"
    with TemporaryDirectory() as tmp:
        download = Path(tmp) / "poster.jpg"
        subprocess.run(["curl.exe","-fsSL","--retry","2","--max-time","45","-o",str(download),url], check=True)
        with Image.open(download) as image:
            image.thumbnail((216,324), Image.Resampling.LANCZOS)
            image.convert("RGB").save(path, quality=87, optimize=True)

with ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(poster, films.values()))
print("Verified posters:", len(films))
