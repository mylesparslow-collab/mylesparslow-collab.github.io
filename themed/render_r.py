#!/usr/bin/env python3
"""Mockup R, "Hotel Parslow": the portfolio as a grand hotel's front desk.

    python3 -I themed/render_r.py

Writes mockup-r/index.html in full from themed/live.json: nav, hero, lobby directory, statement,
the desk (three tours), five floors with all room cards, house rules, the staff ledger, other wings, footer.
Room numbers: floor * 100 + position among that floor's cases. No room pages: cards link to ../<room>/index.html#<id>.
"""
import html as _html
import importlib.util
import json
import re
import struct
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / 'mockup-r'

_spec = importlib.util.spec_from_file_location('render_p', HERE / 'render_p.py')
P = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(P)
qa, plain = P.qa, P.plain
CASE = P.CASE

LIVE = json.loads((HERE / 'live.json').read_text(encoding='utf-8'))
ROOMS = LIVE['rooms']
HOME = LIVE['home']

FLOORS = [  # slug, caption, alt
    ('legal', 'Floor 1, a writing desk in the legal wing.',
     'A walnut writing desk with a lit brass lamp, tied legal folders and a fountain pen on a blank pad'),
    ('business', 'Floor 2, the end of the reception counter.',
     'The end of a walnut reception counter with an open ledger, a brass lamp, a cash box and a ring of keys'),
    ('creative', 'Floor 3, a guest asleep on the bed. Do not disturb.',
     'A ginger tabby cat asleep on a cream blanket at the foot of a hotel bed beside a piano and novels'),
    ('design', 'Floor 4, the drafting table by the window.',
     'A wooden drafting table by a tall window with blank paper, a brass rule, pencils and a small ring model'),
    ('research', 'Floor 5, the reading corner of the library.',
     'The reading corner of a hotel library with a walnut bookcase, a brass globe, an armchair and an open atlas'),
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


# ------------------------------------------------------------------ rooms
NO_PIC = []
FLOOR_DATA = []  # per floor: dict(slug, room, entries=[('wing', h, p) | ('case', c, number)])
CARDS = {}       # id -> card dict
for room in ROOMS:
    slug = room['slug']
    n = 0
    entries = []
    for it in room['items']:
        if it['kind'] == 'group':
            h = re.search(r'class="gdiv__t">(.*?)</h2>', it['html'], re.S).group(1)
            pm = re.search(r'class="gdiv__p">(.*?)</p>', it['html'], re.S)
            entries.append(('wing', h, pm.group(1) if pm else ''))
        elif it['kind'] == 'case':
            n += 1
            c = CASE[it['id']]
            num = NUM[slug] * 100 + n
            c = dict(c)
            c['num'] = num
            c['slug'] = slug
            CARDS[c['id']] = c
            entries.append(('case', c))
    FLOOR_DATA.append(dict(slug=slug, room=room, entries=entries, first=NUM[slug] * 100 + 1, last=NUM[slug] * 100 + n, count=n))

TIER = {'flagship': ('Suite', 'flagship system'), 'weekend': ('Weekend build', ''), 'study': ('Study', '')}


def card(c, eager=False, small=False, dom_id=True):
    pic = P.small_img(c)
    if not pic:
        NO_PIC.append(c['id'])
        img = '<span class="card__door"><span class="card__door-l">Read the write-up</span></span>'
    else:
        w, h = size(pic)
        img = '<img class="card__img" src="../%s" alt="Screenshot of %s" width="%d" height="%d" %s decoding="async">' % (
            qa(pic), txt(plain(c['title'])), w, h, 'fetchpriority="high"' if eager == 'hi' else ('loading="eager"' if eager else 'loading="lazy"'))
    t = TIER.get(c.get('tier'))
    tag = ''
    if t:
        tag = '<span class="tag">%s%s</span>' % (t[0], ('<span class="sr"> %s</span>' % t[1]) if t[1] else '')
    title = clean(c['title'])
    return ('<a class="card%s" %shref="../%s/index.html#%s" aria-label="Room %d, %s" data-r>'
            '<span class="card__pic">%s<span class="fob">%d</span></span>'
            '<span class="card__txt"><span class="card__t">%s</span><span class="card__s">%s</span>%s</span></a>') % (
        ' card--sm' if small else '', ('id="%s" ' % c['id']) if dom_id else '', c['slug'], c['id'], c['num'],
        txt(plain(c['title'])), img, c['num'], title, clean(c['sub']), tag)


# ------------------------------------------------------------------ sections
def nav():
    return '''<header class="nav" id="nav">
  <div class="nav__in">
    <a class="wordmark" href="#top">Hotel Parslow</a>
    <span class="nav__who">Myles Parslow, proprietor</span>
    <nav class="nav__links" aria-label="Sections">
      <a href="#floors">Floors</a><a href="#desk">Ask the desk</a><a href="#rules">House rules</a><a href="#staff">The staff</a><a href="#contact">Say hello</a>
    </nav>
    <span class="nav__fact"><span class="fob fob--dot" aria-hidden="true"></span>100 rooms, 5 floors</span>
    <span class="nav__style"></span>
    <a class="nav__floors" href="#floors">Floors</a>
  </div>
</header>'''


def hero():
    return '''<section class="hero" id="top" aria-label="Front desk">
  <div class="hero__photo"><img src="assets/hero.jpg" width="2752" height="1536" fetchpriority="high" alt="The key board behind an old hotel front desk, walnut pigeonholes with brass keys on their hooks"></div>
  <div class="hero__copy">
    <div class="wrap grid">
      <div class="span-5 hero__in">
        <h1 class="display">Five floors, a hundred rooms</h1>
        <p class="hero__p">Myles Parslow builds software, sites, books and games with AI. Every room on these five floors is one working build, and the card on its door says what I made and which AI did which part.</p>
        <p class="hero__act"><a class="btn" href="#desk">Ask the desk</a><a class="link" href="#floors">See every floor</a></p>
      </div>
    </div>
  </div>
</section>
<div class="facts" aria-label="At a glance">
  <ul class="wrap facts__in">
    <li>Proprietor: Myles Parslow</li>
    <li>100 rooms on 5 floors</li>
    <li>16 suites, the flagship systems</li>
    <li>Staff: Claude, ChatGPT, Codex, Suno and local models</li>
    <li>Desk: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
  </ul>
</div>'''


def lobby():
    cols = []
    for f in FLOOR_DATA:
        cols.append('''<li data-r><a class="lobby__f" href="#floor-%s"><span class="fob">Floor %d</span><span class="lobby__n display">%d</span><span class="lobby__l">rooms, %s</span><span class="lobby__r">%d to %d</span></a></li>''' % (
            f['slug'], NUM[f['slug']], f['count'], plain(f['room']['short']), f['first'], f['last']))
    return '''<section class="lobby" id="lobby" aria-labelledby="h-lobby">
  <div class="wrap">
    <h2 id="h-lobby" class="title" data-r>The lobby directory, floor by floor.</h2>
    <ol class="lobby__list">%s</ol>
    <p class="lobby__note">Lifts to every floor.</p>
  </div>
</section>''' % ''.join(cols)


def statement():
    return '''<section class="statement" aria-label="What the rooms hold">
  <div class="wrap grid"><p class="title span-2-10" data-r>Every room is real, working work: law firm systems, small-business tools, novels, games, design tools and research, built with Claude, ChatGPT, Codex, Suno and models on my own hardware.</p></div>
</section>'''


def desk():
    tgt = {'legal': 'legal', 'business': 'business', 'builders': 'research'}
    fd = {f['slug']: f for f in FLOOR_DATA}
    rows = []
    for i, r in enumerate(HOME['routes']):
        f = fd[tgt[r['key']]]
        cards = ''.join(card(CARDS[s[0]], eager=(i == 0), small=True, dom_id=False) for s in r['stops'])
        rows.append('''<article class="tour" data-r>
        <p class="tour__n">Tour %d</p><h3 class="tour__who">%s</h3><p class="tour__p">%s</p>
        <div class="tour__cards">%s</div>
        <p class="tour__all"><a class="link" href="#floor-%s">All %d rooms on Floor %d</a></p>
      </article>''' % (i + 1, clean(r['who']), clean(r['pitch']), cards, f['slug'], f['count'], NUM[f['slug']]))
    return '''<section class="desk" id="desk" aria-labelledby="h-desk">
  <div class="wrap grid">
    <figure class="span-4 desk__fig" data-r><img src="assets/bell.jpg" width="1856" height="2304" loading="lazy" alt="A brass service bell on a black base, standing on a polished walnut counter"><figcaption>The front desk bell, brass on walnut. Ring once.</figcaption></figure>
    <div class="span-8 desk__body">
      <h2 id="h-desk" class="title" data-r>Not sure where to start? The desk keeps three short tours.</h2>
      %s
    </div>
  </div>
</section>''' % '\n'.join(rows)


def floors():
    out = ['<div class="floors" id="floors">']
    for i, f in enumerate(FLOOR_DATA):
        slug = f['slug']
        cap, alt = FLOORS[i][1], FLOORS[i][2]
        body = []
        for e in f['entries']:
            if e[0] == 'wing':
                body.append('<div class="wing" data-r><h3 class="wing__t">%s</h3>%s</div>' % (clean(e[1]), ('<p class="wing__p">%s</p>' % clean(e[2])) if e[2] else ''))
            else:
                body.append(card(e[1]))
        out.append('''<section class="floor" id="floor-%s" aria-labelledby="h-%s">
  <div class="wrap">
    <div class="floor__head grid" data-r>
      <div class="span-7 floor__text">
        <p class="label">Floor %d</p>
        <h2 id="h-%s" class="floor__t display">%s</h2>
        <p class="label floor__range">Rooms %d to %d</p>
        <p class="floor__lede">%s</p>
      </div>
      <figure class="span-5 floor__fig"><img src="assets/floor-%d.jpg" width="2528" height="1696" loading="lazy" alt="%s"><figcaption>%s</figcaption></figure>
    </div>
    <div class="rooms">
%s
    </div>
  </div>
</section>''' % (slug, slug, NUM[slug], slug, clean(f['room']['short']), f['first'], f['last'], clean(f['room']['lede']), NUM[slug], qa(alt), cap, '\n'.join(body)))
    out.append('</div>')
    return '\n'.join(out)


def rules():
    m = re.findall(r'<li class="rule"><span class="rule__n">(.*?)</span><h3[^>]*>(.*?)</h3><p[^>]*>(.*?)</p></li>', HOME['rules_html'], re.S)
    assert len(m) == 3
    li = ''.join('<li class="rule span-4" data-r><span class="rule__n">%s</span><h3>%s</h3><p>%s</p></li>' % (clean(n), clean(h), clean(p)) for n, h, p in m)
    return '''<section class="rules" id="rules" aria-labelledby="h-rules">
  <div class="wrap">
    <h2 id="h-rules" class="title" data-r>House rules, posted on the back of every door.</h2>
    <ol class="rules__list grid">%s</ol>
  </div>
</section>''' % li


def staff():
    rows = []
    for art in re.findall(r'<article class="trow">(.*?)</article>', HOME['tools_html'], re.S):
        name = re.search(r'<h3>(.*?)</h3>', art, re.S).group(1)
        cols = re.findall(r'<div class="tcol"><span class="lab">.*?</span><p>(.*?)</p></div>', art, re.S)
        a = cols[0] if len(cols) > 0 else ''
        b = cols[1] if len(cols) > 1 else ''
        rows.append('<tr><th scope="row" data-l="Project">%s</th><td data-l="Built with">%s</td><td data-l="Runs on">%s</td></tr>' % (clean(name), clean(a), clean(b)))
    return '''<section class="staff" id="staff" aria-labelledby="h-staff">
  <div class="wrap">
    <h2 id="h-staff" class="title" data-r>The staff: which AI worked in which room.</h2>
    <p class="staff__lede" data-r>This portfolio is about using AI well in general, not one product. Here is which tool did which part of each project. Most projects use more than one.</p>
    <details class="ledger" data-r>
      <summary>Open the staff ledger, project by project</summary>
      <table><thead><tr><th scope="col">Project</th><th scope="col">Built with</th><th scope="col">Runs on</th></tr></thead><tbody>
%s
      </tbody></table>
    </details>
  </div>
</section>''' % '\n'.join(rows), len(rows)


def wings():
    return '''<section class="wings" id="archive" aria-label="Other wings">
  <div class="wrap grid">
    <p class="title span-7" data-r>This hotel is one of many styles of the same site. The Transit Map is the main entrance.</p>
    <p class="wings__links span-5" data-r><a class="link" href="/styles/">Walk through the other wings</a><a class="link" href="/">Back to the Transit Map</a></p>
  </div>
</section>'''


def footer():
    return '''<footer class="foot" id="contact">
  <div class="wrap">
    <p class="foot__mark display" aria-hidden="true">Hotel Parslow<span class="fob fob--xl">100</span></p>
    <p class="sr">Hotel Parslow, 100 rooms</p>
    <ul class="foot__row">
      <li>Say hello: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
      <li><a href="https://github.com/mylesparslow-collab">GitHub</a></li>
      <li><a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a></li>
      <li><a href="#top">Back to top</a></li>
      <li>Myles Parslow &middot; Made with AI</li>
    </ul>
    <p class="foot__note">Check-out is any time.</p>
  </div>
</footer>'''


def build():
    staff_html, n_staff = staff()
    head = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hotel Parslow &middot; Myles Parslow's 100 builds with AI</title>
<meta name="description" content="Myles Parslow's portfolio as a hotel: five floors, 100 rooms, one working build with AI behind every door.">
<meta name="theme-color" content="#EFE8DC">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/site.css">
<script src="js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#floors">Skip to the floors</a>
'''
    main = '\n'.join([hero(), lobby(), statement(), desk(), floors(), rules(), staff_html, wings()])
    return head + nav() + '\n<main>\n' + main + '\n</main>\n' + footer() + '\n</body>\n</html>\n', n_staff


def main():
    page, n_staff = build()
    (OUT / 'index.html').write_text(page, encoding='utf-8')
    total = sum(f['count'] for f in FLOOR_DATA)
    print('rendered %d rooms on %d floors, %d staff rows' % (total, len(FLOOR_DATA), n_staff))
    print('rooms without a picture:', ', '.join(NO_PIC) if NO_PIC else 'none')
    sys.path.insert(0, str(HERE))
    import add_switcher
    print('style switcher added to', add_switcher.run('r'), 'pages')


if __name__ == '__main__':
    main()
