#!/usr/bin/env python3
"""
Best-effort, non-blocking mirror push from Mac to family UGREEN HomeGit (homegit remote).
Strictly uses the scoped `sync.token` file under ~/Library/Application Support/HomeGit/private/
with a 0o700 temp askpass script cleaned up in finally. Zero secrets printed or stored in .git/config.

Pure Python 3.9+ stdlib.
"""

from __future__ import annotations

import argparse
import os
import shlex
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

DEFAULT_REPO = Path(__file__).resolve().parent.parent
PRIVATE_DIR = Path.home() / "Library/Application Support/HomeGit/private"
CERT_PATH = PRIVATE_DIR / "server.crt"
TOKEN_PATH = PRIVATE_DIR / "sync.token"
HOMEGIT_USER = "homeadmin"


def _mask(text: str, secret: str) -> str:
    return text.replace(secret, "***") if secret else text


def _make_askpass(token_file: Path) -> tuple[Path, Path]:
    directory = Path(tempfile.mkdtemp(prefix="homegit-sync-askpass-"))
    os.chmod(directory, 0o700)
    script = directory / "askpass.sh"
    script.write_text(
        f"""#!/bin/sh
case "$1" in *Username*) printf '%s\\n' {HOMEGIT_USER} ;; *) exec /usr/bin/awk '{{gsub(/^[ \\t\\r\\n]+|[ \\t\\r\\n]+$/, "")}} length($0) > 0 {{ printf "%s\\n", $0; exit }}' {shlex.quote(str(token_file))} ;; esac
""",
        encoding="utf-8",
    )
    os.chmod(script, 0o700)
    return directory, script


def _finish(msg: str, *, ok: bool, best_effort: bool) -> int:
    print(msg, flush=True)
    if ok or best_effort:
        return 0
    return 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Mirror push to family UGREEN HomeGit")
    parser.add_argument("--repo", default=str(DEFAULT_REPO), help="Local Git repo path")
    parser.add_argument("--remote", default="homegit", help="Target remote name")
    parser.add_argument("--branch", default="main", help="Branch to push")
    parser.add_argument("--timeout", type=int, default=20, help="Git command timeout seconds")
    parser.add_argument("--cert", default=str(CERT_PATH), help="Path to public server.crt")
    parser.add_argument("--token-file", default=str(TOKEN_PATH), help="Path to scoped sync.token")
    parser.add_argument("--best-effort", action="store_true", help="Exit 0 even when skipped/offline")
    parser.add_argument("--check-only", action="store_true", help="Run ls-remote instead of push")
    args = parser.parse_args(argv)

    repo = Path(args.repo).resolve()
    cert = Path(args.cert)
    token_file = Path(args.token_file)
    secret = ""

    if not repo.is_dir():
        return _finish("homegit_skipped:missing_repo", ok=False, best_effort=args.best_effort)

    # Confirm remote exists without touching credentials
    rm = subprocess.run(
        ["git", "-C", str(repo), "remote", "get-url", args.remote],
        capture_output=True,
        text=True,
        timeout=5,
        check=False,
    )
    if rm.returncode != 0 or not rm.stdout.strip():
        return _finish("homegit_skipped:no_remote", ok=False, best_effort=args.best_effort)

    if not cert.is_file():
        return _finish("homegit_skipped:missing_cert", ok=False, best_effort=args.best_effort)
    if not token_file.is_file():
        return _finish("homegit_skipped:missing_token", ok=False, best_effort=args.best_effort)

    try:
        secret = token_file.read_text(encoding="utf-8").strip()
    except OSError:
        return _finish("homegit_skipped:unreadable_token", ok=False, best_effort=args.best_effort)
    if not secret:
        return _finish("homegit_skipped:empty_token", ok=False, best_effort=args.best_effort)

    ask_dir: Path | None = None
    try:
        ask_dir, askpass = _make_askpass(token_file)
        git_env = {
            **os.environ,
            "LC_ALL": "C",
            "GIT_SSL_CAINFO": str(cert),
            "GIT_TERMINAL_PROMPT": "0",
            "GIT_ASKPASS": str(askpass),
            "GIT_OPTIONAL_LOCKS": "0",
            "NO_PROXY": "*",
            "no_proxy": "*",
            "HTTP_PROXY": "",
            "HTTPS_PROXY": "",
            "ALL_PROXY": "",
            "http_proxy": "",
            "https_proxy": "",
            "all_proxy": "",
        }
        git_args = (
            ["git", "-c", "http.followRedirects=false", "-c", "http.sslVerify=true", "-c", "credential.helper=", "-C", str(repo), "ls-remote", "--refs", args.remote]
            if args.check_only
            else ["git", "-c", "http.followRedirects=false", "-c", "http.sslVerify=true", "-c", "credential.helper=", "-C", str(repo), "push", args.remote, f"refs/heads/{args.branch}:refs/heads/{args.branch}"]
        )
        proc = subprocess.run(
            git_args,
            env=git_env,
            capture_output=True,
            text=True,
            timeout=max(5, int(args.timeout)),
            check=False,
        )
        if proc.returncode == 0:
            return _finish("homegit_check_ok" if args.check_only else "homegit_pushed", ok=True, best_effort=args.best_effort)
        err_tail = _mask((proc.stderr or "").strip().splitlines()[-1] if (proc.stderr or "").strip() else f"exit_{proc.returncode}", secret)
        return _finish(f"homegit_skipped:{err_tail[:120]}", ok=False, best_effort=args.best_effort)
    except subprocess.TimeoutExpired:
        return _finish("homegit_skipped:timeout", ok=False, best_effort=args.best_effort)
    except Exception as exc:
        return _finish(f"homegit_skipped:{_mask(type(exc).__name__, secret)}", ok=False, best_effort=args.best_effort)
    finally:
        if ask_dir is not None:
            shutil.rmtree(ask_dir, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(main())
