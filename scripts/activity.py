#!/usr/bin/env python3
"""Counts the merged pull requests of each week for the graph on the CV.

    python scripts/activity.py --accounts A,B [--publish OWNER/REPO]

Without --publish it writes lib/activity.json. With it, the file is committed to `main` through the
GitHub API when a new week has closed, and the site deploys itself. It runs every Monday.

A week is Monday to Sunday, UTC. Only closed weeks count, and the file keeps the last 13. All
repositories that `gh` can see with these accounts are included; the file holds only the counts.
If anything cannot be read, nothing is written and the next run catches up.
"""
import argparse, base64, datetime as dt, json, os, subprocess, time

FILE = "lib/activity.json"
KEEP = 13


def gh(account, *command, **options):
    def run(args, **more):
        return subprocess.run(["gh", *args], check=True, capture_output=True, text=True, encoding="utf8", **more).stdout

    token = run(["auth", "token", "--hostname", "github.com", "--user", account]).strip()
    return run(command, env={**os.environ, "GH_TOKEN": token}, **options)


def merged(account, start, end):
    query = f"is:pr is:merged author:{account} merged:{start}..{end}"
    found = json.loads(gh(account, "api", "-X", "GET", "search/issues", "-f", "q=" + query))
    if found["incomplete_results"]:
        raise SystemExit("GitHub gave an incomplete count")
    time.sleep(2)  # GitHub allows 30 searches a minute
    return found["total_count"]


def main():
    ask = argparse.ArgumentParser()
    ask.add_argument("--accounts", required=True)
    ask.add_argument("--publish")
    args = ask.parse_args()

    local = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", FILE)
    sha = None
    if args.publish:
        owner = args.publish.split("/")[0]
        now = json.loads(gh(owner, "api", f"repos/{args.publish}/contents/{FILE}?ref=main"))
        old, sha = json.loads(base64.b64decode(now["content"])), now["sha"]
    else:
        old = json.load(open(local, encoding="utf8")) if os.path.exists(local) else {"weeks": []}
    weeks = {week["from"]: week for week in old["weeks"]}

    today = dt.datetime.now(dt.timezone.utc).date()
    monday = today - dt.timedelta(days=today.weekday())
    week = monday - dt.timedelta(weeks=KEEP)
    added = 0
    while week < monday:
        if str(week) not in weeks:
            count = sum(merged(account, week, week + dt.timedelta(days=6)) for account in args.accounts.split(","))
            weeks[str(week)] = {"from": str(week), "pullRequests": count}
            added += 1
        week += dt.timedelta(weeks=1)
    if not added:
        print("no new week")
        return

    text = json.dumps({"weeks": [weeks[key] for key in sorted(weeks)[-KEEP:]]}, indent=2) + "\n"
    if args.publish:
        body = {"message": "Count the pull requests of last week", "branch": "main", "sha": sha,
                "content": base64.b64encode(text.encode()).decode()}
        gh(owner, "api", "-X", "PUT", f"repos/{args.publish}/contents/{FILE}", "--input", "-", input=json.dumps(body))
    else:
        with open(local, "w", encoding="utf8", newline="\n") as out:
            out.write(text)
    print(text)


if __name__ == "__main__":
    main()
