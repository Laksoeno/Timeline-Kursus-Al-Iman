#!/usr/bin/env python3
"""Builds apps-script/Code.gs: the server code plus the whole app (index.html,
logo and icon inlined), so one pasted file both stores data and serves the page."""
import base64, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text()
logo = base64.b64encode((root / 'logo.png').read_bytes()).decode()
icon = base64.b64encode((root / 'icon.png').read_bytes()).decode()
for a, b in [('src="logo.png"', f'src="data:image/png;base64,{logo}"'),
             ('<link rel="icon" href="icon.png">', f'<link rel="icon" href="data:image/png;base64,{icon}">'),
             ('<script src="config.js"></script>', '<script>window.SHEETS_URL=__SHEETS_URL__;</script>')]:
    assert html.count(a) == 1, a
    html = html.replace(a, b)
import re
html, n = re.subn(r'<!--pwa-->.*?<!--/pwa-->', '', html, flags=re.S)
assert n == 1
server = (root / 'apps-script' / 'server.gs').read_text()
(root / 'apps-script' / 'Code.gs').write_text(
    server + '\n// ---- Halaman aplikasi (dibuat otomatis oleh tools/build-apps-script.py; jangan diubah) ----\n'
    'const APP_HTML = ' + json.dumps(html) + ';\n')
print('Code.gs', (root / 'apps-script' / 'Code.gs').stat().st_size, 'bytes')
