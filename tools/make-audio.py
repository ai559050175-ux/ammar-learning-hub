#!/usr/bin/env python3
"""Regenerate every British-English clip the app can speak.
Usage: node tools/collect-speech.js > tools/speech-list.json && python3 tools/make-audio.py [Voice]
Writes audio/<hash>.m4a, rewrites AUD in js/engine.js and the audio entries in sw.js."""
import json, os, re, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'Daniel'
RATE = 140

def auh(t):
    x = 5381
    for c in t.strip():
        x = ((x * 33) ^ ord(c)) & 0xFFFFFFFF
    n, s = x, ''
    if n == 0: return '0'
    while n: s = '0123456789abcdefghijklmnopqrstuvwxyz'[n % 36] + s; n //= 36
    return s

texts = json.load(open(os.path.join(ROOT, 'tools', 'speech-list.json')))
adir = os.path.join(ROOT, 'audio'); os.makedirs(adir, exist_ok=True)
keep = {}
for t in texts: keep[auh(t)] = t
for f in os.listdir(adir):
    if f.endswith('.m4a') and f[:-4] not in keep: os.remove(os.path.join(adir, f))
with tempfile.TemporaryDirectory() as tmp:
    for k, t in sorted(keep.items()):
        out = os.path.join(adir, k + '.m4a')
        wav = os.path.join(tmp, k + '.wav')
        # words are spoken a little slower so the sound is clear
        rate = RATE - 15 if ' ' not in t else RATE
        subprocess.run(['say', '-v', VOICE, '-r', str(rate), '--data-format=LEI16@44100', '-o', wav, t], check=True)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '96000', wav, out], check=True)
ids = sorted(keep)
p = os.path.join(ROOT, 'js', 'engine.js'); s = open(p).read()
s = re.sub(r"const AUD=new Set\('[^']*'\.split\(' '\)\);", "const AUD=new Set('" + ' '.join(ids) + "'.split(' '));", s, count=1)
open(p, 'w').write(s)
p = os.path.join(ROOT, 'sw.js'); s = open(p).read()
s = re.sub(r', "audio/[^"]+\.m4a"', '', s)
s = s.replace('"apple-touch-icon.png"', '"apple-touch-icon.png"' + ''.join(', "audio/%s.m4a"' % i for i in ids), 1)
open(p, 'w').write(s)
print(len(ids), 'clips,', VOICE)
