#!/usr/bin/env python3
"""Mockup S, "Parslow Works": the portfolio as a workshop pegboard wall.

    python3 -I themed/render_s.py

Writes mockup-s/index.html in full from themed/live.json: nav, hero, bench directory, statement,
the sign-out sheet (three kits), five benches with all tool cards, shop rules, the hands, other workshops, footer.
Hook numbers: bench * 100 + position among that bench's cases. No room pages: cards link to ../<room>/index.html#<id>.
"""
import importlib.util
import json
import re
import struct
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / 'mockup-s'

_spec = importlib.util.spec_from_file_location('render_p', HERE / 'render_p.py')
P = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(P)
qa, plain = P.qa, P.plain
CASE = P.CASE

LIVE = json.loads((HERE / 'live.json').read_text(encoding='utf-8'))
ROOMS = LIVE['rooms']
HOME = LIVE['home']

BENCHES = [  # slug, caption, alt
    ('legal', 'Bench 1, case files in the vise.',
     'A stack of buff legal case files tied with red tape, held in a cast-iron vise on an oak workbench beside a brass lamp'),
    ('business', 'Bench 2, the shop&rsquo;s own till and order book.',
     'An old brass cash register at the end of an oak workbench, with an open order book, a receipt spike and a tape measure'),
    ('creative', 'Bench 3, the shop cat asleep in the shavings.',
     'A ginger tabby cat asleep in a heap of pale pine shavings on an oak workbench, a hand plane resting beside it'),
    ('design', 'Bench 4, a ring on the mandrel.',
     'A steel ring mandrel holding a small gold ring on a jeweller&rsquo;s corner of an oak workbench, fine files laid in a row'),
    ('research', 'Bench 5, the instrument bench.',
     'An oak instrument bench with a brass microscope, a globe, a row of glass jars and a notebook open under a magnifying lamp'),
]
NUM = {'legal': 1, 'business': 2, 'creative': 3, 'design': 4, 'research': 5}


# ------------------------------------------------------------------ helpers
def clean(s):
    """Strip em dashes and spaced en dashes from an HTML string."""
    s = re.sub(r'\s*(&mdash;|&#8212;|&#x2014;|—)\s*', ', ', s)
    s = re.sub(r'\s+(&ndash;|&#8211;|–)\s+', ', ', s)
    return s


def txt(s):
    return qa(clean(s))


def size(rel):
    p = ROOT / rel
    d = p.read_bytes()
    try:
        if d[:2] == b'\xff\xd8':
            i = 2
            while i < len(d):
                if d[i] != 0xFF:
                    i += 1
                    continue
                m = d[i + 1]
                if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7:
                    i += 2
                    continue
                n = struct.unpack('>H', d[i + 2:i + 4])[0]
                if m in (0xC0, 0xC1, 0xC2):
                    h, w = struct.unpack('>HH', d[i + 5:i + 9])
                    return w, h
                i += 2 + n
        if d[:8] == b'\x89PNG\r\n\x1a\n':
            return struct.unpack('>II', d[16:24])
        if d[:4] == b'RIFF' and d[8:12] == b'WEBP':
            if d[12:16] == b'VP8X':
                return 1 + int.from_bytes(d[24:27], 'little'), 1 + int.from_bytes(d[27:30], 'little')
            if d[12:16] == b'VP8 ':
                w, h = struct.unpack('<HH', d[26:30])
                return w & 0x3FFF, h & 0x3FFF
    except Exception:
        pass
    return 640, 400


# ------------------------------------------------------------------ tools
NO_PIC = []
BENCH_DATA = []  # per bench: dict(slug, room, entries=[('shelf', h, p) | ('case', c)])
CARDS = {}       # id -> card dict
for room in ROOMS:
    slug = room['slug']
    n = 0
    entries = []
    for it in room['items']:
        if it['kind'] == 'group':
            h = re.search(r'class="gdiv__t">(.*?)</h2>', it['html'], re.S).group(1)
            pm = re.search(r'class="gdiv__p">(.*?)</p>', it['html'], re.S)
            entries.append(('shelf', h, pm.group(1) if pm else ''))
        elif it['kind'] == 'case':
            n += 1
            c = CASE[it['id']]
            num = NUM[slug] * 100 + n
            c = dict(c)
            c['num'] = num
            c['slug'] = slug
            CARDS[c['id']] = c
            entries.append(('case', c))
    BENCH_DATA.append(dict(slug=slug, room=room, entries=entries, first=NUM[slug] * 100 + 1, last=NUM[slug] * 100 + n, count=n))

TIER = {'flagship': ('Power tool', 'flagship system'), 'weekend': ('Weekend build', ''), 'study': ('Study', '')}


def card(c, eager=False, small=False, dom_id=True):
    pic = P.small_img(c)
    if not pic:
        if c['id'] not in NO_PIC:
            NO_PIC.append(c['id'])
        img = '<span class="tool__empty">Read the write-up</span>'
    else:
        w, h = size(pic)
        img = '<img class="tool__img" src="../%s" alt="Screenshot of %s" width="%d" height="%d" %s decoding="async">' % (
            qa(pic), txt(plain(c['title'])), w, h, 'loading="eager"' if eager else 'loading="lazy"')
    t = TIER.get(c.get('tier'))
    tag = ''
    if t:
        tag = '<span class="tier">%s%s</span>' % (t[0], ('<span class="sr"> %s</span>' % t[1]) if t[1] else '')
    title = clean(c['title'])
    return ('<a class="tool%s" %shref="../%s/index.html#%s" aria-label="Hook %d, %s" data-r>'
            '<span class="tool__pic"><span class="tool__frame">%s</span><span class="hook">%d</span></span>'
            '<span class="tool__txt"><span class="tool__t">%s</span><span class="tool__s">%s</span>%s</span></a>') % (
        ' tool--sm' if small else '', ('id="%s" ' % c['id']) if dom_id else '', c['slug'], c['id'], c['num'],
        txt(plain(c['title'])), img, c['num'], title, clean(c['sub']), tag)


# ------------------------------------------------------------------ sections
def nav():
    return '''<header class="nav" id="nav">
  <div class="nav__in">
    <a class="wordmark" href="#top">Parslow Works</a>
    <span class="nav__who">Myles Parslow, workshop</span>
    <nav class="nav__links" aria-label="Sections">
      <a href="#wall">The wall</a><a href="#signout">Sign-out sheet</a><a href="#rules">Shop rules</a><a href="#hands">The hands</a><a href="#contact">Shop door</a>
    </nav>
    <span class="nav__fact"><span class="outline-dot" aria-hidden="true"></span>100 tools, 5 benches</span>
    <span class="nav__style"></span>
    <a class="nav__wall" href="#wall">The wall</a>
  </div>
</header>'''


def hero():
    return '''<section class="hero" id="top" aria-label="Workshop wall">
  <div class="hero__photo"><img src="assets/hero.jpg" width="2752" height="1536" fetchpriority="high" alt="A workshop pegboard with hand tools hanging inside painted orange outlines, one outline empty"></div>
  <div class="hero__copy">
    <div class="wrap grid">
      <div class="span-5 hero__in">
        <h1 class="display">Everything back on its hook</h1>
        <p class="hero__p">Myles Parslow builds software, sites, books and games with AI. Every tool on this wall is one working build, and the tag on its hook says what I made and which AI did which part.</p>
        <p class="hero__act"><a class="btn" href="#signout">Check the sign-out sheet</a><a class="link" href="#wall">See the whole wall</a></p>
      </div>
    </div>
  </div>
</section>
<div class="facts" aria-label="At a glance">
  <ul class="wrap facts__in">
    <li>Workshop: Myles Parslow</li>
    <li>100 tools on 5 benches</li>
    <li>16 power tools, the flagship systems</li>
    <li>Hands: Claude, ChatGPT, Codex, Suno and local models</li>
    <li>Shop door: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
  </ul>
</div>'''


def wall():
    cols = []
    for b in BENCH_DATA:
        cols.append('''<li data-r><a class="wall__b" href="#bench-%s"><span class="wall__k"><span class="outline-dot" aria-hidden="true"></span>Bench %d</span><span class="wall__n display">%d</span><span class="wall__l">tools, %s</span><span class="wall__r">Hooks %d to %d</span></a></li>''' % (
            b['slug'], NUM[b['slug']], b['count'], plain(b['room']['short']), b['first'], b['last']))
    return '''<section class="wall" id="wall" aria-labelledby="h-wall">
  <div class="wrap">
    <h2 id="h-wall" class="title" data-r>The wall, bench by bench.</h2>
    <ol class="wall__list">%s</ol>
  </div>
</section>''' % ''.join(cols)


def statement():
    return '''<section class="statement" aria-label="What the wall holds">
  <div class="wrap grid"><p class="title span-2-10" data-r>Every tool on the wall is real, working work: law firm systems, small-business tools, novels, games, design tools and research, built with Claude, ChatGPT, Codex, Suno and models on my own hardware.</p></div>
</section>'''


def signout():
    tgt = {'legal': 'legal', 'business': 'business', 'builders': 'research'}
    bd = {b['slug']: b for b in BENCH_DATA}
    rows = []
    for i, r in enumerate(HOME['routes']):
        b = bd[tgt[r['key']]]
        cards = ''.join(card(CARDS[s[0]], eager=(i == 0), small=True, dom_id=False) for s in r['stops'])
        rows.append('''<article class="kit" data-r>
        <p class="label">Kit %d</p><h3 class="kit__who">%s</h3><p class="kit__p">%s</p>
        <div class="kit__tools">%s</div>
        <p class="kit__all"><a class="link" href="#bench-%s">All %d tools on Bench %d</a></p>
      </article>''' % (i + 1, clean(r['who']), clean(r['pitch']), cards, b['slug'], b['count'], NUM[b['slug']]))
    return '''<section class="signout" id="signout" aria-labelledby="h-signout">
  <div class="wrap grid">
    <figure class="span-4 signout__fig" data-r><img src="assets/clipboard.jpg" width="1856" height="2304" loading="lazy" alt="A clipboard with a blank sign-out sheet hanging on a nail beside a workshop door"><figcaption>The sign-out sheet, on its nail by the door.</figcaption></figure>
    <div class="span-8 signout__body">
      <h2 id="h-signout" class="title" data-r>Not sure which tool you need? Three kits, already laid out.</h2>
      %s
    </div>
  </div>
</section>''' % '\n'.join(rows)


def benches():
    out = ['<div class="benches" id="benches">']
    for i, b in enumerate(BENCH_DATA):
        slug = b['slug']
        cap, alt = BENCHES[i][1], BENCHES[i][2]
        body = []
        for e in b['entries']:
            if e[0] == 'shelf':
                body.append('<div class="shelf" data-r><h3 class="shelf__t">%s</h3>%s</div>' % (clean(e[1]), ('<p class="shelf__p">%s</p>' % clean(e[2])) if e[2] else ''))
            else:
                body.append(card(e[1]))
        out.append('''<section class="bench" id="bench-%s" aria-labelledby="h-%s">
  <div class="bench__head">
    <div class="wrap grid" data-r>
      <div class="span-6 bench__text">
        <p class="label">Bench %d</p>
        <h2 id="h-%s" class="bench__t display">%s</h2>
        <p class="label bench__range">Hooks %d to %d</p>
        <p class="bench__lede">%s</p>
      </div>
      <figure class="span-5 bench__fig"><img src="assets/bench-%d.jpg" width="2528" height="1696" loading="lazy" alt="%s"><figcaption>%s</figcaption></figure>
    </div>
  </div>
  <div class="wrap">
    <div class="tools">
%s
    </div>
  </div>
</section>''' % (slug, slug, NUM[slug], slug, clean(b['room']['short']), b['first'], b['last'], clean(b['room']['lede']), NUM[slug], alt, cap, '\n'.join(body)))
    out.append('</div>')
    return '\n'.join(out)


def rules():
    m = re.findall(r'<li class="rule"><span class="rule__n">(.*?)</span><h3[^>]*>(.*?)</h3><p[^>]*>(.*?)</p></li>', HOME['rules_html'], re.S)
    assert len(m) == 3
    li = ''.join('<li class="rule span-4" data-r><span class="rule__n">%s</span><h3>%s</h3><p>%s</p></li>' % (clean(n), clean(h), clean(p)) for n, h, p in m)
    return '''<section class="rules" id="rules" aria-labelledby="h-rules">
  <div class="wrap">
    <h2 id="h-rules" class="title" data-r>Shop rules, painted on the wall by the door.</h2>
    <ol class="rules__list grid">%s</ol>
  </div>
</section>''' % li


def hands():
    rows = []
    for art in re.findall(r'<article class="trow">(.*?)</article>', HOME['tools_html'], re.S):
        name = re.search(r'<h3>(.*?)</h3>', art, re.S).group(1)
        cols = re.findall(r'<div class="tcol"><span class="lab">.*?</span><p>(.*?)</p></div>', art, re.S)
        a = cols[0] if len(cols) > 0 else ''
        b = cols[1] if len(cols) > 1 else ''
        rows.append('<tr><th scope="row" data-l="Project">%s</th><td data-l="Built with">%s</td><td data-l="Runs on">%s</td></tr>' % (clean(name), clean(a), clean(b)))
    return '''<section class="hands" id="hands" aria-labelledby="h-hands">
  <div class="wrap">
    <h2 id="h-hands" class="title" data-r>The hands: which AI worked on which tool.</h2>
    <p class="hands__lede" data-r>This portfolio is about using AI well in general, not one product. Here is which tool did which part of each project. Most projects use more than one.</p>
    <details class="log" data-r>
      <summary>Open the workshop log, project by project</summary>
      <table><thead><tr><th scope="col">Project</th><th scope="col">Built with</th><th scope="col">Runs on</th></tr></thead><tbody>
%s
      </tbody></table>
    </details>
  </div>
</section>''' % '\n'.join(rows), len(rows)


def archive():
    return '''<section class="archive" id="archive" aria-label="Other workshops">
  <div class="wrap grid">
    <p class="title span-7" data-r>This workshop is one of many styles of the same site. The Transit Map is the main entrance.</p>
    <p class="archive__links span-5" data-r><a class="link" href="/styles/">See the other styles</a><a class="link" href="/">Back to the Transit Map</a></p>
  </div>
</section>'''


def footer():
    return '''<footer class="foot" id="contact">
  <div class="wrap">
    <p class="foot__mark display" aria-hidden="true"><span>Parslow Works</span><span class="foot__count">100</span></p>
    <p class="sr">Parslow Works, 100 tools</p>
    <ul class="foot__row">
      <li>Shop door: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
      <li><a href="https://github.com/mylesparslow-collab">GitHub</a></li>
      <li><a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a></li>
      <li><a href="#top">Back to top</a></li>
      <li>Myles Parslow &middot; Made with AI</li>
    </ul>
    <p class="foot__note">Put it back where you found it.</p>
  </div>
</footer>'''


def build():
    hands_html, n_hands = hands()
    head = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Parslow Works &middot; Myles Parslow's 100 builds with AI</title>
<meta name="description" content="Myles Parslow's portfolio as a workshop wall: five benches, 100 tools, one working build with AI on every hook.">
<meta name="theme-color" content="#E6DAC4">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/site.css">
<script src="js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#wall">Skip to the wall</a>
'''
    main = '\n'.join([hero(), wall(), statement(), signout(), benches(), rules(), hands_html, archive()])
    return head + nav() + '\n<main>\n' + main + '\n</main>\n' + footer() + '\n</body>\n</html>\n', n_hands


def main():
    page, n_hands = build()
    (OUT / 'index.html').write_text(page, encoding='utf-8')
    total = sum(b['count'] for b in BENCH_DATA)
    print('rendered %d tools on %d benches, %d log rows' % (total, len(BENCH_DATA), n_hands))
    print('tools without a picture:', ', '.join(NO_PIC) if NO_PIC else 'none')
    sys.path.insert(0, str(HERE))
    import add_switcher
    print('style switcher added to', add_switcher.run('s'), 'pages')


if __name__ == '__main__':
    main()
