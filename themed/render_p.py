#!/usr/bin/env python3
"""Mockup P, "Got a Minute": the portfolio sized to the visitor's time.

    python3 -I themed/render_p.py

Unlike the other versions this one does not keep the five-room structure. The homepage is one
control ("I'm ___ and I have 30 seconds / 3 minutes / all day") and the page recomposes to fit:
five lines, a guided tour of full exhibits, or the whole index with filters. Every project gets
its own page at mockup-p/<id>/. Everything is read from themed/live.json; the picks and
one-liners for each audience are in LENSES and LINES below. The renderer refuses to build when
the 30-second or 3-minute view no longer fits its reading-time budget.

Static files (p.css, home.js, case.js) are copied from themed/p/.
"""
import html
import json
import os
import re
import shutil
import sys
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / 'mockup-p'
SRC = HERE / 'p'
LIVE = json.loads((HERE / 'live.json').read_text(encoding='utf-8'))
HOME = LIVE['home']
ROOMS = LIVE['rooms']
WPM = 230                      # reading speed used for the time budgets
BUDGET = {'30': 30, '180': 180}  # seconds

TIERS = {'flagship': 'Flagship', 'weekend': 'Weekend build', 'study': 'Study'}

# ------------------------------------------------------------------ editorial input
# One line per project that can appear on a tour. Each is taken from the project's own write-up.
LINES = {
    'conflion-rust': 'Conflicts, intake and core firm operations as one system, rebuilt on a Rust engine',
    'winyourcase': 'A first read of a new complaint, tested blind on 26 federal cases',
    'goldengateboard': 'AI governance for law firms: the firm&rsquo;s own policies, hard boundaries and full audit trails',
    'simbaos': 'One shared record of matters, parties, documents and obligations under the other legal tools',
    'vigilmark': 'A trademark watch desk that ranks new filings that look like a client&rsquo;s mark',
    'rsc': 'A remodeling company&rsquo;s whole back office, running locally on one Mac',
    'northfield': 'A brokerage website with eight working AI tools in one Team Hub',
    'consultsites': 'Fifteen live, clickable business websites, built to be tested the way a customer would',
    'fieldwork': 'A Mac app for data-licensing deal scouts, with a person making every outreach decision',
    'frontoffice': 'Quotes that follow up on themselves, with every reminder waiting for the owner&rsquo;s approval',
    'permitpostcards': 'Fresh building permits from twelve California feeds, turned into leads on a map',
    'agentforge-rust': 'Crash-safe, replayable local AI agents, engineered in Rust',
    'blackbox': 'A flight recorder for autonomous coding agents',
    'specimenroom': '1,520 interactive design specimens wired into a live site builder',
    'morph': 'Breaks a hard problem into choices, breeds combinations and scores them blind with several models',
    'atlas': 'Private search across every file on a Mac. Nothing leaves the computer',
    'byzantium': 'An encyclopedia of the Eastern Roman Empire, with a mosaic atlas you can drag through 1,129 years',
    'songs': 'Fourteen songs written with Suno, animated into music videos starring my cats',
    'kittykart': 'A kart racer starring my three cats, playable in a phone browser',
    'friction': 'A journal of 82 long essays, grown from my own digital archive',
    'ringstudio': 'An engagement-ring builder with diamonds that refract light the way real ones do',
    'catgpt': 'A control panel for the AI models on my Mac that grew into nine games',
    'noearcuttwice': 'A 94,828-word historical novel, with the first three chapters free to read',
}

ROUTE = {r['key']: r for r in HOME['routes']}
_hero_lede = re.search(r'class="hero__count">.*?</span>(.*?)</p>', HOME['hero_html'], re.S).group(1)
PITCH_ANY = '. '.join(_hero_lede.split('. ')[:3]) + '.'

# key, the words in the sentence control, pitch for the 3-minute view, 30-second picks, 3-minute tour, areas for "all day"
LENSES = [
    dict(key='anyone', label='just looking', pitch=PITCH_ANY,
         quick=['conflion-rust', 'rsc', 'byzantium', 'songs', 'specimenroom'],
         tour=['conflion-rust', 'winyourcase', 'rsc', 'agentforge-rust', 'byzantium', 'songs', 'specimenroom'],
         areas=[]),
    dict(key='law', label='at a law firm', pitch=ROUTE['legal']['pitch'],
         quick=['conflion-rust', 'winyourcase', 'goldengateboard'],
         tour=['conflion-rust', 'winyourcase', 'goldengateboard', 'simbaos', 'vigilmark'],
         areas=['legal']),
    dict(key='business', label='running a business', pitch=ROUTE['business']['pitch'],
         quick=['rsc', 'northfield', 'consultsites'],
         tour=['rsc', 'northfield', 'consultsites', 'fieldwork', 'frontoffice', 'permitpostcards'],
         areas=['business']),
    dict(key='builders', label='an engineer', pitch=ROUTE['builders']['pitch'],
         quick=['agentforge-rust', 'blackbox', 'specimenroom'],
         tour=['agentforge-rust', 'blackbox', 'conflion-rust', 'specimenroom', 'morph', 'atlas'],
         areas=['research']),
    dict(key='fun', label='here for fun',
         pitch='Songs and music videos, a novel, a journal of essays, a ring you can design and games starring my cats.',
         quick=['songs', 'kittykart', 'ringstudio', 'byzantium'],
         tour=['songs', 'kittykart', 'ringstudio', 'friction', 'noearcuttwice', 'catgpt', 'byzantium'],
         areas=['creative', 'design']),
]


# ------------------------------------------------------------------ helpers
def esc(s):
    return html.escape(s, quote=False)


def qa(s):
    return html.escape(html.unescape(s), quote=True)


def plain(t):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t))).strip()


def words(t):
    return len(plain(t).split())


def attr(tag, name):
    m = re.search(r'\s%s="([^"]*)"' % name, tag)
    return m.group(1) if m else None


def exists(rel):
    return (ROOT / rel).exists()


# ------------------------------------------------------------------ the projects
CASES = []          # in site order
CASE = {}
for r in ROOMS:
    group = ''
    for it in r['items']:
        if it.get('kind') == 'group':
            group = plain(re.search(r'class="gdiv__t">(.*?)</h2>', it['html'], re.S).group(1))
            group = group.split(':')[0]
            continue
        if it.get('kind') != 'case':
            continue
        c = dict(it)
        c['room'] = r
        c['group'] = group
        for key in ('links_html', 'sub', 'lede', 'body_html', 'title'):
            c[key] = c.get(key) or ''
        CASES.append(c)
        CASE[c['id']] = c
EXTRAS = {'rsc': [it['html'] for it in ROOMS[1]['items'] if it.get('kind') == 'extra']}

ANCHOR = {}         # an id that sits inside a case body -> that case
for c in CASES:
    for a in re.findall(r'\sid="([^"]+)"', c['body_html']):
        ANCHOR.setdefault(a, c['id'])


def images(c):
    """(src relative to the site root, width, height, alt) for every <img> in the body."""
    out = []
    for tag in re.findall(r'<img\b[^>]*>', c['body_html']):
        src = (attr(tag, 'src') or '').replace('../', '', 1)
        if not src or not exists(src):
            continue
        out.append((src, int(attr(tag, 'width') or 0), int(attr(tag, 'height') or 0), attr(tag, 'alt') or ''))
    return out


def small_img(c):
    for p in ('assets/thumbs/%s.jpg' % c['id'], 'assets/thumbs-hd/%s.jpg' % c['id']):
        if exists(p):
            return p
    im = images(c)
    if im:
        return im[0][0]
    m = re.search(r'poster="\.\./([^"]+)"', c['body_html'])
    return m.group(1) if m and exists(m.group(1)) else ''


def big_img(c):
    """A large landscape picture for the tour: the case's own first wide screenshot, else its thumbnail."""
    for src, w, h, alt in images(c):
        if w >= 1100 and h and 1.25 <= w / h <= 2.1:
            return src, alt
    hd = 'assets/thumbs-hd/%s.jpg' % c['id']
    return (hd, '') if exists(hd) else (small_img(c), '')


def first_link(c):
    """The project's main action: the first link in its links row (text, href from the site root, same-site?)."""
    m = re.search(r'<p class="links">(.*?)</p>', c['body_html'], re.S)
    if not m:
        return None
    a = re.search(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', m.group(1), re.S)
    if not a:
        return None
    href = a.group(1)
    local = href.startswith('../')
    return plain(a.group(2)), (href.replace('../', '', 1) if local else href), local


def has_demo(c):
    return bool(re.search(r'href="\.\./demos/', c['body_html']))


def stats(c, n=3):
    m = re.search(r'<dl class="stats">(.*?)</dl>', c['body_html'], re.S)
    return re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>', m.group(1), re.S)[:n] if m else []


def short_lede(c, cap=34):
    """Whole sentences from the lede, up to about `cap` words."""
    sents = re.split(r'(?<=[.!?])\s+', c['lede'].strip())
    out, n = [], 0
    for s in sents:
        w = words(s)
        if out and n + w > cap:
            break
        out.append(s)
        n += w
    return ' '.join(out)


def fix_body(b, cid):
    """Paths for a page two levels down, links between projects pointed at their own pages, outbound links in a new tab."""
    b = re.sub(r'((?:src|href|poster)=")\.\./', r'\1../../', b)

    def a(m):
        t = m.group(0)
        hr = attr(t, 'href') or ''
        new = None
        mm = re.match(r'(?:\.\./\.\./(?:legal|business|creative|design|research)/(?:index\.html)?)?#([\w-]+)$', hr)
        if mm:
            x = mm.group(1)
            if x in CASE and x != cid:
                new = '../%s/' % x
            elif x in ANCHOR and ANCHOR[x] != cid:
                new = '../%s/#%s' % (ANCHOR[x], x)
            elif x in ANCHOR or x == cid:
                new = '#' + x
        if new:
            t = t.replace('href="%s"' % hr, 'href="%s"' % new)
            t = re.sub(r'\s(?:target|rel)="[^"]*"', '', t)
            return t
        if (re.match(r'https?://', hr) or hr.startswith('../../demos/') or hr.startswith('../../assets/')) and 'target=' not in t:
            t = t.replace('<a ', '<a target="_blank" rel="noopener" ', 1)
        elif 'target="_blank"' in t and 'rel=' not in t:
            t = t.replace('<a ', '<a rel="noopener" ', 1)
        return t
    return re.sub(r'<a\b[^>]*>', a, b)


def contact_mail():
    return re.search(r'href="mailto:([^"]+)"', HOME['foot_html']).group(1)


# ------------------------------------------------------------------ chrome
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000'
         '&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&display=swap">')
MARK = ('<svg class="mark__m" viewBox="-.1 -.1 1.2 1.2" width="22" height="22" aria-hidden="true" focusable="false"><polygon points="-.08,0 .24,0 .5,.66 .76,0 '
        '1.08,0 1.08,.1 .98,.1 .98,.9 1.08,.9 1.08,1 .72,1 .72,.9 .8,.9 .8,.32 .56,.86 .44,.86 .2,.32 .2,.9 .28,.9 .28,1 -.08,1 -.08,.9 .02,.9 .02,.1 -.08,.1"/></svg>')


def page(title, desc, depth, body, cls, head='', tail=''):
    up = '../' * depth
    return ('<!doctype html>\n<html lang="en" class="%s">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<title>%s</title>\n<meta name="description" content="%s">\n'
            '<meta name="robots" content="noindex">\n'
            '<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml">'
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
            '%s\n<link rel="stylesheet" href="%sp.css">\n%s</head>\n<body>\n<a class="skip" href="#main">Skip to the work</a>\n%s\n%s</body>\n</html>\n'
            ) % (cls, esc(title), qa(desc), FONTS, up, head, body, tail)


def footer(depth):
    up = '../' * depth
    mail = contact_mail()
    return ('<footer class="foot" id="hello">\n'
            '<p class="foot__t">Say hello.</p>\n'
            '<a class="foot__mail" href="mailto:%s">%s</a>\n'
            '<p class="foot__row"><a href="https://github.com/mylesparslow-collab">GitHub</a>'
            '<a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a>'
            '<a href="%smethod/">How I work with AI</a>'
            '<a href="%s../styles/index.html">Every version of this site</a></p>\n'
            '<p class="foot__fine">Myles Parslow. Made with AI. This version is called Got a Minute: '
            'it is one of %d designs of the same portfolio, and the only one that asks how long you have.</p>\n'
            '</footer>') % (mail, mail, up, up, N_STYLES)


N_STYLES = 18


# ------------------------------------------------------------------ home
def tour_item(c):
    cid = c['id']
    big, alt = big_img(c)
    sm = small_img(c)
    line = LINES[cid]
    st = ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (k, v) for k, v in stats(c))
    link = first_link(c)
    acts = ''
    if link:
        text, href, local = link
        acts += '<a class="btn" href="%s" target="_blank" rel="noopener">%s</a>' % (qa(('../' + href) if local else href), esc(text))
    acts += '<a class="btn btn--q" href="%s/">Read how it was built</a>' % cid
    pics = ''
    if sm:
        pics += '<img class="x__sm" src="../%s" alt="" width="160" height="100" decoding="async">' % qa(sm)
    if big:
        pics += '<img class="x__big" src="../%s" alt="%s" loading="lazy" decoding="async">' % (qa(big), qa(alt))
    tier = '<span class="x__tier">%s</span>' % TIERS[c['tier']] if c.get('tier') else ''
    return ('<article class="x" data-id="%s" style="view-transition-name:x-%s">\n'
            '<a class="x__pic" href="%s/" tabindex="-1" aria-hidden="true">%s</a>\n'
            '<div class="x__txt"><p class="x__where">%s%s</p><h2 class="x__t"><a href="%s/">%s</a></h2>\n'
            '<p class="x__line">%s.</p>\n'
            '<div class="x__more"><p class="x__lede">%s</p>%s<p class="x__act">%s</p></div></div>\n'
            '</article>') % (cid, cid, cid, pics, c['room']['short'], tier, cid, c['title'], line.rstrip('.'),
                             short_lede(c), ('<dl class="x__stats">%s</dl>' % st) if st else '', acts)


def rules():
    lis = re.findall(r'<h3[^>]*>(.*?)</h3><p[^>]*>(.*?)</p>', HOME['rules_html'], re.S)
    return lis


def index_row(c):
    sm = small_img(c)
    pic = ('<img src="../%s" alt="" width="96" height="60" loading="lazy" decoding="async">' % qa(sm)) if sm else \
        '<span class="row__blank" aria-hidden="true">%s</span>' % esc(plain(c['title'])[:1])
    marks = ''
    if c.get('tier'):
        marks += '<span class="row__m row__m--%s">%s</span>' % (c['tier'], TIERS[c['tier']])
    if has_demo(c):
        marks += '<span class="row__m">Try it</span>'
    text = ' '.join([plain(c['title']), plain(c['sub']), plain(c['lede']), c['group'], ' '.join(plain(k) for k in c['kickers'])]).lower()
    return ('<li class="row" data-area="%s" data-tier="%s" data-demo="%d" data-q="%s"><a href="%s/">%s'
            '<span class="row__txt"><b>%s</b><span>%s</span>%s</span></a></li>'
            ) % (c['room']['slug'], c.get('tier') or '', has_demo(c), qa(text), c['id'], pic, c['title'], c['sub'],
                 ('<span class="row__ms">%s</span>' % marks) if marks else '')


def home():
    tour_ids = []
    for L in LENSES:
        for i in L['quick'] + L['tour']:
            assert i in CASE, 'unknown project id in LENSES: ' + i
            assert i in LINES, 'no one-liner in LINES for ' + i
            if i not in tour_ids:
                tour_ids.append(i)
    rl = rules()

    # reading-time budgets, measured on the words each view actually shows
    secs = {}
    for L in LENSES:
        w30 = 6 + sum(words(CASE[i]['title']) + words(LINES[i]) + 1 for i in L['quick']) + 14
        w180 = 6 + words(L['pitch']) + sum(words(a) + words(b) for a, b in rl)
        for i in L['tour']:
            c = CASE[i]
            w180 += words(c['title']) + words(LINES[i]) + words(short_lede(c)) + sum(words(k) + words(v) for k, v in stats(c)) + 2
        s30, s180 = round(w30 * 60 / WPM), round(w180 * 60 / WPM)
        assert s30 <= BUDGET['30'], '30-second view for "%s" reads in %ds: cut a pick or shorten a line' % (L['key'], s30)
        assert s180 <= BUDGET['180'], '3-minute view for "%s" reads in %ds: cut a stop or shorten a line' % (L['key'], s180)
        secs[L['key']] = [s30, s180]
        print('  %-9s 30s view: %2ds   3min view: %3ds' % (L['key'], s30, s180))

    first = LENSES[0]
    arts = []
    for i in first['tour'] + [i for i in tour_ids if i not in first['tour']]:
        a = tour_item(CASE[i])
        if i not in first['tour']:
            a = a.replace('<article class="x"', '<article class="x" hidden', 1)
        arts.append(a)

    opts = ''.join('<option value="%s">%s</option>' % (L['key'], L['label']) for L in LENSES)
    bar = ('<header class="bar">\n<a class="mark" href="./" aria-label="Myles Parslow, start again">%s<span>Myles Parslow</span></a>\n'
           '<form class="say" id="say" onsubmit="return false">\n'
           '<label for="lens">I&rsquo;m</label> <span class="say__sel"><select id="lens" name="lens">%s</select></span> '
           '<span id="say-have">and I have</span>\n'
           '<span class="dial" role="radiogroup" aria-labelledby="say-have">'
           '<input type="radio" name="depth" id="d30" value="30"><label for="d30">30 seconds</label>'
           '<input type="radio" name="depth" id="d180" value="180" checked><label for="d180">3 minutes</label>'
           '<input type="radio" name="depth" id="dall" value="all"><label for="dall">all day</label>'
           '</span>\n<button class="nudge" id="nudge" type="button" hidden></button>\n</form>\n'
           '<a class="hello" href="#hello">Say hello</a>\n</header>\n'
           '<div class="clock" aria-hidden="true"><i id="clock"></i></div>') % (MARK, opts)

    n = len(CASES)
    counts = ''.join('<button type="button" class="chip" data-area="%s" aria-pressed="false">%s <i>%d</i></button>'
                     % (r['slug'], r['short'], sum(1 for c in CASES if c['room'] is r)) for r in ROOMS)
    groups = []
    for r in ROOMS:
        rows = ''.join(index_row(c) for c in CASES if c['room'] is r)
        groups.append('<section class="area" data-area="%s"><h2 class="area__t">%s <i>%d</i></h2><ul class="rows">%s</ul></section>'
                      % (r['slug'], r['title'], sum(1 for c in CASES if c['room'] is r), rows))

    rules_html = ''.join('<li><h3>%s</h3><p>%s</p></li>' % (a, b) for a, b in rl)
    more = ''.join('<a href="#/anyone/all/%s" data-jump="%s">%s <i>%d</i></a>' % (r['slug'], r['slug'], r['short'], sum(1 for c in CASES if c['room'] is r))
                   for r in ROOMS)

    main = ('<main id="main">\n'
            '<h1 class="head" id="head"><span>Myles Parslow makes</span> <span>things with AI.</span></h1>\n'
            '<p class="pitch" id="pitch">%s</p>\n'
            '<section class="tour" id="tour" aria-label="The tour">\n%s\n</section>\n'
            '<section class="rules" id="rules" aria-labelledby="h-rules"><h2 id="h-rules">Three rules I bring to every project</h2><ol>%s</ol>'
            '<p class="rules__more"><a href="method/">Which AI did which part of each project</a></p></section>\n'
            '<section class="index" id="index" aria-labelledby="h-index">\n'
            '<h2 class="index__t" id="h-index">All %d projects</h2>\n'
            '<div class="filters" role="group" aria-label="Filter the projects">'
            '<label class="find"><span class="sr">Search the projects</span><input id="q" type="search" placeholder="Search %d projects" autocomplete="off"></label>'
            '<span class="chips"><button type="button" class="chip" data-area="" aria-pressed="true">Everything <i>%d</i></button>%s</span>'
            '<span class="chips chips--b"><button type="button" class="chip" data-flag="tier" aria-pressed="false">Flagships only</button>'
            '<button type="button" class="chip" data-flag="demo" aria-pressed="false">Something to try</button></span>'
            '<p class="count" id="count" aria-live="polite"></p></div>\n%s\n'
            '<p class="none" id="none" hidden>Nothing matches that. <button type="button" id="reset">Clear the search and filters</button></p>\n'
            '</section>\n'
            '<aside class="next" id="next" aria-label="Go further">\n'
            '<p class="next__time" id="time"></p>\n'
            '<p class="next__more"><span>There are %d projects in all.</span> %s</p>\n'
            '<p class="next__go"><button type="button" class="btn" data-go="180" id="go180">Take the 3-minute tour</button>'
            '<button type="button" class="btn btn--q" data-go="all" id="goall">See all %d</button></p>\n'
            '</aside>\n</main>'
            ) % (first['pitch'], '\n'.join(arts), rules_html, n, n, n, counts, '\n'.join(groups), n, more, n)

    data = {
        'lenses': {L['key']: {'quick': L['quick'], 'tour': L['tour'], 'pitch': plain(L['pitch']), 'areas': L['areas'], 'secs': secs[L['key']]}
                   for L in LENSES},
        'cases': [c['id'] for c in CASES],
        'anchors': {a: cid for a, cid in ANCHOR.items() if a not in CASE},
        'rooms': {r['slug']: r['short'] for r in ROOMS},
        'old': json.loads(HOME['redirect_map']) if HOME['redirect_map'].strip().startswith('{') else {},
        'n': n,
    }
    head = ('<script>document.documentElement.classList.add("js");(function(){var m=location.hash.match(/^#\\/[a-z]+\\/(30s|3min|all)/);'
            'var d=m?{"30s":"30","3min":"180","all":"all"}[m[1]]:"30";document.documentElement.setAttribute("data-depth",d)})()</script>\n')
    tail = ('<script type="application/json" id="gam-data">%s</script>\n<script src="home.js" defer></script>\n'
            % json.dumps(data, separators=(',', ':')).replace('</', '<\\/'))
    return page('Myles Parslow makes things with AI',
                'Software for law firms and local businesses, AI tools, games, novels and research by Myles Parslow. Pick how long you have: 30 seconds, 3 minutes or all day.',
                0, bar + '\n' + main + '\n' + footer(0), 'home', head, tail), data


# ------------------------------------------------------------------ project pages
WALK = {'legal', 'business'}


def ask_html(c):
    name = plain(c['title'])
    if c['room']['slug'] in WALK or c.get('tier') == 'flagship':
        subj, lead, body, cta = ('Walkthrough: ' + name, 'Want to see %s running?' % c['title'],
                                 'I can walk you through it on a short screen share and answer questions about how it was built and what it would take for your team.',
                                 'Book a walkthrough')
    else:
        subj, lead, body, cta = ('About ' + name, 'Questions about %s?' % c['title'],
                                 'Happy to talk through how it was made and which AI did which part.', 'Email me')
    body = c.get('ask_body') or body
    href = 'mailto:%s?subject=%s' % (contact_mail(), quote(subj))
    return ('<aside class="ask" aria-label="Contact about %s"><p><b>%s</b> %s</p><a class="btn" href="%s">%s</a></aside>'
            ) % (qa(name), lead, body, qa(href), cta)


def case_bar():
    return ('<header class="bar bar--case">\n<a class="mark" href="../" aria-label="Myles Parslow, home">%s<span>Myles Parslow</span></a>\n'
            '<a class="back" id="back" href="../#/anyone/all">All projects</a>\n'
            '<a class="hello" href="#hello">Say hello</a>\n</header>') % MARK


def case_page(c, tours):
    i = CASES.index(c)
    prev, nxt = CASES[i - 1], CASES[(i + 1) % len(CASES)]
    where = [c['room']['title']]
    if c['group'] and c['group'].lower() not in (c['room']['title'].lower(),):
        where.append(c['group'])
    if c.get('tier') and not c['group'].lower().startswith('flagship'):
        where.append(TIERS[c['tier']])
    kick = [k for k in c['kickers'] if k and plain(k).lower() != c['group'].lower()]
    body = fix_body(c['body_html'], c['id'])
    if c['links_html']:
        body += fix_body(c['links_html'], c['id'])
    for x in EXTRAS.get(c['id'], []):
        body += '\n' + fix_body(re.sub(r'<p class="eyebrow">.*?</p>', '', x), c['id'])
    main = ('<main id="main"><article class="case" data-id="%s">\n'
            '<header class="case__h">\n<p class="case__where">%s</p>\n'
            '<h1 class="case__t" style="view-transition-name:x-%s">%s</h1>\n<p class="case__sub">%s</p>\n'
            '<p class="case__lede">%s</p>\n%s</header>\n'
            '<div class="body">\n%s\n</div>\n%s\n'
            '<nav class="pn" aria-label="More projects"><a class="pn__a" id="tournext" hidden></a>'
            '<a class="pn__a" href="../%s/"><span>Before this</span><b>%s</b></a>'
            '<a class="pn__a" href="../%s/"><span>After this</span><b>%s</b></a></nav>\n'
            '</article></main>'
            ) % (c['id'], ', '.join(where), c['id'], c['title'], c['sub'], c['lede'],
                 ('<p class="case__kick">%s</p>' % '<br>'.join(kick)) if kick else '',
                 body, ask_html(c), prev['id'], prev['title'], nxt['id'], nxt['title'])
    tail = ('<script type="application/json" id="gam-data">%s</script>\n<script src="../case.js" defer></script>\n'
            % json.dumps(tours, separators=(',', ':')).replace('</', '<\\/'))
    head = '<script>document.documentElement.classList.add("js")</script>\n'
    return page('%s: %s | Myles Parslow' % (plain(c['title']), plain(c['sub'])), plain(c['lede'])[:300], 1,
                case_bar() + '\n' + main + '\n' + footer(1), 'casepage', head, tail)


def method_page():
    rl = ''.join('<li><h3>%s</h3><p>%s</p></li>' % (a, b) for a, b in rules())
    tools = re.sub(r'<p class="eyebrow">.*?</p>', '', HOME['tools_html'])
    tools = re.sub(r'\sdata-(?:words|fade|chrome)(?:="[^"]*")?', '', tools)
    main = ('<main id="main"><article class="case method">\n<header class="case__h"><h1 class="case__t">How I work with AI</h1>'
            '<p class="case__lede">I bring the brief, the knowledge of how the work is really done, the direction and the testing. '
            'AI does most of the code and content, and each project says which tool did which part.</p></header>\n'
            '<section class="rules rules--page"><h2>Three rules I bring to every project</h2><ol>%s</ol></section>\n'
            '<div class="body">%s</div>\n</article></main>') % (rl, tools)
    head = '<script>document.documentElement.classList.add("js")</script>\n'
    return page('How I work with AI | Myles Parslow', 'Three rules Myles Parslow brings to every AI project, and which AI tool did which part of each one.',
                1, case_bar() + '\n' + main + '\n' + footer(1), 'casepage', head)


def write(path, s):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(s, encoding='utf-8')


def main():
    assert 'method' not in CASE
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    print('reading-time budgets')
    h, data = home()
    write(OUT / 'index.html', h)
    titles = {i: plain(CASE[i]['title']) for L in LENSES for i in L['tour']}
    tours = {'tours': {L['key']: L['tour'] for L in LENSES}, 'titles': titles}
    for c in CASES:
        write(OUT / c['id'] / 'index.html', case_page(c, tours))
    write(OUT / 'method' / 'index.html', method_page())
    for f in ('p.css', 'home.js', 'case.js'):
        shutil.copyfile(SRC / f, OUT / f)
    print('mockup-p: home, %d project pages, method page' % len(CASES))
    return 0


if __name__ == '__main__':
    sys.exit(main())
