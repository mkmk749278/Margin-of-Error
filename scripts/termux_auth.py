#!/usr/bin/env python3
"""One-time YouTube sign-in for this channel, run on the owner's phone in Termux (PLAYBOOK §17.2 item 6).

Asks for the OAuth client id and secret (a "Desktop app" client), opens Google's sign-in in the phone's browser once per
channel, catches the answer on 127.0.0.1, checks which channel signed in, and prints the environment secrets to paste
into the Claude cloud environment. Nothing is saved to disk or sent anywhere but Google. Stdlib only.

    python moe_auth.py marginoferror   # prints YT_REFRESH_TOKEN_MARGINOFERROR (the channel's token, with Analytics)
    python moe_auth.py drive           # reads Downloads/client_secret_*.json, saves the 3 GitHub secrets via gh, copies the env lines

Drive mode: the same Desktop client, with the Google Drive API enabled in its Cloud project, signs in to the Google
account that owns the Margin-of-Error folder. Our rclone then runs on this client's own quota instead of rclone's
shared public client, which every rclone user shares and which throttled every upload (PLAYBOOK §1).
"""
import base64
import getpass
import glob
import hashlib
import http.server
import json
import os
import secrets
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

CHANNELS = {  # key -> (channel id, label); secret = YT_REFRESH_TOKEN_<KEY IN CAPS>
    "marginoferror": ("UCkkDvg90jWSMBRVLZrfNmHw", "Margin of Error (@marginoferrorfilmstv)"),
}
# youtube.force-ssl: uploads, comments, metadata. yt-analytics.readonly: impressions, CTR, retention (02 DEC 2026).
SCOPE = "https://www.googleapis.com/auth/youtube.force-ssl https://www.googleapis.com/auth/yt-analytics.readonly"
AUTH = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN = "https://oauth2.googleapis.com/token"


def post_form(url, form):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(form).encode())
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"\nGoogle said no: {e.read().decode(errors='replace')[:300]}")


def get_json(url, token):
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def catch_code(state):
    """Serve one request on a free local port; return (redirect_uri, server) and the code via server.result."""
    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            ok = q.get("state") == state and "code" in q
            self.server.result = q.get("code") if ok else None
            self.server.error = None if ok else (q.get("error") or "wrong or missing answer")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            msg = "Done. Go back to Termux." if ok else f"Something went wrong: {self.server.error}. Go back to Termux."
            self.wfile.write(f"<h2 style='font-family:sans-serif'>{msg}</h2>".encode())

        def log_message(self, *a):
            pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), Handler)
    srv.result = srv.error = None
    return f"http://127.0.0.1:{srv.server_port}", srv


def sign_in(client_id, client_secret, label):
    state = secrets.token_urlsafe(16)
    verifier = secrets.token_urlsafe(64)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    redirect, srv = catch_code(state)
    url = AUTH + "?" + urllib.parse.urlencode({
        "client_id": client_id, "redirect_uri": redirect, "response_type": "code", "scope": SCOPE,
        "access_type": "offline", "prompt": "consent select_account", "state": state,
        "code_challenge": challenge, "code_challenge_method": "S256"})
    print(f"\n=== {label} ===")
    print("Opening the browser. Pick your Google account, then THE CHANNEL for this round.")
    print("On 'Google hasn't verified this app': Advanced -> Go to <the app> (unsafe) -> Continue; tick every box.")
    input("Press Enter to open Chrome...")
    try:
        subprocess.run(["termux-open-url", url], check=False)
    except FileNotFoundError:
        pass
    print(f"\nIf the browser didn't open, copy this link into Chrome:\n{url}\n")
    while srv.result is None and srv.error is None:
        srv.handle_request()
    if srv.error:
        sys.exit(f"Sign-in stopped: {srv.error}")
    tok = post_form(TOKEN, {"client_id": client_id, "client_secret": client_secret, "code": srv.result,
                            "code_verifier": verifier, "grant_type": "authorization_code",
                            "redirect_uri": redirect})
    if "refresh_token" not in tok:
        sys.exit("Google gave no long-term token. Remove the app at myaccount.google.com -> Security -> "
                 "Third-party connections, then run this again.")
    items = get_json("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true",
                     tok["access_token"]).get("items", [])
    if not items:
        return (None, None, None), tok["refresh_token"]
    sn = items[0]["snippet"]
    return (items[0]["id"], sn["title"].replace("\n", " "), sn.get("customUrl")), tok["refresh_token"]


DRIVE_SCOPE = "https://www.googleapis.com/auth/drive"
MOE_FOLDER = "1-_G3XZkhZNlziKrdMrc3baMqOFcxjcfn"  # Margin-of-Error at the top of My Drive


def drive_sign_in(client_id, client_secret):
    """One sign-in with the Drive scope; returns the refresh token after checking it can open the channel folder."""
    state = secrets.token_urlsafe(16)
    verifier = secrets.token_urlsafe(64)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    redirect, srv = catch_code(state)
    url = AUTH + "?" + urllib.parse.urlencode({
        "client_id": client_id, "redirect_uri": redirect, "response_type": "code", "scope": DRIVE_SCOPE,
        "access_type": "offline", "prompt": "consent select_account", "state": state,
        "code_challenge": challenge, "code_challenge_method": "S256"})
    print("\nOpening the browser. Pick the Google account that owns the Margin-of-Error Drive folder.")
    print("On 'Google hasn't verified this app': Advanced -> Go to <the app> (unsafe) -> Continue; tick the box.")
    input("Press Enter to open Chrome...")
    try:
        subprocess.run(["termux-open-url", url], check=False)
    except FileNotFoundError:
        pass
    print(f"\nIf the browser didn't open, copy this link into Chrome:\n{url}\n")
    while srv.result is None and srv.error is None:
        srv.handle_request()
    if srv.error:
        sys.exit(f"Sign-in stopped: {srv.error}")
    tok = post_form(TOKEN, {"client_id": client_id, "client_secret": client_secret, "code": srv.result,
                            "code_verifier": verifier, "grant_type": "authorization_code",
                            "redirect_uri": redirect})
    if "refresh_token" not in tok:
        sys.exit("Google gave no long-term token. Remove the app at myaccount.google.com -> Security -> "
                 "Third-party connections, then run this again.")
    try:
        f = get_json(f"https://www.googleapis.com/drive/v3/files/{MOE_FOLDER}?fields=name", tok["access_token"])
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:300]
        if "accessNotConfigured" in body or "has not been used" in body or "disabled" in body:
            sys.exit("The Google Drive API is off in this Cloud project. Turn it on (APIs & Services -> Library -> "
                     "Google Drive API -> Enable), wait a minute, run this again.")
        sys.exit(f"Signed in, but this account can't open the Margin-of-Error folder: {body}")
    print(f"OK: this account opens the Drive folder '{f.get('name')}'.")
    return tok["refresh_token"]


DOWNLOADS = ["/storage/emulated/0/Download", os.path.expanduser("~/storage/downloads")]


def get_client(path=None):
    """(client id, secret, file used): from the client_secret_*.json Google Cloud downloads, else typed in."""
    if not path:
        found = sorted({f for d in DOWNLOADS for f in glob.glob(os.path.join(d, "client_secret_*.json"))},
                       key=os.path.getmtime, reverse=True)
        if not found and not os.path.isdir(DOWNLOADS[0]):
            print("Can't see Downloads; run  termux-setup-storage  once to allow it, or type the client in.")
        path = found[0] if found else None
    if path:
        try:
            data = json.load(open(path))
        except (OSError, ValueError) as e:
            sys.exit(f"Couldn't read {path}: {e}")
        if "installed" not in data:
            sys.exit("That client file is not a 'Desktop app' client (it needs one for this phone sign-in). "
                     "In Google Cloud: Credentials -> Create credentials -> OAuth client ID -> Desktop app.")
        c = data["installed"]
        print(f"Using the client file {os.path.basename(path)}")
        return c.get("client_id", ""), c.get("client_secret", ""), path
    return input("Client ID: ").strip(), getpass.getpass("Client secret: ").strip(), None


def offer_delete(path):
    """The client file holds the secret in Downloads: offer to remove it once its values are saved."""
    if path and input(f"Delete {os.path.basename(path)} from Downloads now (its values are saved)? [Y/n] ").strip().lower() in ("", "y", "yes"):
        try:
            os.remove(path)
            print("Deleted.")
        except OSError as e:
            print(f"Couldn't delete it ({e}); remove it by hand.")


REPO = "mkmk749278/Margin-of-Error"


def github_secrets(values):
    """Save each value as a repo Actions secret with the phone's signed-in gh CLI; True when all saved."""
    try:
        if subprocess.run(["gh", "auth", "status"], capture_output=True).returncode != 0:
            print("gh is installed but not signed in (gh auth login); skipping the GitHub secrets.")
            return False
    except FileNotFoundError:
        print("gh is not installed here (pkg install gh); skipping the GitHub secrets.")
        return False
    ok = True
    for name, value in values.items():
        r = subprocess.run(["gh", "secret", "set", name, "--repo", REPO], input=value, capture_output=True, text=True)
        print(f"  GitHub secret {name}: " + ("saved" if r.returncode == 0 else f"FAILED ({(r.stderr or '').strip()[:160]})"))
        ok = ok and r.returncode == 0
    return ok


def clipboard(text):
    try:
        return subprocess.run(["termux-clipboard-set"], input=text, text=True, timeout=20).returncode == 0
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return False


def drive_main(client_file=None):
    print("Google Drive sign-in for Margin of Error, on the channel's own Google Cloud client.")
    print("Paste the same 'Desktop app' client as YouTube (YT_CLIENT_ID / YT_CLIENT_SECRET). The secret is hidden.\n")
    client_id, client_secret, client_file = get_client(client_file)
    if not client_id.endswith(".apps.googleusercontent.com") or not client_secret:
        sys.exit("That doesn't look like a Client ID and secret. Check them and run again.")
    refresh = drive_sign_in(client_id, client_secret)
    token = json.dumps({"access_token": "", "token_type": "Bearer", "refresh_token": refresh,
                        "expiry": "2000-01-01T00:00:00Z"}, separators=(",", ":"))
    values = {"GDRIVE_CLIENT_ID": client_id, "GDRIVE_CLIENT_SECRET": client_secret, "GDRIVE_RCLONE_TOKEN": token}
    # 1. GitHub Actions secrets, straight from this phone with the gh CLI (values go in on stdin, never on a command line)
    saved = github_secrets(values)
    # 2. the Claude environment: the same three lines on the clipboard, ready to paste
    block = "\n".join(f"{k}={v}" for k, v in values.items())
    copied = clipboard(block)
    print("\n" + "=" * 60)
    print("GitHub secrets: " + ("all three saved." if saved else "NOT saved; add them by hand (lines below)."))
    if copied:
        print("Claude environment: the three lines are on your clipboard. In the Claude app open")
        print("  session title bar -> environment -> Edit -> environment variables,")
        print("  delete the old GDRIVE_RCLONE_TOKEN line, paste, Save.")
    else:
        print("Clipboard not available (pkg install termux-api, plus the Termux:API app). Copy these three")
        print("lines into the Claude environment instead (delete the old GDRIVE_RCLONE_TOKEN line first):")
        print("-" * 60)
        print(block)
        print("-" * 60)
        print("Then clear this screen with:  clear")
    print("=" * 60)
    # this phone's own rclone remote "moe" (termux_fetch_to_drive.sh, the studio worker) moves to the same client
    try:
        remotes = subprocess.run(["rclone", "listremotes"], capture_output=True, text=True).stdout.split()
    except FileNotFoundError:
        remotes = []
    if "moe:" in remotes and input("\nAlso move this phone's rclone remote 'moe' to the new client? [Y/n] ").strip().lower() in ("", "y", "yes"):
        r = subprocess.run(["rclone", "config", "update", "moe", "client_id", client_id, "client_secret", client_secret,
                            "token", token, "--non-interactive"], capture_output=True, text=True)
        ok = r.returncode == 0 and subprocess.run(["rclone", "lsf", "--max-depth", "1", "--dirs-only", "moe:"],
                                                  capture_output=True, text=True).returncode == 0
        print("OK: the phone's remote 'moe' now uses the channel's own client." if ok else
              f"Couldn't update 'moe' ({(r.stderr or '').strip()[:200]}); the cloud secrets above still work.")
    offer_delete(client_file)


def secret_name(key):
    return "YT_REFRESH_TOKEN_" + "".join(ch for ch in key.upper() if ch.isalnum() or ch == "_")


def wanted_channels(argv):
    """[(key, channel id or None, label)] in the order asked; None means 'any channel not yet signed in'."""
    keys = [a.strip().lower() for a in argv if a.strip()] or list(CHANNELS)
    if len(set(keys)) != len(keys):
        sys.exit("Each channel key once, please.")
    return [(k, *CHANNELS[k]) if k in CHANNELS else (k, None, f"the channel for '{k}'") for k in keys]


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    client_file = None
    if argv and argv[-1].endswith(".json"):
        client_file, argv = argv[-1], argv[:-1]
    if argv == ["drive"]:
        return drive_main(client_file)
    want = wanted_channels(argv)
    print("YouTube access sign-in: Margin of Error, with Analytics.")
    print("Channels this run: " + ", ".join(label for _, _, label in want))
    print("Paste from your Google Cloud 'Desktop app' client. The secret is hidden while you type.\n")
    client_id, client_secret, client_file = get_client(client_file)
    if not client_id.endswith(".apps.googleusercontent.com") or not client_secret:
        sys.exit("That doesn't look like a Client ID and secret. Check them and run again.")
    known = {cid: key for key, cid, _ in want if cid}
    got, info = {}, {}  # key -> refresh token; key -> (channel id, title, handle)
    for key, wanted, label in want:
        while key not in got:
            (cid, title, handle), refresh = sign_in(client_id, client_secret, label)
            taken = {i[0] for i in info.values()}
            if cid and cid in taken:
                print(f"That was {title}, already signed in this run. Pick {label}.")
            elif cid and (cid == wanted or (wanted is None and cid not in {c for c, _ in CHANNELS.values()})):
                got[key], info[key] = refresh, (cid, title, handle)
                print(f"OK: signed in as {title}")
                continue
            elif cid in known and known[cid] not in got:
                other = known[cid]
                got[other], info[other] = refresh, (cid, title, handle)
                print(f"OK: signed in as {title} (a channel later in the list; saved it, now {label})")
            else:
                print(f"That was {title or 'no channel'}, not {label}. Let's try again; pick {label}.")
            input("Press Enter to reopen the browser...")
    print("\n" + "=" * 60)
    print("Copy everything between the lines into the Claude environment")
    print("(session title bar -> environment -> Edit -> secrets / environment variables).")
    print("Then clear this screen with:  clear")
    print("=" * 60)
    if not argv:
        print(f"YT_CLIENT_ID={client_id}")
        print(f"YT_CLIENT_SECRET={client_secret}")
    for key, _, _ in want:
        print(f"{secret_name(key)}={got[key]}")
    print("=" * 60)
    for key, (cid, title, handle) in info.items():
        if key not in CHANNELS:
            print(f"Also tell Claude (not a secret): {key} = {title}, {handle or 'no handle'}, channel id {cid}")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit("\nStopped.")
