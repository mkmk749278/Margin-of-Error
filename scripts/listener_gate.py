#!/usr/bin/env python3
"""The cold-listener gate (PLAYBOOK §7.4a): no recording block and no generated voice until people who know nothing
about the case have heard these exact words, understood them and stayed. Called by vo_blocks.py and tts_elevenlabs.py.

films/<slug>/review/cold_listener.md must hold, each on its own line:
  Script: <first 16 characters of vo.txt's sha256>
  Listeners: <3 or more>
  Result: PASS

  python3 scripts/listener_gate.py films/<slug>      # prints the hash to write and says whether the gate passes
"""
import hashlib
import re
import sys
from pathlib import Path


def script_hash(film: Path) -> str:
    """Hash of the words only, so a change of line breaks does not reopen the gate."""
    words = " ".join((film / "script/vo.txt").read_text().split())
    return hashlib.sha256(words.encode()).hexdigest()[:16]


def check(film: Path) -> str | None:
    """None when the gate passes, else the reason it does not."""
    want = script_hash(film)
    report = film / "review/cold_listener.md"
    if not report.exists():
        return f"no {report}: run prompts/cold_listener_v1.md on three fresh listeners first"
    text = report.read_text()

    def field(name: str) -> str:
        found = re.findall(rf"^{name}:\s*(\S+)", text, re.M)
        return found[-1] if found else ""

    if field("Script") != want:
        return f"the script changed since the listeners heard it (now {want}, tested {field('Script') or 'none'})"
    if not field("Listeners").isdigit() or int(field("Listeners")) < 3:
        return "fewer than three fresh listeners"
    if field("Result") != "PASS":
        return f"the listener test did not pass (Result: {field('Result') or 'missing'})"
    return None


def require(film: Path) -> None:
    reason = check(film)
    if reason:
        sys.exit(f"cold-listener gate (PLAYBOOK 7.4a): {reason}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    target = Path(sys.argv[1])
    print(f"Script: {script_hash(target)}")
    require(target)
    print("cold-listener gate passed")
