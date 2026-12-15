"""Import one folder per participant, using FFmpeg with libx264 and the active roster."""
import argparse
import concurrent.futures
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile

from import_performances import ROOT, identifier


def run_ffmpeg(exe, *args):
    result = subprocess.run(
        [exe, "-nostdin", "-hide_banner", "-loglevel", "error", *map(str, args)],
        capture_output=True,
    )
    if result.returncode:
        raise ValueError(result.stderr.decode("utf-8", errors="replace"))


def import_folder(folder, ffmpeg, stage, names):
    videos = []
    all_digests = []
    for source in sorted(folder.iterdir()):
        if not source.is_file() or source.suffix.lower() not in {".gif", ".mp4", ".webp"}:
            raise ValueError(f"Unexpected input: {source}")
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        all_digests.append((digest, source))
        target = stage / f"{identifier(folder.name)}--{len(videos)+1:02}.mp4"
        try:
            run_ffmpeg(ffmpeg, "-xerror", "-i", source, "-map", "0:v:0", "-an",
                       "-vf", "scale='min(720,iw)':'min(720,ih)':force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2,setsar=1",
                       "-vsync", "vfr", "-c:v", "libx264", "-threads", "2", "-preset",
                       "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-movflags",
                       "+faststart", target)
            run_ffmpeg(ffmpeg, "-xerror", "-i", target, "-f", "null", "-")
            run_ffmpeg(ffmpeg, "-i", target, "-frames:v", "1", "-q:v", "3", target.with_suffix(".jpg"))
        except ValueError as exc:
            raise ValueError(f"{source}: {exc}") from exc
        videos.append("actresses/" + target.name)
    if not videos:
        raise ValueError(f"Empty folder: {folder}")
    return dict(id=identifier(folder.name), name=folder.name, ru=names[folder.name],
                photo=videos[0][:-4]+".jpg", videos=videos), all_digests


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("ffmpeg")
    args = parser.parse_args()
    names = json.loads((ROOT/"tools/active-actresses.json").read_text(encoding="utf-8-sig"))
    folders = sorted(args.source.iterdir())
    if (len(folders) != 128 or any(not f.is_dir() for f in folders)
            or {f.name for f in folders} != set(names)
            or len(set(map(identifier, names))) != 128):
        parser.error("The source must contain exactly the 128 named folders from active-actresses.json")
    web = ROOT/"web"
    dest = web/"actresses"
    with tempfile.TemporaryDirectory(dir=web) as staging:
        stage = Path(staging)
        with concurrent.futures.ThreadPoolExecutor(4) as pool:
            results = list(pool.map(lambda f: import_folder(f, args.ffmpeg, stage, names), folders))
        actors = [actor for actor, _ in results]
        digest_paths = {}
        for _, digests in results:
            for digest, path in digests:
                if digest in digest_paths:
                    raise ValueError(f"Duplicate media: {path} and {digest_paths[digest]}")
                digest_paths[digest] = path
        dest.mkdir(exist_ok=True)
        for file in stage.iterdir():
            shutil.move(str(file), dest / file.name)
        pack = dict(id="best-actress-v1", title="BEST ACTRESS", actors=actors)
        manifest = stage/"actresses.js"
        manifest.write_text("window.PACKS.push("+json.dumps(pack, indent=2, ensure_ascii=False)+");\n", encoding="utf-8")
        manifest.replace(web/"actresses.js")
        print(f"{len(actors)} participants, {len(digest_paths)} unique, decoded clips.")


if __name__ == "__main__":
    main()
