"""Create or check a private M6A snapshot. Run in the repository root."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import argparse
import json
import subprocess

base = Path("review/m6a")
tag = "M6A-RC1"
manifest = base / "manifest.json"
prior = base / "M5-accepted.zip"
archive = base / ("NextEra-Compass-" + tag + ".zip")
root_files = "README.md .gitignore package.json package-lock.json tsconfig.json astro.config.mjs playwright.config.ts".split()

def files(*dirs):
    return sorted(p.as_posix() for d in dirs for p in Path(d).rglob("*") if p.is_file())

def digest(raw):
    return sha256(raw).hexdigest()

def tree(paths):
    marks = {p:digest(Path(p).read_bytes()) for p in sorted(paths)}
    stamp = digest("".join(h+"  "+p+"\n" for p,h in marks.items()).encode())
    return dict(sha256=stamp, files=marks)

def inputs():
    return {
        "build":tree(files("dist")),
        "content":tree(files("src/content")),
        "source":tree(files("src","public")+root_files[2:]),
    }

def check():
    record = json.loads(manifest.read_text(encoding="utf-8"))
    assert record["candidate"] == tag
    for k,actual in inputs().items():
        expected = record[k]
        if expected != actual:
            changed = [p for p in expected["files"].keys() | actual["files"].keys()
                       if expected["files"].get(p)!=actual["files"].get(p)]
            raise SystemExit(f"{k} mismatch: {changed[:10]}")
        print(k, len(actual["files"]), actual["sha256"])
    if prior.exists():
        assert digest(prior.read_bytes()) == record["rollbackSha256"]
        with ZipFile(prior) as rollback:
            assert rollback.testzip() is None
            assert sum(p.endswith("/index.html") for p in rollback.namelist()) == 222
            diff = sorted(p for p in set(rollback.namelist()) | record["source"]["files"].keys()
                          if (p.startswith(("src/", "public/")) or p in root_files[2:]) and
                          (p not in rollback.namelist() or not Path(p).exists() or rollback.read(p)!=Path(p).read_bytes()))
            assert diff == record["changedProductFiles"], diff
            print("M5 rollback checked. Changed product files",diff)
    else:
        print("Separate rollback archive absent. Rollback not checked.")
    return record

def freeze():
    data=inputs()
    assert sum(f.endswith("/index.html") for f in data["build"]["files"])==222
    with ZipFile(prior) as z:
        changed=sorted(p for p in set(z.namelist()) | data["source"]["files"].keys()
                       if (p.startswith(("src/", "public/")) or p in root_files[2:]) and
                       (p not in z.namelist() or not Path(p).exists() or z.read(p)!=Path(p).read_bytes()))
    record=dict(candidate=tag, status="Internal only. Draft group preview. No pilot or publication approval.",
                buildId=tag+"-"+data["build"]["sha256"][:12],
                contentId="groups-"+data["content"]["sha256"][:12],
                rollbackSha256=digest(prior.read_bytes()), changedProductFiles=changed,
                node=subprocess.check_output(["node","-v"],text=True).strip(),
                lockfileVersion=json.loads(Path("package-lock.json").read_bytes())["lockfileVersion"],
                **data)
    with manifest.open("x",encoding="utf-8",newline="\n") as f:
        f.write(json.dumps(record,indent=2)+"\n")
    print(record["buildId"],record["contentId"])
    check()

def pack():
    check()
    allfiles = root_files+files("src","public","e2e","tests","scripts","dist","digital-product")
    allfiles += [p for p in files(base) if Path(p).suffix in {".md",".csv",".log",".json",".png"}]
    assert all(Path(p).suffix not in {".pyc",".env"} and "__pycache__" not in p for p in allfiles)
    assert prior.exists()
    with ZipFile(archive,"x",compression=ZIP_DEFLATED) as z:
        for p in sorted(allfiles):
            info = ZipInfo(p,(2026,12,23,0,0,0))
            info.compress_type=ZIP_DEFLATED
            info.create_system=3
            info.external_attr=0o100644 << 16
            z.writestr(info,Path(p).read_bytes())
    with ZipFile(archive) as z:
        assert z.testzip() is None
        assert all(z.read(p)==Path(p).read_bytes() for p in allfiles)
    checksums="".join(digest(p.read_bytes())+"  "+p.name+"\n" for p in (archive,prior,manifest))
    (base/"SHA256SUMS.txt").write_text(checksums,encoding="utf-8",newline="\n")
    print(len(allfiles),"files. SHA-256\n"+checksums)

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action",choices=["freeze","check","pack"])
    args=parser.parse_args()
    {"freeze":freeze,"check":check,"pack":pack}[args.action]()
