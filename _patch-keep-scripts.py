import re, os

NUL = '\\u0000'  # JS escape text, not a real NUL

HELPERS = (
    '\n// keep <script> blocks verbatim (prod URLs -> live hydration/animation);\n'
    '// stash them out before URL rewriting so their contents/attrs are untouched.\n'
    'const stashScripts = (t, stash) => t.replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script\\s*>|<script\\b[^>]*\\/>/g, (m) => {\n'
    '  stash.push(m);\n'
    '  return "' + NUL + 'SCRIPT" + (stash.length - 1) + "' + NUL + '";\n'
    '});\n'
    'const restoreScripts = (t, stash) => t.replace(/' + NUL + 'SCRIPT(\\d+)' + NUL + '/g, (m, i) => stash[+i]);\n'
)

STRIP = [
    re.compile(r'[ \t]*head = head\.replace\(/<script\[\\s\\S\]\*\?<\\/script>/g, ""\);\r?\n'),
    re.compile(r'[ \t]*head = head\.replace\(/<script\[\^>\]\*\\/>/g, ""\);\r?\n'),
    re.compile(r'[ \t]*body = body\.replace\(/<script\(\?\!\[\^>\]\*application\\/ld\+json\)\[\^>\]\*>\[\\s\\S\]\*\?<\\/script>/g, ""\);\r?\n'),
    re.compile(r'[ \t]*body = body\.replace\(/<script\(\?\!\[\^>\]\*application\\/ld\+json\)\[\^>\]\*\\/>/g, ""\);\r?\n'),
]

# remove any previously-inserted (possibly broken) helper block
HELPER_RE = re.compile(r'\n// keep <script> blocks verbatim[\s\S]*?const restoreScripts[^\n]*\n')

patched, skipped, failed = [], [], []
for d in sorted(os.listdir('.')):
    f = os.path.join(d, '_lift.js')
    if not os.path.isfile(f):
        continue
    t = open(f, encoding='utf8').read()
    if 'rewrite(head)' not in t:
        skipped.append(d)
        continue
    if 'stashScripts' in t and 'restoreScripts' in t and '\\u0000SCRIPT' in t:
        skipped.append(d + ' (already)')
        continue
    orig = t
    t = HELPER_RE.sub('\n', t, count=1)
    t = t.replace('const rewrite = (t) => {', HELPERS + '\nconst rewrite = (t) => {', 1)
    for r in STRIP:
        t = r.sub('', t)
    t = t.replace('  head = rewrite(head);\n  body = rewrite(body);',
                  '  const stash=[];\n'
                  '  head = stashScripts(head, stash);\n'
                  '  body = stashScripts(body, stash);\n'
                  '  head = rewrite(head);\n'
                  '  body = rewrite(body);\n'
                  '  head = restoreScripts(head, stash);\n'
                  '  body = restoreScripts(body, stash);')
    if t == orig:
        failed.append(d)
        continue
    open(f, 'w', encoding='utf8').write(t)
    patched.append(d)

print('patched:', len(patched))
for x in patched: print(' ', x)
print('skipped:', len(skipped))
print('failed:', failed)
