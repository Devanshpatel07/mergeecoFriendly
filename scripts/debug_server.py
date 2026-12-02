import os
import subprocess
import time
import urllib.request

wr_path = '.next/server/webpack-runtime.js'
with open(wr_path, 'r', encoding='utf-8') as f:
    s = f.read()

target = 'installChunk(require("./" + __webpack_require__.u(chunkId)));'
replacement = '''const _fs = require("fs"), _pth = require("path");
                    const _u = __webpack_require__.u(chunkId);
                    let _tgt = _pth.join(__dirname, _u);
                    if (!_fs.existsSync(_tgt)) _tgt = _pth.join(__dirname, "chunks", _u);
                    if (!_fs.existsSync(_tgt)) _tgt = _pth.join(__dirname, "vendor-chunks", _u);
                    if (!_fs.existsSync(_tgt)) _tgt = "./" + _u;
                    installChunk(require(_tgt));'''

if target in s:
    s = s.replace(target, replacement)
    with open(wr_path, 'w', encoding='utf-8') as f:
        f.write(s)
    print('Patched webpack-runtime.js')

proc = subprocess.Popen(
    ['node', './node_modules/next/dist/bin/next', 'start', '-p', '3099', '-H', '127.0.0.1'],
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    text=True
)
time.sleep(3)

try:
    req = urllib.request.Request('http://127.0.0.1:3099/en')
    res = urllib.request.urlopen(req, timeout=5)
    print('Status:', res.status)
    body = res.read().decode('utf-8')
    print('Body length:', len(body))
    print('Title found:', 'Merge Eco-Friendly' in body)
except urllib.error.HTTPError as e:
    print('HTTPError:', e.code)
except Exception as e:
    print('Err:', e)

time.sleep(1)
proc.terminate()
out, err = proc.communicate(timeout=5)
print('--- STDERR ---')
print(err[:500] if err else 'none')
