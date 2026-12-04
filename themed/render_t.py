#!/usr/bin/env python3
"""Mockup T, "Radio Parslow": the portfolio as a valve radio's tuning dial.

    python3 -I themed/render_t.py

Writes mockup-t/index.html in full from themed/live.json: nav, hero, the tuning dial (with the station data as JSON),
waveband directory, statement, the request line (three programmes), five bands with all station cards, station rules,
on air (the tools log), other stations, footer.
Station numbers: band * 100 + position among that band's cases. No station pages: cards link to ../<room>/index.html#<id>.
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
OUT = ROOT / 'mockup-t'

_spec = importlib.util.spec_from_file_location('render_p', HERE / 'render_p.py')
P = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(P)
qa, plain = P.qa, P.plain
CASE = P.CASE

LIVE = json.loads((HERE / 'live.json').read_text(encoding='utf-8'))
ROOMS = LIVE['rooms']
HOME = LIVE['home']

BANDS = {  # slug: code, band name, wave word for links, caption, alt
    'legal': ('LW', 'long wave', 'long wave', 'Long wave, the legal desk after hours.',
              'Long wave, a legal desk after hours with a glowing valve radio, a green banker\'s lamp and tied case files'),
    'business': ('MW', 'medium wave', 'medium wave', 'Medium wave, the radio on the shop shelf.',
                 'Medium wave, a valve radio glowing on a shop shelf above a brass cash register and a closed ledger'),
    'creative': ('SW1', 'short wave one', 'short wave one', 'Short wave one, the cat on the warm set.',
                 'Short wave one, a ginger tabby cat asleep on top of a warm valve radio beside paperback novels'),
    'design': ('SW2', 'short wave two', 'short wave two', 'Short wave two, the drafting table at night.',
               'Short wave two, a drafting table at night with a valve radio, taped cream paper, a brass rule and a ring model'),
    'research': ('FM', 'frequency modulation', 'FM', 'FM, the operator\'s bench.',
                 'FM, a radio operator\'s bench at night with a valve receiver, old headphones, an open logbook and a brass globe'),
}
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


# ------------------------------------------------------------------ stations
NO_PIC = []
BAND_DATA = []   # per band: dict(slug, room, entries=[('prog', h, p) | ('case', c)], first, last, count)
CARDS = {}       # id -> card dict
STATIONS = []    # dial order, 100 entries
for room in ROOMS:
    slug = room['slug']
    code = BANDS[slug][0]
    n = 0
    entries = []
    for it in room['items']:
        if it['kind'] == 'group':
            h = re.search(r'class="gdiv__t">(.*?)</h2>', it['html'], re.S).group(1)
            pm = re.search(r'class="gdiv__p">(.*?)</p>', it['html'], re.S)
            entries.append(('prog', h, pm.group(1) if pm else ''))
        elif it['kind'] == 'case':
            n += 1
            c = dict(CASE[it['id']])
            c['num'] = NUM[slug] * 100 + n
            c['slug'] = slug
            c['code'] = code
            c['pic'] = P.small_img(c)
            if not c['pic']:
                NO_PIC.append(c['id'])
            CARDS[c['id']] = c
            STATIONS.append(c)
            entries.append(('case', c))
    BAND_DATA.append(dict(slug=slug, room=room, entries=entries, first=NUM[slug] * 100 + 1, last=NUM[slug] * 100 + n, count=n))

TIER = {'flagship': ('Prime time', 'flagship system'), 'weekend': ('Weekend build', ''), 'study': ('Study', '')}


def ptitle(c):
    return plain(clean(c['title']))


def nopic(cls):
    return '<span class="%s nopic"><span class="needle" aria-hidden="true"></span><span class="nopic__l">Read the write-up</span></span>' % cls


def card(c, eager=False, small=False, dom_id=True):
    if not c['pic']:
        art = nopic('card__art')
    else:
        w, h = size(c['pic'])
        art = '<img class="card__art" src="../%s" alt="Screenshot of %s" width="%d" height="%d" %s decoding="async">' % (
            qa(c['pic']), qa(ptitle(c)), w, h, 'loading="eager"' if eager else 'loading="lazy"')
    t = TIER.get(c.get('tier'))
    tag = ''
    if t:
        tag = '<span class="tag">%s%s</span>' % (t[0], ('<span class="sr"> %s</span>' % t[1]) if t[1] else '')
    return ('<a class="card%s" %shref="../%s/index.html#%s" aria-label="Station %s %d, %s" data-r>'
            '<span class="card__pic">%s</span>'
            '<span class="card__txt"><span class="code">%s %d</span><span class="card__t">%s</span><span class="card__s">%s</span>%s</span></a>') % (
        ' card--sm' if small else '', ('id="%s" ' % c['id']) if dom_id else '', c['slug'], c['id'], c['code'], c['num'],
        qa(ptitle(c)), art, c['code'], c['num'], clean(c['title']), clean(c['sub']), tag)


# ------------------------------------------------------------------ sections
def nav():
    return '''<header class="nav" id="nav">
  <div class="nav__in">
    <a class="wordmark" href="#top">Radio Parslow</a>
    <span class="nav__who">Myles Parslow, station manager</span>
    <nav class="nav__links" aria-label="Sections">
      <a href="#bands">Wavebands</a><a href="#requests">Request line</a><a href="#rules">Station rules</a><a href="#onair">On air</a><a href="#contact">Write in</a>
    </nav>
    <span class="nav__fact"><span class="dot" aria-hidden="true"></span>100 stations, 5 bands</span>
    <span class="nav__style"></span>
    <a class="nav__bands" href="#bands">Wavebands</a>
  </div>
</header>'''


def hero():
    return '''<section class="hero" id="top" aria-label="Radio Parslow">
  <div class="hero__photo"><img src="assets/hero.jpg" width="2752" height="1536" fetchpriority="high" alt="The front of a 1950s valve radio in a dark room, its tuning dial glowing amber"></div>
  <div class="hero__copy">
    <div class="wrap grid">
      <h1 class="display span-1-9">Tune in anywhere on the dial</h1>
      <div class="hero__side">
        <p class="hero__p">Myles Parslow builds software, sites, books and games with AI. Every station on this dial is one working build, and the card for each says what I made and which AI did which part.</p>
        <p class="hero__act"><a class="btn" href="#requests">Call the request line</a><a class="link" href="#bands">Browse the wavebands</a></p>
      </div>
    </div>
  </div>
</section>'''


def dial():
    ti = '22px'
    segs, ticks, nums = [], [], []
    i = 0
    for b in BAND_DATA:
        segs.append('<span class="seg" style="--a:%d;--n:%d"><b>%s</b> <span class="seg__n">%s</span></span>' % (
            i, b['count'], BANDS[b['slug']][0], plain(b['room']['short'])))
        i += b['count']
    for k, s in enumerate(STATIONS):
        ticks.append('<i%s style="--i:%d"></i>' % (' class="t10"' if k % 10 == 0 else '', k))
        if k % 10 == 0:
            nums.append('<span%s style="--i:%d">%d</span>' % (' class="odd"' if k % 20 else '', k, s['num']))
    data = [dict(id=s['id'], number=s['num'], code='%s %d' % (s['code'], s['num']), band=s['slug'], title=ptitle(s),
                 sub=plain(clean(s['sub'])), picture=('../' + s['pic']) if s['pic'] else '',
                 link='../%s/index.html#%s' % (s['slug'], s['id'])) for s in STATIONS]
    js = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    s0 = STATIONS[0]
    if s0['pic']:
        w, h = size(s0['pic'])
        pic = '<img class="now__img" src="../%s" alt="Screenshot of %s" width="%d" height="%d" decoding="async"><span class="now__none nopic" hidden><span class="needle" aria-hidden="true"></span></span>' % (
            qa(s0['pic']), qa(ptitle(s0)), w, h)
    else:
        pic = '<img class="now__img" alt="" width="640" height="400" hidden><span class="now__none nopic"><span class="needle" aria-hidden="true"></span></span>'
    return '''<section class="dial" id="dial" aria-labelledby="h-dial">
  <div class="wrap">
    <h2 id="h-dial" class="sr">The tuning dial</h2>
    <div class="grid dial__in">
      <div class="tuner" style="--p:0;--ti:%s">
        <div class="tuner__bands" aria-hidden="true">%s</div>
        <div class="tuner__ticks" aria-hidden="true">%s</div>
        <div class="tuner__nums" aria-hidden="true">%s</div>
        <span class="tuner__needle needle" aria-hidden="true"></span>
        <input class="tuner__range" type="range" min="0" max="99" step="1" value="0" aria-label="Tuning dial, 100 stations" aria-valuetext="Station %d, %s">
      </div>
      <div class="now">
        <p class="label">Now playing</p>
        <div class="now__row">
          <span class="now__pic">%s</span>
          <div class="now__txt"><p class="code now__code">%s %d</p><p class="now__t">%s</p><p class="now__s">%s</p></div>
        </div>
        <a class="link now__link" href="../%s/index.html#%s">Listen to the write-up</a>
      </div>
    </div>
    <ul class="facts" aria-label="At a glance">
      <li>Station manager: Myles Parslow</li>
      <li>100 stations on 5 bands</li>
      <li>16 prime-time systems, the flagships</li>
      <li>On air: Claude, ChatGPT, Codex, Suno and local models</li>
      <li>Write in: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
    </ul>
  </div>
  <script type="application/json" id="stations">%s</script>
</section>''' % (ti, ''.join(segs), ''.join(ticks), ''.join(nums), s0['num'], qa(ptitle(s0)), pic,
                 s0['code'], s0['num'], _html.escape(ptitle(s0)), _html.escape(plain(clean(s0['sub']))), s0['slug'], s0['id'], js)


def directory():
    cols = []
    for b in BAND_DATA:
        cols.append('''<li data-r><a class="wb" href="#band-%s"><span class="wb__code"><span class="needle" aria-hidden="true"></span>%s</span><span class="wb__n display">%d</span><span class="wb__l">stations, %s</span><span class="label wb__r">%d to %d</span></a></li>''' % (
            b['slug'], BANDS[b['slug']][0], b['count'], plain(b['room']['short']), b['first'], b['last']))
    return '''<section class="wavebands" id="bands" aria-labelledby="h-bands">
  <div class="wrap">
    <h2 id="h-bands" class="title" data-r>The wavebands, from long wave to FM.</h2>
    <ol class="wavebands__list">%s</ol>
  </div>
</section>''' % ''.join(cols)


def statement():
    return '''<section class="statement" aria-label="What the stations carry">
  <div class="wrap grid"><p class="title span-2-10" data-r>Every station is real, working work: law firm systems, small-business tools, novels, games, design tools and research, built with Claude, ChatGPT, Codex, Suno and models on my own hardware.</p></div>
</section>'''


def requests():
    tgt = {'legal': 'legal', 'business': 'business', 'builders': 'research'}
    bd = {b['slug']: b for b in BAND_DATA}
    rows = []
    for i, r in enumerate(HOME['routes']):
        b = bd[tgt[r['key']]]
        cards = ''.join(card(CARDS[s[0]], small=True, dom_id=False) for s in r['stops'])
        rows.append('''<article class="prog" data-r>
        <p class="label">Programme %d</p><h3 class="prog__who">%s</h3><p class="prog__p">%s</p>
        <div class="prog__cards">%s</div>
        <p class="prog__all"><a class="link" href="#band-%s">All %d stations on %s</a></p>
      </article>''' % (i + 1, clean(r['who']), clean(r['pitch']), cards, b['slug'], b['count'], BANDS[b['slug']][2]))
    return '''<section class="requests" id="requests" aria-labelledby="h-req">
  <div class="wrap grid">
    <figure class="span-4 requests__fig" data-r><img src="assets/microphone.jpg" width="1856" height="2304" loading="lazy" alt="A chrome studio microphone on a desk stand, lit warm in a dark studio"><figcaption class="label">The request line microphone, studio B.</figcaption></figure>
    <div class="span-8 requests__body">
      <h2 id="h-req" class="title" data-r>Not sure what to listen to? Three programmes, already scheduled.</h2>
      %s
    </div>
  </div>
</section>''' % '\n'.join(rows)


def bands():
    out = ['<div class="bands">']
    for i, b in enumerate(BAND_DATA):
        slug = b['slug']
        code, wave, _, cap, alt = BANDS[slug]
        body = []
        for e in b['entries']:
            if e[0] == 'prog':
                body.append('<div class="progh" data-r><h3 class="progh__t">%s</h3>%s</div>' % (clean(e[1]), ('<p class="label progh__p">%s</p>' % clean(e[2])) if e[2] else ''))
            else:
                body.append(card(e[1]))
        out.append('''<section class="band" id="band-%s" aria-labelledby="h-%s">
  <div class="wrap">
    <div class="band__head grid" data-r>
      <div class="span-6 band__text">
        <p class="label">%s, %s</p>
        <h2 id="h-%s" class="band__t display">%s</h2>
        <p class="label band__range">Stations %d to %d</p>
        <p class="band__lede">%s</p>
      </div>
      <figure class="span-5 band__fig"><img src="assets/band-%d.jpg" width="2528" height="1696" loading="lazy" alt="%s"><figcaption class="label">%s</figcaption></figure>
    </div>
    <div class="stations">
%s
    </div>
  </div>
</section>''' % (slug, slug, code, wave, slug, clean(b['room']['short']), b['first'], b['last'], clean(b['room']['lede']),
                 NUM[slug], qa(alt), cap, '\n'.join(body)))
    out.append('</div>')
    return '\n'.join(out)


def rules():
    m = re.findall(r'<li class="rule"><span class="rule__n">(.*?)</span><h3[^>]*>(.*?)</h3><p[^>]*>(.*?)</p></li>', HOME['rules_html'], re.S)
    assert len(m) == 3
    li = ''.join('<li class="rule span-4" data-r><span class="rule__n">%s</span><h3>%s</h3><p>%s</p></li>' % (clean(n), clean(h), clean(p)) for n, h, p in m)
    return '''<section class="rules" id="rules" aria-labelledby="h-rules">
  <div class="wrap">
    <h2 id="h-rules" class="title" data-r>Station rules, read out at every sign-on.</h2>
    <ol class="rules__list grid">%s</ol>
  </div>
</section>''' % li


def onair():
    rows = []
    for art in re.findall(r'<article class="trow">(.*?)</article>', HOME['tools_html'], re.S):
        name = re.search(r'<h3>(.*?)</h3>', art, re.S).group(1)
        cols = re.findall(r'<div class="tcol"><span class="lab">.*?</span><p>(.*?)</p></div>', art, re.S)
        a = cols[0] if len(cols) > 0 else ''
        b = cols[1] if len(cols) > 1 else ''
        rows.append('<tr><th scope="row" data-l="Project">%s</th><td data-l="Built with">%s</td><td data-l="Runs on">%s</td></tr>' % (clean(name), clean(a), clean(b)))
    return '''<section class="onair" id="onair" aria-labelledby="h-onair">
  <div class="wrap">
    <h2 id="h-onair" class="title" data-r>On air: which AI was at the microphone.</h2>
    <p class="onair__lede" data-r>This portfolio is about using AI well in general, not one product. Here is which tool did which part of each project. Most projects use more than one.</p>
    <details class="log" data-r>
      <summary>Open the station log, project by project</summary>
      <table><thead><tr><th scope="col">Project</th><th scope="col">Built with</th><th scope="col">Runs on</th></tr></thead><tbody>
%s
      </tbody></table>
    </details>
  </div>
</section>''' % '\n'.join(rows), len(rows)


def archive():
    return '''<section class="archive" id="archive" aria-label="Other stations">
  <div class="wrap grid">
    <p class="title span-7" data-r>This station is one of many styles of the same site. The Transit Map is the main entrance.</p>
    <p class="archive__links span-5" data-r><a class="link" href="/styles/">See the other styles</a><a class="link" href="/">Back to the Transit Map</a></p>
  </div>
</section>'''


def footer():
    return '''<footer class="foot" id="contact">
  <div class="wrap">
    <p class="foot__mark" aria-hidden="true"><span class="display foot__word">Radio Parslow</span><span class="foot__count"><span class="needle needle--tall"></span><span class="foot__n">100</span></span></p>
    <p class="sr">Radio Parslow, 100 stations</p>
    <ul class="foot__row">
      <li>Write in: <a href="mailto:mzpprojects1@gmail.com">mzpprojects1@gmail.com</a></li>
      <li><a href="https://github.com/mylesparslow-collab">GitHub</a></li>
      <li><a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a></li>
      <li><a href="#top">Back to top</a></li>
      <li>Myles Parslow &middot; Made with AI</li>
    </ul>
    <p class="label foot__note">Sign-off is at midnight. The dial stays lit.</p>
  </div>
</footer>'''


def build():
    onair_html, n_log = onair()
    head = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Radio Parslow &middot; Myles Parslow's 100 builds with AI</title>
<meta name="description" content="Myles Parslow's portfolio as a valve radio: five wavebands, 100 stations, one working build with AI on every one.">
<meta name="theme-color" content="#1A1411">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/site.css">
<script src="js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#bands">Skip to the wavebands</a>
'''
    main = '\n'.join([hero(), dial(), directory(), statement(), requests(), bands(), rules(), onair_html, archive()])
    return head + nav() + '\n<main>\n' + main + '\n</main>\n' + footer() + '\n</body>\n</html>\n', n_log


def main():
    page, n_log = build()
    (OUT / 'index.html').write_text(page, encoding='utf-8')
    total = sum(b['count'] for b in BAND_DATA)
    print('rendered %d stations on %d bands, %d log rows' % (total, len(BAND_DATA), n_log))
    print('stations without a picture:', ', '.join(NO_PIC) if NO_PIC else 'none')
    sys.path.insert(0, str(HERE))
    import add_switcher
    print('style switcher added to', add_switcher.run('t'), 'pages')


if __name__ == '__main__':
    main()
