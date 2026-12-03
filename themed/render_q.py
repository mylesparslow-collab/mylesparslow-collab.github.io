#!/usr/bin/env python3
"""Mockup Q, "Off the Shelf": every project sits on a shelf, and the three cats keep knocking them off.

    python3 -I themed/render_q.py

The homepage is one physics scene. Each area is a wall of shelves holding its projects as cards;
Simba, Skippy and Newton walk the shelves and swat cards to the floor, and the visitor can pick
cards up and throw them, shake the room, turn on a laser pointer for the cats to chase, or tidy
up. A click opens the project. Every project also has its own page at mockup-q/<id>/.
Content comes from themed/live.json; project helpers are shared with render_p.py.
Static files (q.css, q.js, cat.js, matter.min.js, case.css, case.js) are copied from themed/q/.
"""
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = ROOT / 'mockup-q'
SRC = HERE / 'q'

_spec = importlib.util.spec_from_file_location('render_p', HERE / 'render_p.py')
P = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(P)
CASES, CASE, ROOMS, LINES = P.CASES, P.CASE, P.ROOMS, P.LINES
esc, qa, plain = P.esc, P.qa, P.plain

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DynaPuff:wdth,wght@75..100,400..700&family=Onest:wght@400..800&display=swap">')

# wall colours per area: three for the moving background, one for buttons
AREAS = [
    dict(key='best', name='Best of', col=['#2440ff', '#7a2cff', '#ff3d8b'], pop='#ffe14a'),
    dict(key='legal', name='Legal', col=['#00656e', '#0fbf7f', '#c8f53a'], pop='#ffe14a'),
    dict(key='business', name='Business', col=['#ff5a00', '#ff2e4d', '#ffc400'], pop='#19e0ff'),
    dict(key='creative', name='Creative', col=['#e6007a', '#7b2ff7', '#ff8a00'], pop='#b8ff3d'),
    dict(key='design', name='Design', col=['#ffb700', '#ff5fa2', '#19c8ff'], pop='#ffffff'),
    dict(key='research', name='Research', col=['#2a1fb8', '#00a8ff', '#3dffb5'], pop='#ff7ad9'),
]
# what each cat recommends when you pet it
CATS = [
    dict(key='simba', name='Simba', says='Simba prefers', picks=['songs', 'kittykart', 'catgpt', 'byzantium', 'ringstudio', 'friction']),
    dict(key='skippy', name='Skippy', says='Skippy would open', picks=['rsc', 'northfield', 'consultsites', 'agentforge-rust', 'blackbox', 'specimenroom']),
    dict(key='newton', name='Newton', says='Newton recommends', picks=['conflion-rust', 'winyourcase', 'goldengateboard', 'simbaos', 'vigilmark']),
]


def first_sentence(c):
    s = re.split(r'(?<=[.!?])\s+', c['lede'].strip())[0]
    return s


def card(c):
    sm = P.small_img(c)
    hd = 'assets/thumbs-hd/%s.jpg' % c['id']
    img = hd if P.exists(hd) else sm
    pic = ('<img src="../%s" alt="" loading="lazy" decoding="async" draggable="false">' % qa(img)) if img else \
        '<span class="t__blank" aria-hidden="true">%s</span>' % esc(plain(c['title'])[:1])
    return ('<a class="t" href="%s/" data-id="%s" data-area="%s"%s draggable="false"><span class="t__in">'
            '<span class="t__pic">%s</span><span class="t__name">%s</span></span></a>'
            ) % (c['id'], c['id'], c['room']['slug'], ' data-best="1"' if c.get('tier') == 'flagship' else '', pic, c['title'])


def home():
    data = {'areas': AREAS, 'cats': CATS, 'cases': {}}
    for c in CASES:
        big, alt = P.big_img(c)
        link = P.first_link(c)
        line = LINES.get(c['id'])
        data['cases'][c['id']] = {
            't': plain(c['title']), 's': plain(c['sub']),
            'l': plain(line) + '.' if line else plain(first_sentence(c)),
            'img': ('../' + big) if big else '',
            'tier': P.TIERS.get(c.get('tier') or '', ''),
            'area': plain(c['room']['short']),
            'go': [link[0], ('../' + link[1]) if link[2] else link[1]] if link else None,
        }
    n = len(CASES)
    counts = {'best': sum(1 for c in CASES if c.get('tier') == 'flagship')}
    for r in ROOMS:
        counts[r['slug']] = sum(1 for c in CASES if c['room'] is r)
    tabs = ''.join('<button type="button" class="tab" role="tab" data-area="%s" aria-selected="%s">%s <i>%d</i></button>'
                   % (a['key'], 'true' if a['key'] == 'best' else 'false', a['name'], counts[a['key']]) for a in AREAS)
    cards = '\n'.join(card(c) for c in CASES)
    mail = P.contact_mail()
    body = ('<a class="skip" href="#wall">Skip to the projects</a>\n'
            '<main class="room" id="room">\n<canvas class="room__bg" id="bg" aria-hidden="true"></canvas>\n'
            '<header class="top">\n'
            '<h1 class="top__h"><span>Myles Parslow</span> <span>makes things with AI.</span></h1>\n'
            '<p class="top__p">%d projects. Three cats. Nothing stays on the shelf for long.</p>\n'
            '<nav class="tabs" role="tablist" aria-label="Which shelf">%s</nav>\n'
            '<div class="toys"><button type="button" class="toy" id="laser" aria-pressed="false">Laser pointer</button>'
            '<button type="button" class="toy" id="shake">Shake the room</button>'
            '<button type="button" class="toy" id="tidy">Tidy up</button>'
            '<span class="toys__n" id="floorn" aria-live="polite"></span></div>\n'
            '</header>\n'
            '<section class="wall" id="wall" aria-label="Projects">\n%s\n</section>\n'
            '<div class="cats" id="cats" aria-hidden="true"></div>\n'
            '<div class="dot" id="dot" aria-hidden="true"></div>\n'
            '</main>\n'
            '<dialog class="peek" id="peek" aria-labelledby="peek-t"><form method="dialog"><button class="peek__x" aria-label="Close">Close</button></form>'
            '<div class="peek__pic"><img id="peek-img" alt=""></div><div class="peek__txt"><p class="peek__where" id="peek-w"></p>'
            '<h2 id="peek-t"></h2><p class="peek__s" id="peek-s"></p><p class="peek__l" id="peek-l"></p>'
            '<p class="peek__a"><a class="btn" id="peek-go" target="_blank" rel="noopener"></a><a class="btn btn--2" id="peek-more">How it was built</a></p></div></dialog>\n'
            '<footer class="foot"><p class="foot__t">Say hello.</p><a class="foot__m" href="mailto:%s">%s</a>'
            '<p class="foot__r"><a href="https://github.com/mylesparslow-collab">GitHub</a><a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a>'
            '<a href="../pets/">Meet the real cats</a><a href="../styles/index.html">Every version of this site</a></p>'
            '<p class="foot__f">Myles Parslow. Made with AI. The cats are Simba, Skippy and Newton. No projects were harmed.</p></footer>\n'
            ) % (n, tabs, cards, mail, mail)
    page = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<title>Myles Parslow makes things with AI</title>\n'
            '<meta name="description" content="%d projects by Myles Parslow on shelves that three cats keep clearing: software for law firms and businesses, AI tools, games, novels and research.">\n'
            '<meta name="robots" content="noindex">\n'
            '<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
            '%s\n<link rel="stylesheet" href="q.css">\n<script>document.documentElement.classList.add("js")</script>\n</head>\n<body>\n%s'
            '<script type="application/json" id="q-data">%s</script>\n<script src="matter.min.js" defer></script>\n<script src="cat.js" defer></script>\n<script src="q.js" defer></script>\n</body>\n</html>\n'
            ) % (n, FONTS, body, json.dumps(data, separators=(',', ':')).replace('</', '<\\/'))
    return page


def case_page(c):
    i = CASES.index(c)
    prev, nxt = CASES[i - 1], CASES[(i + 1) % len(CASES)]
    slug = c['room']['slug']
    where = [c['room']['title']]
    if c['group'] and c['group'].lower() != c['room']['title'].lower():
        where.append(c['group'])
    if c.get('tier') and not c['group'].lower().startswith('flagship'):
        where.append(P.TIERS[c['tier']])
    kick = [k for k in c['kickers'] if k and plain(k).lower() != c['group'].lower()]
    body = P.fix_body(c['body_html'], c['id'])
    if c['links_html']:
        body += P.fix_body(c['links_html'], c['id'])
    for x in P.EXTRAS.get(c['id'], []):
        body += '\n' + P.fix_body(re.sub(r'<p class="eyebrow">.*?</p>', '', x), c['id'])
    mail = P.contact_mail()
    bar = ('<header class="bar bar--case"><a class="back" href="../#%s">Back to the shelves</a>'
           '<a class="hello" href="#hello">Say hello</a></header>') % slug
    main = ('<main id="main"><article class="case" data-id="%s">\n<div class="perch" aria-hidden="true"></div>\n'
            '<header class="case__h">\n<p class="case__where">%s</p>\n'
            '<h1 class="case__t">%s</h1>\n<p class="case__sub">%s</p>\n<p class="case__lede">%s</p>\n%s</header>\n'
            '<div class="body">\n%s\n</div>\n%s\n'
            '<nav class="pn" aria-label="More projects">'
            '<a class="pn__a" href="../%s/"><span>Before this</span><b>%s</b></a>'
            '<a class="pn__a" href="../%s/"><span>After this</span><b>%s</b></a></nav>\n'
            '</article></main>'
            ) % (c['id'], ''.join('<span>%s</span>' % w for w in where), c['title'], c['sub'], c['lede'],
                 ('<p class="case__kick">%s</p>' % '<br>'.join(kick)) if kick else '',
                 body, P.ask_html(c), prev['id'], prev['title'], nxt['id'], nxt['title'])
    foot = ('<footer class="foot" id="hello"><p class="foot__t">Say hello.</p><a class="foot__mail" href="mailto:%s">%s</a>'
            '<p class="foot__row"><a href="../">All %d projects</a><a href="https://github.com/mylesparslow-collab">GitHub</a>'
            '<a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a><a href="../../pets/">Meet the real cats</a>'
            '<a href="../../styles/index.html">Every version of this site</a></p>'
            '<p class="foot__fine">Myles Parslow. Made with AI. The cats are Simba, Skippy and Newton.</p></footer>'
            ) % (mail, mail, len(CASES))
    return ('<!doctype html>\n<html lang="en" class="casepage a-%s">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>%s</title>\n'
            '<meta name="description" content="%s">\n<meta name="robots" content="noindex">\n'
            '<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml">'
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n%s\n<link rel="stylesheet" href="../case.css">\n'
            '<script>document.documentElement.classList.add("js")</script>\n</head>\n<body>\n'
            '<a class="skip" href="#main">Skip to the work</a>\n%s\n%s\n%s\n'
            '<script src="../cat.js" defer></script>\n<script src="../case.js" defer></script>\n</body>\n</html>\n'
            ) % (slug, esc('%s: %s | Myles Parslow' % (plain(c['title']), plain(c['sub']))), qa(plain(c['lede'])[:300]),
                 FONTS, bar, main, foot)


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    (OUT / 'index.html').write_text(home(), encoding='utf-8')
    for c in CASES:
        (OUT / c['id']).mkdir()
        (OUT / c['id'] / 'index.html').write_text(case_page(c), encoding='utf-8')
    for f in ('q.css', 'q.js', 'cat.js', 'matter.min.js', 'case.css', 'case.js'):
        shutil.copyfile(SRC / f, OUT / f)
    print('mockup-q: home with %d cards, %d project pages' % (len(CASES), len(CASES)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
