#!/usr/bin/env python3
"""Resemble Enhance on a Kaggle GPU: the same enhancer, pins and settings as tools/modal/enhance.py (PLAYBOOK §7.7a).

  python3 tools/kaggle/enhance.py --slug <film> --indir in --outdir out [--nfe 64 --lambd 0.1 --tau 0.5]

Free (Kaggle gives 30 GPU hours a week); used when the Modal account is at its spend limit. The takes go up as a PRIVATE
dataset and the job is a PRIVATE kernel; both are checked to be private before the job starts. Needs the `kaggle` package and
its credentials. Every audio file in --indir comes back as <name>_enh.wav (44.1 kHz mono, 24-bit) in --outdir.
"""
import argparse
import ast
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = pathlib.Path(__file__).resolve().parents[2]
MODAL = ast.parse((ROOT / "tools/modal/enhance.py").read_text())
STUB = next(ast.literal_eval(n.value) for n in MODAL.body if isinstance(n, ast.Assign) and n.targets[0].id == "STUB")

WORKER = '''
import pathlib, subprocess, sys, time
import torch, torchaudio
STUB = {stub!r}
for p, body in STUB.items():
    f = pathlib.Path("/tmp/stub", p); f.parent.mkdir(parents=True, exist_ok=True); f.write_text(body)
sys.path.insert(0, "/tmp/stub")
from huggingface_hub import snapshot_download
snapshot_download("ResembleAI/resemble-enhance", allow_patterns=["enhancer_stage2/*"], local_dir="/tmp/model")
from resemble_enhance.enhancer.inference import enhance
assert torch.cuda.is_available(), "no GPU"
files = sorted(p for p in pathlib.Path("/kaggle/input").rglob("*") if p.suffix.lower() in (".mp3", ".wav", ".flac"))
assert files, "no audio in the dataset"
for src in files:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-ac", "1", "/tmp/in.wav"], check=True)
    wav, sr = torchaudio.load("/tmp/in.wav")
    t = time.time()
    out, osr = enhance(wav.mean(0), sr, "cuda", nfe={nfe}, solver="midpoint", lambd={lambd}, tau={tau}, run_dir=pathlib.Path("/tmp/model/enhancer_stage2"))
    torchaudio.save(f"/kaggle/working/{{src.stem.removesuffix('_raw')}}_enh.wav", out.unsqueeze(0).cpu(), osr, format="wav", bits_per_sample=24)
    print(f"{{src.name}}: {{wav.shape[1] / sr:.1f}} s of audio in {{time.time() - t:.1f}} s, {{osr}} Hz", flush=True)
'''
# the kernel builds the Modal image's exact environment (Python 3.11, same pins) beside Kaggle's own
SETUP = '''
import pathlib, subprocess, sys
run = lambda *c: subprocess.run(c, check=True)
run(sys.executable, "-m", "pip", "install", "-q", "uv")
uv = [sys.executable, "-m", "uv"]
run(*uv, "venv", "--python", "3.11", "/tmp/v")
pip = [*uv, "pip", "install", "-q", "--python", "/tmp/v/bin/python"]
run(*pip, "torch==2.1.1", "torchaudio==2.1.1", "--index-url", "https://download.pytorch.org/whl/cu121")
run(*pip, "numpy==1.26.2", "scipy==1.11.4", "librosa==0.10.1", "soundfile==0.12.1", "omegaconf==2.3.0", "resampy==0.4.2", "tqdm==4.66.1",
    "rich==13.7.0", "matplotlib==3.8.1", "pandas==2.1.3", "tabulate==0.8.10", "huggingface_hub==0.26.2", "setuptools<81")
run(*pip, "--no-deps", "resemble-enhance==0.0.1")
pathlib.Path("/tmp/worker.py").write_text({worker!r})
run("/tmp/v/bin/python", "/tmp/worker.py")
'''


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("--slug", required=True)
    a.add_argument("--indir", required=True)
    a.add_argument("--outdir", required=True)
    a.add_argument("--nfe", type=int, default=64)
    a.add_argument("--lambd", type=float, default=0.1)
    a.add_argument("--tau", type=float, default=0.5)
    a.add_argument("--gpu", default="NvidiaTeslaT4", help="the P100 is retired (28 DEC 2026)")
    a.add_argument("--user", default="", help="Kaggle account name; saves the listing call, which is rate limited (429)")
    o = a.parse_args()
    from kaggle.api.kaggle_api_extended import KaggleApi

    api = KaggleApi()
    api.authenticate()
    user = o.user
    if not user:
        mine = api.kernels_list(mine=True, page_size=1) or api.dataset_list(mine=True)
        if not mine:
            sys.exit("cannot read the account name from Kaggle")
        user = mine[0].ref.split("/")[0]
    files = sorted(p for p in pathlib.Path(o.indir).iterdir() if p.suffix.lower() in (".mp3", ".wav", ".flac"))
    if not files:
        sys.exit(f"no audio in {o.indir}")
    stamp = time.strftime("%m%d%H%M")
    name = f"{o.slug}-takes-{stamp}"
    with tempfile.TemporaryDirectory() as d:
        ds, kn = pathlib.Path(d, "ds"), pathlib.Path(d, "kn")
        ds.mkdir()
        kn.mkdir()
        for p in files:
            shutil.copy(p, ds)
        (ds / "dataset-metadata.json").write_text(json.dumps({"title": name, "id": f"{user}/{name}", "licenses": [{"name": "other"}]}))
        api.dataset_create_new(str(ds), public=False, quiet=True)
        for _ in range(40):
            time.sleep(6)
            try:
                if "ready" in str(api.dataset_status(f"{user}/{name}")).lower():
                    break
            except Exception:  # not visible yet
                continue
        else:
            sys.exit("the dataset never became ready")
        found = [x for x in api.dataset_list(mine=True, search=name) if x.ref.endswith(name)]
        if not found or not found[0].is_private:
            sys.exit("STOP: the dataset is not private")
        worker = WORKER.format(stub=STUB, nfe=o.nfe, lambd=o.lambd, tau=o.tau)
        (kn / "run.py").write_text(SETUP.format(worker=worker))
        kid = f"{user}/{o.slug}-enhance-{stamp}"
        (kn / "kernel-metadata.json").write_text(json.dumps({
            "id": kid, "title": f"{o.slug}-enhance-{stamp}", "code_file": "run.py", "language": "python", "kernel_type": "script",
            "is_private": True, "enable_gpu": True, "enable_internet": True, "machine_shape": o.gpu,
            "dataset_sources": [f"{user}/{name}"], "competition_sources": [], "kernel_sources": []}))
        r = api.kernels_push(str(kn))  # a refused push is returned, not raised
        if r is None or getattr(r, "error", None):
            sys.exit(f"Kaggle refused the job: {getattr(r, 'error', 'no answer')}")
    out = pathlib.Path(o.outdir)
    out.mkdir(parents=True, exist_ok=True)
    print(f"started {kid.split('/')[1]}", flush=True)
    s = "unknown"
    for _ in range(160):  # two hours: the free GPUs can queue
        time.sleep(45)
        try:
            s = str(api.kernels_status(kid).status).lower()
        except Exception as e:  # 429: the status call is rate limited; the job itself carries on
            print(f"status not read ({type(e).__name__}), asking again", flush=True)
            continue
        if "complete" in s or "error" in s or "cancel" in s:
            break
    api.kernels_output(kid, str(out), force=True, quiet=True)
    done = sorted(out.glob("*_enh.wav"))
    print(f"{s}: {len(done)} of {len(files)} takes in {out}")
    if len(done) != len(files):
        sys.exit("some takes are missing: read the .log in the output folder")


if __name__ == "__main__":
    main()
