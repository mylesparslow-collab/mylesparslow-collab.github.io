#!/usr/bin/env python3
"""Mockup U, "Selected work + the vault" (concept A from the Dec 2026 restructure thread).

    python3 -I themed/render_u.py          # preview at mockup-u/
    python3 -I themed/render_u.py --live   # THE LIVE SITE: index.html, work/<id>/, assets/u/

Since 2026-12-12 this is the live home page (Myles picked concept A). The old Transit Map
lives on at mockup-i/ (render_i.py); promote_i.py no longer publishes it.
Home page: a positioning headline, six Tier I projects (Conflion at double size), a Tier II
row, legal work grouped by firm function, and one searchable, filterable vault of every
project. Every project gets its own page at mockup-u/work/<id>/.
Content comes from themed/live.json via render_p.py's helpers. Static files come from
themed/u/ (u.css, u.js, body.css). The tiers and legal functions below are editorial
choices; Tier I was set by Myles on 2026-12-12.
"""
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
LIVE = '--live' in sys.argv
OUT = ROOT if LIVE else ROOT / 'mockup-u'
# R: from the home page to the site root. U: from the home page to u.css / u.js.
R_ = '' if LIVE else '../'
U_ = 'assets/u/' if LIVE else ''
SRC = HERE / 'u'

_spec = importlib.util.spec_from_file_location('render_p', HERE / 'render_p.py')
P = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(P)
esc, qa, plain = P.esc, P.qa, P.plain

# Kept off the site by standing decisions (trading; Ashkenazi Method).
HIDE = {'tradedesk', 'ashkenazi'}
CASES = [c for c in P.CASES if c['id'] not in HIDE]
CASE = {c['id']: c for c in CASES}

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap">')

AREAS = {
    'legal': dict(name='Legal technology', short='Legal', c='#f23c0d', f='#fff'),
    'business': dict(name='Business software', short='Business', c='#ffb800', f='#16130c'),
    'research': dict(name='AI and research', short='AI & research', c='#00a88a', f='#fff'),
    'creative': dict(name='Creative studio', short='Creative', c='#ff4fa3', f='#fff'),
    'design': dict(name='Design and 3D', short='Design', c='#2f6bff', f='#fff'),
}

# Tier I: what each one proves, in one line.
TIER1 = [
    ('conflion-rust', 'Enterprise software for a whole law firm, from conflicts and intake to billing, with an AI layer that suggests while a person decides.'),
    ('agentforge-rust', 'Local AI agent infrastructure: runs that survive a crash and replay step by step, an arena, evals and cost tracking, on Mac, Windows and Linux.'),
    ('friction', 'A body of thought, rebuilt from my own archive: 84 long essays in seven departments, from William Morris to conflicts of interest.'),
    ('muniproof', 'Rigour outside law: municipal bond analysis that ties every figure to the number the published documents printed.'),
    ('rsc', 'Software a real business runs on, built around one owner and a local AI model that never touches the books without approval.'),
    ('byzantium', 'Research made visual: 1,129 years of an empire on a mosaic atlas you can drag through, with 464 encyclopedia entries.'),
    ('visualpromptbook', 'A 544-page book made by AI models from three companies: 451 game-graphics techniques, each explained twice, with engine settings, prompts to copy and a picture rendered to show it.'),
]
TIER2 = ['winyourcase', 'simbaos', 'goldengateboard', 'fiscal', 'legaltoolssuite', 'specimenroom', 'blackbox',
         'mecfs', 'canon', 'ringstudio', 'songs', 'permitpostcards']

# Legal work by firm function. A project can sit in more than one.
FUNCTIONS = [
    ('firm', 'Firm management and infrastructure', ['conflion-rust', 'simbaos', 'firmfacts', 'matterdesk', 'parley']),
    ('ai', 'AI implementation and governance', ['goldengateboard', 'praxis', 'skippy', 'copilotkit', 'provenant']),
    ('risk', 'Conflicts, risk and compliance', ['conflion-rust', 'conflara-small-firm', 'partyfinder', 'interest-check', 'vigilmark', 'seedshield', 'clearform', 'crosswalk']),
    ('lit', 'Litigation', ['winyourcase', 'citationgate', 'lexatlas', 'motionmapper', 'treatmentcheck', 'witnessbreaker', 'jurylab',
                           'opposingcounsel', 'panel-prep', 'closed-session-watch', 'cadeadlines', 'legaltoolssuite', 'exposuremodeler']),
    ('deals', 'Transactions and deals', ['synthesis', 'snfdealdesk', 'dealdesk', 'closewell', 'stemma', 'contractcheck']),
    ('money', 'Finance and profitability', ['fiscal', 'guidelineguard', 'hourcatch', 'exposuremodeler', 'firmfacts', 'muniproof']),
    ('know', 'Knowledge and business development', ['marketingstudio', 'casewins', 'closedroom', 'recordroom', 'closed-session-watch', 'docket']),
    ('eval', 'Legal research and evaluation', ['bakeoff', 'halflife', 'zombie', 'lawaimemo', 'companionlegal', 'treatmentcheck']),
]
FN_OF = {}
for k, _, ids in FUNCTIONS:
    for i in ids:
        FN_OF.setdefault(i, []).append(k)


def check():
    names = [i for i, _ in TIER1] + TIER2 + [i for _, _, ids in FUNCTIONS for i in ids]
    missing = sorted(set(i for i in names if i not in CASE))
    if missing:
        sys.exit('render_u: unknown project ids: ' + ', '.join(missing))
    loose = [c['id'] for c in CASES if c['room']['slug'] == 'legal' and c['id'] not in FN_OF]
    if loose:
        sys.exit('render_u: legal projects with no function (add them to FUNCTIONS): ' + ', '.join(loose))


def tier(c):
    ids1 = [i for i, _ in TIER1]
    if c['id'] in ids1:
        return 'one'
    if c['id'] in TIER2:
        return 'two'
    return {'weekend': 'weekend', 'study': 'study'}.get(c.get('tier') or '', 'lab')


TIER_NAME = {'one': 'Defining work', 'two': 'Selected', 'lab': 'Lab', 'weekend': 'Weekend build', 'study': 'Study'}


def img(c, hd=False):
    big = 'assets/thumbs-hd/%s.jpg' % c['id']
    if hd and P.exists(big):
        return big
    return P.small_img(c) or (big if P.exists(big) else '')


def stats(c, n=3):
    out = []
    for a, b in re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>', c['body_html'], re.S):
        b = plain(b)
        if re.search(r'\d', b):
            out.append((plain(a), b))
    return out[:n]


def pic(c, up, hd=False, eager=False):
    i = img(c, hd)
    if i:
        return '<img src="%s%s" alt=""%s decoding="async">' % (up, qa(i), '' if eager else ' loading="lazy"')
    return '<span class="ph">%s</span>' % esc(plain(c['title']))


def area_style(c):
    a = AREAS[c['room']['slug']]
    return '--c:%s;--f:%s' % (a['c'], a['f'])


def hit_card(c, why, big=False, wide=False):
    st = stats(c, 3 if big or wide else 1)
    st_html = ''.join('<div><dd>%s</dd><dt>%s</dt></div>' % (esc(b), esc(a)) for a, b in st)
    return ('<a class="hit%s" href="work/%s/" style="%s">'
            '<span class="hit__pic">%s</span>'
            '<span class="hit__txt"><span class="hit__area">%s</span><b class="hit__t">%s</b>'
            '<span class="hit__s">%s</span><span class="hit__why">%s</span>%s'
            '<span class="hit__go">Read the case study</span></span></a>') % (
        ' hit--big' if big else ' hit--wide' if wide else '', c['id'], area_style(c), pic(c, R_, hd=True, eager=True),
        esc(AREAS[c['room']['slug']]['name']), c['title'], c['sub'], esc(why),
        ('<dl class="hit__st">%s</dl>' % st_html) if st_html else '')


def mini_card(c):
    return ('<a class="sel" href="work/%s/" style="%s"><span class="sel__pic">%s</span>'
            '<b>%s</b><span>%s</span></a>') % (c['id'], area_style(c), pic(c, R_), c['title'], c['sub'])


def home():
    n = len(CASES)
    n_legal = sum(1 for c in CASES if c['room']['slug'] == 'legal')
    # The big first card fills four cells of the three-column grid, so a list of 3n+1 cards leaves the last one alone
    # in its row: that card is drawn wide across the row (u.css .hit--wide).
    t1 = ''.join(hit_card(CASE[i], why, big=(k == 0), wide=(k == len(TIER1) - 1 and len(TIER1) % 3 == 1))
                 for k, (i, why) in enumerate(TIER1))
    t2 = ''.join(mini_card(CASE[i]) for i in TIER2)
    strip_ids = ['conflion-rust', 'byzantium', 'songs', 'ringstudio', 'agentforge-rust', 'specimenroom', 'kittykart', 'muniproof',
                 'northfield', 'friction', 'catgpt', 'winyourcase', 'strandfall', 'brinewake', 'rsc', 'blackbox', 'visualpromptbook']
    strip = ''.join('<a href="work/%s/" style="%s" tabindex="-1">%s</a>' % (i, area_style(CASE[i]), pic(CASE[i], R_, eager=True))
                    for i in strip_ids if i in CASE)
    fns = ''.join(('<button class="fn" type="button" data-fn="%s"><b>%s</b><span>%d projects</span>'
                   '<i>%s</i></button>') % (k, esc(name), len(ids), esc(', '.join(plain(CASE[i]['title']) for i in ids[:4])) + (' and more' if len(ids) > 4 else ''))
                  for k, name, ids in FUNCTIONS)
    area_counts = {k: sum(1 for c in CASES if c['room']['slug'] == k) for k in AREAS}
    data = [dict(id=c['id'], t=plain(c['title']), s=plain(c['sub']), l=plain(c['lede'])[:400],
                 k=[plain(x) for x in c['kickers'] if plain(x)], g=plain(c['group']), a=c['room']['slug'],
                 tier=tier(c), fn=FN_OF.get(c['id'], []), th=img(c)) for c in CASES]
    mail = P.contact_mail()
    body = '''
<header class="top">
  <a class="top__name" href="./">Myles Parslow</a>
  <nav class="top__nav" aria-label="Sections"><a href="#selected">Selected work</a><a href="#legal">Legal by function</a><a href="#vault">All %(n)d projects</a><a href="#about">About</a></nav>
</header>
<main id="main">
<section class="hero">
  <div class="hero__in">
    <p class="hero__k">%(n)d projects &middot; %(nl)d in legal technology</p>
    <h1 class="hero__h">Applied AI, legal technology and software design.</h1>
    <p class="hero__p">I work in legal administration and risk, and I bring my education, what I learn at work and the way I grew up into everything I make. The work spans firm-wide legal systems, private AI that runs on your own machines, tools for small businesses, original research, and a fair amount of play.</p>
    <p class="hero__cta"><a class="btn btn--ink" href="#selected">Explore selected work</a><a class="btn" href="#vault">Browse all %(n)d projects</a></p>
  </div>
  <div class="hero__strip" aria-hidden="true"><div class="hero__run">%(strip)s%(strip)s</div></div>
</section>

<section class="band" id="selected" aria-labelledby="h-sel">
  <div class="wrap">
    <h2 class="sec" id="h-sel">The defining work</h2>
    <p class="sec__p">Six projects that show what I can own end to end, from the first requirement to the tested system.</p>
    <div class="hits">%(t1)s</div>
    <h3 class="sub">Selected additional work</h3>
    <div class="sels">%(t2)s</div>
  </div>
</section>

<section class="band band--legal" id="legal" aria-labelledby="h-legal">
  <div class="wrap">
    <h2 class="sec" id="h-legal">Legal technology, by what a firm needs</h2>
    <p class="sec__p">%(nl)d legal projects, grouped by the part of the firm they serve. Pick one to see its projects in the vault below.</p>
    <div class="fns">%(fns)s</div>
  </div>
</section>

<section class="band band--vault" id="vault" aria-labelledby="h-vault">
  <div class="wrap">
    <h2 class="sec" id="h-vault">The vault: every project</h2>
    <div class="vbar">
      <label class="vbar__l" for="vq">Search by name, what it does, or how it was built</label>
      <input id="vq" class="vbar__q" type="search" autocomplete="off" spellcheck="false" placeholder="Try &lsquo;deposition&rsquo;, &lsquo;Rust&rsquo;, &lsquo;cats&rsquo; or &lsquo;local model&rsquo;">
      <div class="chips" id="v-area" role="group" aria-label="Area"></div>
      <div class="chips chips--fn" id="v-fn" role="group" aria-label="Legal function" hidden></div>
      <div class="chips" id="v-tier" role="group" aria-label="Tier"></div>
      <p class="vbar__n" id="v-n" aria-live="polite"></p>
    </div>
    <div class="grid" id="v-grid"></div>
    <p class="vmore">Prefer a different way in? <a href="%(r)smockup-i/">Ride the transit map</a> or <a href="%(r)smockup-q/">watch the cats knock projects off the shelves</a>.</p>
  </div>
</section>

<section class="band band--about" id="about" aria-labelledby="h-about">
  <div class="wrap about">
    <h2 class="sec" id="h-about">About</h2>
    <div class="about__cols">
      <p>I work in legal administrative and risk work. Each project here starts with what I bring to it: my education, what I learn on the job, how I grew up and what I read and care about. AI helps with the building, but the ideas, the judgment about what to make and how it should work, and the final say on when it is right are mine. I build with Claude, ChatGPT, Codex and models running on my own hardware, and every write-up says which AI did which part.</p>
      <p>Everything on this site is real, working work. Legal demos use fictional examples or identified public records. Ask me for a walkthrough of anything here.</p>
    </div>
  </div>
</section>
</main>
<footer class="foot" id="hello"><p class="foot__t">Say hello.</p><a class="foot__mail" href="mailto:%(mail)s">%(mail)s</a>
<p class="foot__row"><a href="https://github.com/mylesparslow-collab">GitHub</a><a href="https://mylesparslow.com/legal-portfolio/">Legal portfolio</a><a href="%(r)spets/">The cats</a><a href="%(r)sstyles/index.html">Every version of this site</a></p>
%(fine)s</footer>
''' % dict(r=R_, fine='' if LIVE else '<p class="foot__fine">Preview copy. The live site is at <a href="../">mylesparslow.com</a>.</p>', n=n, nl=n_legal, strip=strip, t1=t1, t2=t2, fns=fns, mail=mail)
    meta = dict(areas={k: dict(n=v['short'], c=v['c'], f=v['f'], count=area_counts[k]) for k, v in AREAS.items()},
                fns=[dict(k=k, n=name) for k, name, _ in FUNCTIONS], tiers=TIER_NAME, root=R_)
    return page('Myles Parslow: applied AI, legal technology and software design',
                'Selected work and a searchable archive of %d projects built with AI: legal technology, business software, local AI, research and creative work.' % n,
                U_, 'home', body,
                '<script id="v-data" type="application/json">%s</script>\n<script id="v-meta" type="application/json">%s</script>\n<script src="%su.js" defer></script>' % (
                    json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'),
                    json.dumps(meta, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), U_),
                ld={'@graph': [ME, {'@type': 'WebSite', '@id': SITE + '#site', 'url': SITE, 'name': 'Myles Parslow',
                                    'publisher': {'@id': SITE + '#me'}}]})


SITE = 'https://mylesparslow.com/'
ME = {'@type': 'Person', '@id': SITE + '#me', 'name': 'Myles Parslow', 'url': SITE,
      'description': 'Builds legal technology, business software and applied AI tools.',
      'knowsAbout': ['Legal technology', 'Applied AI', 'Software design', 'Conflicts of interest and law-firm risk'],
      'sameAs': ['https://github.com/mylesparslow-collab', 'https://mlpconsults.com/']}


def seo(title, desc, path, image, ld):
    """Live pages only: canonical, Open Graph and JSON-LD, so search engines and AI assistants can cite the page."""
    if not LIVE:
        return '<meta name="robots" content="noindex">\n'
    url = SITE + path
    out = ('<link rel="canonical" href="%s">\n<meta property="og:type" content="%s">\n<meta property="og:site_name" content="Myles Parslow">\n'
           '<meta property="og:title" content="%s">\n<meta property="og:description" content="%s">\n<meta property="og:url" content="%s">\n') % (
        url, 'article' if path else 'website', qa(title), qa(desc), url)
    if image:
        out += '<meta property="og:image" content="%s%s">\n<meta name="twitter:card" content="summary_large_image">\n' % (SITE, qa(image))
    if ld:
        out += '<script type="application/ld+json">%s</script>\n' % json.dumps(
            dict({'@context': 'https://schema.org'}, **ld), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return out


def page(title, desc, up, cls, body, tail, path='', image=None, ld=None):
    return ('<!doctype html>\n<html lang="en" class="%s">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>%s</title>\n'
            '<meta name="description" content="%s">\n%s'
            '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">'
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n%s\n<link rel="stylesheet" href="%su.css">\n</head>\n<body>\n'
            '<a class="skip" href="#main">Skip to the work</a>\n%s\n%s\n</body>\n</html>\n') % (
        cls, esc(title), qa(desc), seo(title, desc, path, image, ld), FONTS, up, body, tail)


def fix_body(b, cid):
    """render_p.fix_body targets mockup/<id>/; our pages sit at mockup-u/work/<id>/."""
    b = P.fix_body(b, cid)
    b = re.sub(r'((?:src|href|poster)=")\.\./\.\./', r'\1../../' + R_, b)
    return b


# Projects you read rather than run: a contact line instead of "Book a walkthrough".
READ = {'friction'}


def ask(c):
    if c['id'] not in READ:
        return P.ask_html(c)
    c2 = dict(c, tier=None)
    c2.setdefault('ask_body', 'Happy to talk about the essays, the record of interests, or how the journal was built and which AI did which part.')
    return P.ask_html(c2)


def case_page(c):
    same = [x for x in CASES if x['room']['slug'] == c['room']['slug']]
    i = same.index(c)
    prev, nxt = same[i - 1], same[(i + 1) % len(same)]
    a = AREAS[c['room']['slug']]
    t = tier(c)
    where = [a['name']]
    if c['group'] and not c['group'].lower().startswith('flagship') and c['group'].lower() != c['room']['title'].lower():
        where.append(plain(c['group']))
    fn = [name for k, name, _ in FUNCTIONS if k in FN_OF.get(c['id'], [])]
    body = fix_body(c['body_html'], c['id'])
    if c['links_html']:
        body += fix_body(c['links_html'], c['id'])
    for x in P.EXTRAS.get(c['id'], []):
        body += '\n' + fix_body(re.sub(r'<p class="eyebrow">.*?</p>', '', x), c['id'])
    why = dict(TIER1).get(c['id'])
    i_hd = img(c, hd=True)
    main = ('<main id="main"><article class="case" style="%s">\n<header class="case__h"><div class="case__in">\n'
            '<p class="case__where">%s%s</p>\n<h1 class="case__t">%s</h1>\n<p class="case__sub">%s</p>\n'
            '<p class="case__lede">%s</p>\n%s%s</div>%s</header>\n'
            '<div class="case__body"><div class="body">\n%s\n</div>\n%s\n'
            '<nav class="pn" aria-label="More %s projects">'
            '<a class="pn__a" href="../%s/"><span>Previous</span><b>%s</b></a>'
            '<a class="pn__a" href="../%s/"><span>Next</span><b>%s</b></a></nav></div>\n'
            '</article></main>') % (
        area_style(c), ''.join('<span>%s</span>' % esc(w) for w in where),
        ('<span class="tierchip t-%s">%s</span>' % (t, TIER_NAME[t])) if t in ('one', 'two') else '',
        c['title'], c['sub'], c['lede'],
        ('<p class="case__why"><b>Why it matters</b> %s</p>\n' % esc(why)) if why else '',
        ('<p class="case__fn">In the legal index under: %s</p>\n' % esc(' · '.join(fn))) if fn else '',
        ('<figure class="case__pic"><img src="../../%s%s" alt="" decoding="async"></figure>' % (R_, qa(i_hd))) if i_hd else '',
        body, ask(c), esc(a['short']), prev['id'], prev['title'], nxt['id'], nxt['title'])
    path = 'work/%s/' % c['id']
    ld = {'@type': 'CreativeWork', 'name': plain(c['title']), 'headline': plain(c['sub']), 'description': plain(c['lede']),
          'url': SITE + path, 'genre': a['name'], 'isPartOf': {'@id': SITE + '#site'},
          'author': {'@type': 'Person', '@id': SITE + '#me', 'name': 'Myles Parslow', 'url': SITE}}
    if i_hd:
        ld['image'] = SITE + i_hd
    mail = P.contact_mail()
    bar = ('<header class="top top--case"><a class="top__name" href="../../">Myles Parslow</a>'
           '<nav class="top__nav" aria-label="Sections"><a href="../../#selected">Selected work</a><a href="../../#vault">All projects</a><a href="#hello">Say hello</a></nav></header>')
    foot = ('<footer class="foot" id="hello"><p class="foot__t">Say hello.</p><a class="foot__mail" href="mailto:%s">%s</a>'
            '<p class="foot__row"><a href="../../#vault">All %d projects</a><a href="https://github.com/mylesparslow-collab">GitHub</a></p></footer>') % (mail, mail, len(CASES))
    return page('%s: %s | Myles Parslow' % (plain(c['title']), plain(c['sub'])), plain(c['lede'])[:300], '../../' + U_,
                'casepage', bar + '\n' + main + '\n' + foot, '<script src="../../%su.js" defer></script>' % U_,
                path=path, image=i_hd, ld=ld)


def redirects():
    """The old Transit Map area pages (/legal/ etc.) and their #<id> links keep working:
    a project anchor goes to its new page, anything else to the vault filtered to that area.
    The full Transit Map is still at mockup-i/."""
    for slug, a in AREAS.items():
        ids = [c['id'] for c in CASES if c['room']['slug'] == slug]
        dest = '../?area=%s#vault' % slug
        html = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>%s | Myles Parslow</title>\n'
                '<meta name="robots" content="noindex">\n<link rel="canonical" href="https://mylesparslow.com/?area=%s">\n'
                '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
                '<noscript><meta http-equiv="refresh" content="0; url=%s"></noscript>\n'
                '<script>(function(){var ids=%s,h=decodeURIComponent(location.hash.replace(/^#\\/?/,"")).split("/")[0];'
                'location.replace(ids.indexOf(h)>-1?"../work/"+h+"/":%s)})()</script>\n</head>\n<body>\n'
                '<p>%s projects have moved. <a href="%s">See them on the home page</a>, or '
                '<a href="../mockup-i/%s/">ride the old transit map</a>.</p>\n</body>\n</html>\n') % (
            esc(a['name']), slug, qa(dest), json.dumps(ids), json.dumps(dest), esc(a['name']), qa(dest), slug)
        (ROOT / slug / 'index.html').write_text(html, encoding='utf-8')


def index_files():
    """sitemap.xml and llms.txt for the live site: the home page and every project page."""
    urls = [SITE] + [SITE + 'work/%s/' % c['id'] for c in CASES]
    (ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + ''.join('  <url><loc>%s</loc></url>\n' % u for u in urls) + '</urlset>\n', encoding='utf-8')
    out = ['# Myles Parslow', '',
           '> Portfolio of %d projects by Myles Parslow, built with AI: legal technology, business software, local AI, '
           'research and creative work. Each page says what the project is, how it works and which AI did which part.' % len(CASES), '',
           'Myles works in legal administrative and risk work. He also runs MLP Consulting (https://mlpconsults.com/), '
           'which builds websites, workflows and AI setups for small businesses. Code: https://github.com/mylesparslow-collab', '',
           '## Defining work', '']
    out += ['- [%s](%swork/%s/): %s' % (plain(CASE[i]['title']), SITE, i, why) for i, why in TIER1]
    for slug, a in AREAS.items():
        out += ['', '## ' + a['name'], '']
        out += ['- [%s](%swork/%s/): %s' % (plain(c['title']), SITE, c['id'], plain(c['sub']))
                for c in CASES if c['room']['slug'] == slug]
    (ROOT / 'llms.txt').write_text('\n'.join(out) + '\n', encoding='utf-8')


def main():
    check()
    wipe = OUT / 'work' if LIVE else OUT
    if wipe.exists():
        shutil.rmtree(wipe)
    (OUT / 'work').mkdir(parents=True)
    (OUT / 'index.html').write_text(home(), encoding='utf-8')
    for c in CASES:
        d = OUT / 'work' / c['id']
        d.mkdir()
        (d / 'index.html').write_text(case_page(c), encoding='utf-8')
    ud = OUT / U_
    ud.mkdir(parents=True, exist_ok=True)
    (ud / 'u.css').write_text((SRC / 'u.css').read_text() + '\n' + (SRC / 'body.css').read_text(), encoding='utf-8')
    shutil.copyfile(SRC / 'u.js', ud / 'u.js')
    if LIVE:
        redirects()
        index_files()
    print(('live site' if LIVE else 'mockup-u') + ': home + %d project pages (%d hidden)' % (len(CASES), len(HIDE)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
