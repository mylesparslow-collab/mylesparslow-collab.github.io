"""Site search: one portable search box for any portfolio layout.

The component is three files and one tag, none tied to the Transit Map:
  assets/site/search-index.json  every project (built here from themed/live.json)
  assets/site/search.js          the behaviour (vanilla JS, no library)
  assets/site/search.css         its look (reads --ink/--paper/--ff if a page sets them)
  <div class="ssearch" data-site-search data-root="../"></div>   where the box goes

To use it in another layout: link search.css, add the div (data-root = path back to the
site root), and load search.js. Rebuild the index with build_index() whenever live.json
changes; render_i.py does this on every run.
"""
import html
import json
import os
import re

THUMB_DIRS = ('assets/thumbs-sm', 'assets/thumbs-hd')


def _plain(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()


def _thumb(root, it):
    t = (it.get('thumb') or '').replace('../', '')
    if not t:
        return ''
    base = os.path.basename(t)
    for d in THUMB_DIRS:
        if os.path.exists(os.path.join(root, d, base)):
            return '%s/%s' % (d, base)
    return t if os.path.exists(os.path.join(root, t)) else ''


def build_index(data, root, lines):
    """data = parsed live.json, lines = {slug: {'c': colour, 'fg': text colour}}."""
    out = []
    for r in data['rooms']:
        group = ''
        for it in r['items']:
            if it.get('kind') == 'group':
                m = re.search(r'gdiv__t">(.*?)</h2>', it.get('html', ''), re.S)
                group = _plain(m.group(1)) if m else ''
                continue
            if it.get('kind') != 'case':
                continue
            out.append({
                'id': it['id'],
                't': _plain(it.get('title')),
                's': _plain(it.get('sub')),
                'tags': [t for t in (_plain(k) for k in it.get('kickers', [])) if t],
                'g': group,
                'd': _plain(it.get('lede'))[:420],
                'tier': it.get('tier') or '',
                'line': _plain(r['short']),
                'l': r['letter'],
                'c': lines[r['slug']]['c'],
                'f': lines[r['slug']]['fg'],
                'u': '%s/index.html#%s' % (r['slug'], it['id']),
                'th': _thumb(root, it),
            })
    path = os.path.join(root, 'assets', 'site', 'search-index.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    return len(out)


def mount(up, n):
    """The search box markup. up = path from the page back to the site root."""
    return ('<div class="ssearch" data-site-search data-root="%s" role="search">'
            '<div class="ssearch__in"><label class="ssearch__lab" for="ssearch-q">Search all %d projects</label>'
            '<div class="ssearch__box"><svg class="ssearch__ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">'
            '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/>'
            '<path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
            '<input id="ssearch-q" class="ssearch__q" type="search" autocomplete="off" spellcheck="false" '
            'placeholder="Try &lsquo;deposition&rsquo;, &lsquo;Rust&rsquo;, &lsquo;cats&rsquo; or &lsquo;local model&rsquo;" '
            'role="combobox" aria-expanded="false" aria-controls="ssearch-list" aria-autocomplete="list">'
            '<kbd class="ssearch__k" aria-hidden="true">/</kbd></div>'
            '<div class="ssearch__pop" hidden><p class="ssearch__n" aria-live="polite"></p>'
            '<ul class="ssearch__list" id="ssearch-list" role="listbox" aria-label="Matching projects"></ul></div>'
            '</div></div>') % (up, n)


def head_links(up):
    return '<link rel="stylesheet" href="%sassets/site/search.css">\n' % up


def script(up):
    return '<script src="%sassets/site/search.js" defer></script>\n' % up
