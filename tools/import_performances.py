"""Import an actor-per-folder collection into the web and Unity projects."""
import argparse
import hashlib
import concurrent.futures
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unicodedata

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web" / "performances"
RESOURCES = ROOT / "BIG CHAMPIONSHIP/Assets/Resources"
NAMES = {"Leonardo Dicaprio": "Leonardo DiCaprio", "Robert Downey Jr": "Robert Downey Jr.",
         "Chaning Tatum": "Channing Tatum", "James Mardsen": "James Marsden",
         "Marin Freeman": "Martin Freeman", "Oscar Isaak": "Oscar Isaac",
         "Aaron Taylor- Johnson": "Aaron Taylor-Johnson"}

def identifier(name):
    return unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower().replace(".", "").replace(" ", "-")


def import_actor(folder, ffmpeg):
    name = NAMES.get(folder.name, folder.name)
    actor_id = identifier(name)
    files = sorted(p for p in folder.iterdir() if p.suffix.lower() in {".gif", ".mp4", ".webp"})
    if not files:
        raise ValueError(f"No supported media in {folder}")
    videos = []
    seen = set()
    for source in files:
        digest = hashlib.sha256(source.read_bytes()).digest()
        if digest in seen:
            continue
        seen.add(digest)
        index = len(videos) + 1
        dest = WEB / f"{actor_id}--{index:02}.mp4"
        with tempfile.TemporaryDirectory() as scratch:
            input_path = source
            if source.suffix.lower() != ".mp4":
                # Some downloaded GIFs are actually WebP. Decode by file signature.
                with Image.open(source) as im:
                    if im.format != "GIF":
                        input_path = Path(scratch) / "animation.gif"
                        frames, delays = [], []
                        for frame in range(im.n_frames):
                            im.seek(frame)
                            frames.append(im.convert("RGB"))
                            delays.append(im.info.get("duration", 80))
                        frames[0].save(input_path, save_all=True, append_images=frames[1:], duration=delays)
            cmd = [ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-i", str(input_path),
                   "-an", "-vf", "scale='min(720,iw)':'min(720,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2,setsar=1", "-vsync", "vfr",
                   "-c:v", "libx264", "-threads", "2", "-preset", "veryfast", "-crf", "19",
                   "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(dest)]
            subprocess.run(cmd, check=True)
        shutil.copyfile(dest, RESOURCES / "Performances" / dest.name)
        subprocess.run([ffmpeg, "-loglevel", "error", "-y", "-i", str(dest), "-frames:v", "1",
                        "-q:v", "3", str(dest.with_suffix(".jpg"))], check=True)
        videos.append("performances/" + dest.name)
    poster = WEB / (actor_id + ".jpg")
    subprocess.run([ffmpeg, "-loglevel", "error", "-y", "-i", str(WEB / Path(videos[0]).name),
                    "-frames:v", "1", "-q:v", "3", str(poster)], check=True)
    shutil.copyfile(poster, RESOURCES / "Posters" / poster.name)
    return dict(id=actor_id, name=name, photo="performances/" + poster.name, videos=videos)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument("ffmpeg")
    args = parser.parse_args()
    for out in [WEB, RESOURCES / "Performances", RESOURCES / "Posters"]:
        out.mkdir(parents=True, exist_ok=True)
    active = json.loads((ROOT / "tools/active-cast.json").read_text(encoding="utf-8"))
    folders = [p for p in sorted(args.folder.iterdir()) if p.is_dir()
               and identifier(NAMES.get(p.name,p.name)) in active]
    if len(folders) != len(active):
        parser.error("Some active actors have no source directory")
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        actors = list(pool.map(lambda p: import_actor(p, args.ffmpeg), folders))
    if {actor["id"] for actor in actors} != set(active):
        parser.error("Actor directories must match the catalog without duplicate IDs")
    for actor in actors:
        actor["ru"] = active[actor["id"]]
    pack = dict(id="hollywood-creator-v1", title="BEST ACTOR", actors=actors)
    (WEB.parent / "packs.js").write_text("window.PACKS = " + json.dumps([pack], ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(len(actors), "actors,", sum(len(a["videos"]) for a in actors), "clips")
