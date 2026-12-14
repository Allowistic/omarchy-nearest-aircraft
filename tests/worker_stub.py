"""Offline stand-in for the polling process in the lifecycle test."""
import argparse
import json
from pathlib import Path
import signal
import sys
import time

parser = argparse.ArgumentParser()
parser.add_argument("--state-dir", type=Path, required=True)
parser.add_argument("command", choices=["worker", "control"])
parser.add_argument("--follow-stdin", action="store_true")
parser.add_argument("--range-miles", type=int)
args, _ = parser.parse_known_args()
scenario = args.state_dir.name
if args.command == "control":
    action = json.loads(sys.stdin.readline())["action"]
    if action == "pause" and not (args.state_dir / "exited").exists():
        sys.exit(1)
    sys.exit(0)


def stop(_signal, _frame):
    if scenario == "slow-exit" and args.range_miles == 20:
        time.sleep(1.4)
    if scenario == "pause":
        time.sleep(0.4)
        (args.state_dir / "exited").touch()
    raise SystemExit(0)


signal.signal(signal.SIGTERM, stop)
tail = sys.stdin.readline().strip()
address = sys.stdin.readline().strip() if args.follow_stdin else ""
counter = args.state_dir / "starts"
starts = int(counter.read_text()) + 1 if counter.exists() else 1
counter.write_text(str(starts))

while True:
    state = "error" if scenario == "rapid-exits" and starts % 2 == 0 else "empty"
    fields = {}
    if scenario == "follow":
        state = "ok"
        sample = dict(hex="abc123", displayId="TEST", distanceMi=5, positionTime=time.time())
        fields = dict(generatedAt=time.time(), nearest=sample if not address else dict(sample,hex="bbbbbb"),
                      followed=dict(sample, hex=address, distanceMi=800) if address else None)
    print(json.dumps({**fields,
        "schema": 1, "state": state, "configured": True,
        "starts": starts, "rangeMiles": args.range_miles, "tail": tail,
    }), flush=True)
    if scenario == "rapid-exits" or (scenario == "healthy-run" and starts == 1):
        sys.exit(1)
    time.sleep(0.25)
