You are building one static page for Myles Parslow's portfolio site, as a new style option. The design decisions are made; your job is to execute them exactly.

Repo (git worktree, branch claude/artdesk-portfolio): /Users/mylesparslow/portfolio-artdesk
Project folder: /Users/mylesparslow/portfolio-artdesk/mockup-r   Format: landing
Write only these: mockup-r/index.html (generated), mockup-r/css/tokens.css, mockup-r/css/site.css, mockup-r/js/site.js, themed/render_r.py, and the small edits to shared files listed at the end. Do not commit. Do not touch any other mockup, the live index.html or the room pages.

Read these first, in this order:
1. mockup-r/artdesk/direction.md   the chosen direction: idea, hero, palette, type, data rules, every section, all copy
2. mockup-r/assets/manifest.json   the generated images: file, pixel size, role, edge_colour
3. ~/.claude/skills/artdesk/references/formats.md   only the "landing" section
4. ~/.claude/skills/artdesk/references/builder-briefs.md   only "What the build must contain"
5. themed/live.json (big; read it with python, not whole): home.routes, home.rules_html, home.tools_html, rooms[*].items
6. themed/render_p.py lines 120-200: copy its small_img() / images() logic for the room pictures
Look at mockup-r/assets/hero.jpg and mockup-r/artdesk/directions.png (column A) before laying out the first viewport. The plaster wall on the left of hero.jpg is where the headline goes.

How the page is made: themed/render_r.py (python3, stdlib only, run as `python3 -I themed/render_r.py` from the repo root) reads themed/live.json and writes mockup-r/index.html in full: static markup for nav, hero, directory, statement, desk, house rules, staff, archive, footer, plus the generated tours and the five floors with all 100 room cards. Keep the markup template inside render_r.py. At the end it calls add_switcher.run('r') (import from themed/add_switcher.py) and prints how many rooms it rendered and any room without a picture. Links and pictures are relative to mockup-r/ (../legal/index.html#id, ../assets/thumbs/id.jpg); generated images are assets/<file> inside mockup-r; css and js are css/... and js/....

Fonts are in mockup-r/fonts/newsreader/. Paste this at the top of css/tokens.css (only Newsreader is used; ignore the other two font folders):
/* Newsreader: google, Serif, license OFL. Files in fonts/newsreader/ */
@font-face{font-family:'Newsreader';src:url('../fonts/newsreader/Newsreader-Italic_opsz_wght_.ttf') format('truetype');font-weight:200 800;font-style:italic;font-display:swap}
@font-face{font-family:'Newsreader';src:url('../fonts/newsreader/Newsreader_opsz_wght_.ttf') format('truetype');font-weight:200 800;font-style:normal;font-display:swap}
/* URLs are relative to css/. Use url('fonts/newsreader/...') if the rule sits in index.html. */

Tokens (exact): --surface #EFE8DC, --ink #22180F, --accent #A8792B, --walnut #2A1D13, --rule color-mix(in srgb, var(--ink) 16%, transparent). Display Newsreader 370, tracking -0.03em, leading 0.92, size clamp(54px, 7.4vw, 118px). Title clamp(30px, 3vw, 44px) 400. Body 18px/1.55. Labels 14px. One easing token --ease cubic-bezier(.2,.7,.2,1). 12-column grid, 40px inset at 1440, 24px gutter, named spans.

Hero, in one paragraph: hero.jpg full bleed across the first viewport (object-fit cover, keep the board on the right). The h1 sits on the plaster wall at the left, its right edge just short of the board's carved frame; body line and the two actions under it; at 1440x900 the h1, body and buttons must all clear the board. The facts strip sits directly under the photo on the surface colour, inside the first 900px if it fits, otherwise immediately after. At 390px wide: show the photo as a band (about 46vh, object-position right so the keys show), then the headline and body on the surface below; nothing overflows sideways.

Motion: one fade-and-rise reveal via IntersectionObserver (once per element), reduced motion honoured. Hover: exactly one rule that moves: the room card picture tilts slightly in 3D (perspective, rotateY about 6deg, translateZ) while the card text stays flat beside it; everything else on hover is colour or underline only. Room card pictures use loading="lazy" except those in the first two screens, with width and height attributes set.

Edits to shared files (keep them minimal, match the surrounding style):
- assets/site/styles.js: add { k: 'r', name: 'Hotel Parslow', base: '/mockup-r/' } to V right after Transit Map; add r: ['.nav__style', 'append'] to MOUNT; this style has no room pages, so in target(), for v.k === 'r' return v.base + 'index.html' + (location.hash || (room() ? '#floor-' + room() : '')); add a small '.ss--r{font-size:14px}' rule.
- themed/add_switcher.py: add 'r' to the DIRS key string.
- themed/render_all.py: add 'render_r' to STEPS after 'render_q'.
- themed/render_styles.py: add a VERSIONS entry for r at the top (same shape as q): name 'Hotel Parslow', date 'Dec 2026', href '../mockup-r/index.html', family 'Hotel front desk', line 'Five floors and a hundred rooms: every area of the site is a floor, every build a numbered room with its key on the board, and the desk keeps three short tours.', knobs ground 'Plaster cream, walnut and brass', type 'Newsreader', layout 'A key board, a lobby directory, then the floors room by room', motion 'Room pictures tilt in 3D under the pointer', signature 'Room 101 to room 526'. Do not run render_styles.py (the archive screenshot is added later).

Rules you must not break:
- Nothing loads from another host. Fonts only from mockup-r/fonts. No other font-family names (the Style dropdown inherits).
- Accent is #A8792B; no blue, purple or periwinkle anywhere.
- At most two :hover rules that transform, animate, clip or filter (target: one).
- Use the copy in direction.md word for word. No em dashes. No filler phrases. No test counts.
- Do not generate, download or edit images. If an image does not fit a slot, say so in your report.

When the page is written, check it from the repo root:
  python3 -I themed/render_r.py
  sh themed/r/shoot_r.sh round-1
  python3 ~/.claude/skills/artdesk/scripts/lint_design.py mockup-r
Open mockup-r/shots/round-1/shot-first.png, shot-crop-1.png and shot-mobile.png and look at them. Fix what the lint reports and anything visibly broken (overlap, clipped text, an empty area, a missing image), then shoot again into the same round. Do not redesign.

Report in under 15 lines: files written, rooms rendered and any without a picture, lint result line by line if anything fails, anything in direction.md you could not do and why.
