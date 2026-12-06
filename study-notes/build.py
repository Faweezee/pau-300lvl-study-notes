"""Build the single-file study site.

Usage:  python build.py
Reads shell.html + content/*.js (sorted by filename) and writes ../exam-prep.html
Each content file is syntax-checked with node first.
"""
import glob, os, re, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
files = sorted(glob.glob(os.path.join(here, "content", "*.js")))
ok = True
parts = []
for f in files:
    r = subprocess.run(["node", "--check", f], capture_output=True, text=True)
    if r.returncode != 0:
        ok = False
        print("SYNTAX ERROR in", os.path.basename(f)); print(r.stderr[:1500])
        continue
    src = open(f, encoding="utf-8").read().replace("</script", "<\\/script")
    parts.append(f"<script>\n/* {os.path.basename(f)} */\n{src}\n</script>")
if not ok:
    sys.exit("Fix syntax errors above, then rebuild.")

shell = open(os.path.join(here, "shell.html"), encoding="utf-8").read()
out = shell.replace("<!--__CONTENT__-->", "\n".join(parts))
dest = os.path.join(here, "..", "exam-prep.html")
open(dest, "w", encoding="utf-8").write(out)
print(f"Built {os.path.abspath(dest)}  ({len(out)/1024:.0f} KB, {len(files)} content files)")
