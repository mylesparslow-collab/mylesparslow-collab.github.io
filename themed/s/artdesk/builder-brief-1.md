You are building one static page for Myles Parslow's portfolio site, as a new style option (Parslow Works). The design decisions are made; your job is to execute them exactly and well. Another builder is doing a different style in the same worktree at the same time: touch only your own files.

Repo (git worktree, branch claude/artdesk-portfolio-s): /Users/mylesparslow/portfolio-artdesk-s
Project folder: mockup-s   Format: landing
Write only these: mockup-s/index.html (generated), mockup-s/css/tokens.css, mockup-s/css/site.css, mockup-s/js/site.js, themed/render_s.py. Do not commit. Do not touch any other mockup, any shared file (styles.js, add_switcher.py, render_all.py, render_styles.py are already done), the live index.html or the room pages.

Read these first, in this order:
1. themed/s/artdesk/direction.md   the chosen direction: idea, hero, palette, type, data rules, every section, all copy
2. mockup-s/assets/manifest.json   the generated images: file, pixel size, role, edge_colour
3. themed/render_r.py   Hotel Parslow, a finished sibling style built from the same data. Copy it to themed/render_s.py and adapt it: keep its data handling (live.json reading, numbering, small_img picture lookup, no-picture handling, em dash replacement, add_switcher.run at the end), replace the markup and words with this direction's. Look at mockup-r/css/site.css for how the grid and cards were done, but this design must look like its own thing, not Hotel Parslow recoloured.
4. ~/.claude/skills/artdesk/references/formats.md   only the "landing" section
5. ~/.claude/skills/artdesk/references/builder-briefs.md   only "What the build must contain"
Look at mockup-s/assets/hero.jpg and themed/s/artdesk/directions.png before laying out the first viewport.

How the page is made: themed/render_s.py (python3, stdlib only, run as `python3 -I themed/render_s.py` from the repo root) reads themed/live.json and writes mockup-s/index.html in full. At the end it calls add_switcher.run('s') and prints how many projects it rendered and any without a picture. Links and pictures are relative to mockup-s/ (../legal/index.html#id, ../assets/thumbs/id.jpg); generated images are assets/<file>; css and js are css/... and js/....

Fonts: paste this at the top of css/tokens.css:
/* Archivo: google, Sans Serif, license OFL. Files in fonts/archivo/ */
@font-face{font-family:'Archivo';src:url('../fonts/archivo/Archivo-Italic_wdth_wght_.ttf') format('truetype');font-weight:100 900;font-style:italic;font-stretch:62% 125%;font-display:swap}
@font-face{font-family:'Archivo';src:url('../fonts/archivo/Archivo_wdth_wght_.ttf') format('truetype');font-weight:100 900;font-style:normal;font-stretch:62% 125%;font-display:swap}
/* URLs are relative to css/. Use url('fonts/archivo/...') if the rule sits in index.html. */

Tokens: --surface #E6DAC4, --ink #1E1A15, --accent #E0571E, --bench #2B251E, --rule color-mix(in srgb, var(--ink) 16%, transparent). Display Archivo 430, font-stretch 92%, tracking -0.04em, leading 0.9, size clamp(56px, 7.8vw, 124px). Title clamp(30px, 3vw, 44px) 470, stretch 92%. Body 17px/1.55. Labels 14px. One easing token --ease cubic-bezier(.2,.7,.2,1). 12-column grid, 40px inset at 1440, 24px gutter, named spans.

Hero: hero.jpg full bleed across the first viewport (object-fit cover, keep the tools on the right). The left ~42% of the photo is a plain tan plywood panel with no holes: the h1 sits there, left-aligned, its right edge stopping short of the first column of hanging tools; body line and the two actions under it, all clear of the tools at 1440x900. The facts strip sits directly under the photo on the surface colour, inside the first 900px if it fits, otherwise immediately after. At 390px wide: the photo as a band (about 44vh, object-position right so the tools show), then headline and body on the surface below; nothing overflows sideways.

Motion: one fade-and-rise reveal via IntersectionObserver (once per element), reduced motion honoured. Hover: exactly one rule that moves: the tool card picture lifts off its painted outline in 3D (perspective on the card, the picture translateZ about 14px with a slight rotateX/rotateY and a deeper shadow, so the orange outline shows behind it) while the card text stays flat beside it. Everything else on hover is colour or underline only. Card pictures use loading="lazy" except those in the first two screens, with width and height attributes set.

Rules you must not break:
- Nothing loads from another host. Fonts only from mockup-s/fonts. No other font-family names (the Style dropdown inherits).
- No blue, purple or periwinkle anywhere.
- At most two :hover rules that transform, animate, clip or filter (target: one).
- Use the copy in direction.md word for word. No em dashes. No filler phrases. No test counts. No failure language.
- Do not generate, download or edit images. If an image does not fit a slot, say so in your report.

When the page is written, check it from the repo root:
  python3 -I themed/render_s.py
  sh themed/s/shoot_s.sh round-1
  sh themed/s/lint_s.sh
Open themed/s/shots/round-1/shot-first.png, the crops and shot-mobile.png and look at them carefully. Note the shooter's tall captures can show reveal-animated sections as empty; that is a capture artefact if the elements are in the DOM with content. Fix what the lint reports and anything visibly broken (overlap, clipped text, an empty area, a missing image, text over a busy part of a photo), then shoot again into the same round. Do not redesign.

Report in under 15 lines: files written, projects rendered and any without a picture, lint result (line by line if anything fails), anything in direction.md you could not do and why.
