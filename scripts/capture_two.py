import os, subprocess, time, tempfile, urllib.request, json

PORT = 3095
BASE_URL = f'http://127.0.0.1:{PORT}'
BROWSER = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
SCREENSHOT_DIR = os.path.abspath('public/screenshots')

proc = subprocess.Popen(['node', './node_modules/next/dist/bin/next', 'start', '-p', str(PORT), '-H', '127.0.0.1'])
time.sleep(3)

routes = [
    ('/en', ['Sustainable Choices, Greener Future', 'Rosette', 'Manufacturing Unit', 'Zero Plastic', 'text-gold']),
    ('/hi', ['मर्ज इको-फ्रेंडली', 'रोसेट', 'हमारी विनिर्माण इकाई']),
    ('/en/about', ['About Us', 'Manufacturing Unit &amp; Rosette Studio', 'Zero Plastic']),
    ('/en/factory', ['Our Manufacturing Unit &amp; Machinery']),
    ('/en/products', ['Product Catalog', 'Rosette Soaps', 'Rosette Candles']),
    ('/en/contact', ['+91 93037 44922']),
]

for path, snippets in routes:
    req = urllib.request.Request(f'{BASE_URL}{path}')
    res = urllib.request.urlopen(req, timeout=5)
    html = res.read().decode('utf-8')
    missing = [s for s in snippets if s not in html]
    print(f'[{res.status}] {path}: {"PASS" if not missing else "MISSING: " + str(missing)}')

items = [
    (f'{BASE_URL}/en', 'home', 768, 1024),
    (f'{BASE_URL}/en', 'home', 360, 800),
]

for url, name, w, h in items:
    tmp_dir = tempfile.mkdtemp()
    out_file = os.path.join(SCREENSHOT_DIR, f'{name}-{w}.png')
    cmd = [
        BROWSER,
        '--headless',
        '--no-sandbox',
        '--disable-gpu',
        '--disable-software-rasterizer',
        '--virtual-time-budget=2000',
        f'--user-data-dir={tmp_dir}',
        f'--window-size={w},{h}',
        f'--screenshot={out_file}',
        url
    ]
    try:
        subprocess.run(cmd, timeout=25, capture_output=True)
        if os.path.exists(out_file) and os.path.getsize(out_file) > 1000:
            print(f'Captured {name}-{w}.png ({os.path.getsize(out_file)} bytes)')
        else:
            print(f'Failed {name}-{w}.png')
    except Exception as e:
        print(f'Error {name}-{w}:', e)

proc.terminate()
try:
    proc.wait(timeout=5)
except:
    proc.kill()
