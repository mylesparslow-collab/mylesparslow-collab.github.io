You are building one static page for Myles Parslow's portfolio site, as a new style option (Radio Parslow). The design decisions are made; your job is to execute them exactly and well. Another builder is doing a different style in the same worktree at the same time: touch only your own files.

Repo (git worktree, branch claude/artdesk-portfolio-s): /Users/mylesparslow/portfolio-artdesk-s
Project folder: mockup-t   Format: landing
Write only these: mockup-t/index.html (generated), mockup-t/css/tokens.css, mockup-t/css/site.css, mockup-t/js/site.js, themed/render_t.py. Do not commit. Do not touch any other mockup, any shared file (styles.js, add_switcher.py, render_all.py, render_styles.py are already done), the live index.html or the room pages.

Read these first, in this order:
1. themed/t/artdesk/direction.md   the chosen direction: idea, hero, palette, type, data rules, every section, all copy
2. mockup-t/assets/manifest.json   the generated images: file, pixel size, role, edge_colour
3. themed/render_r.py   Hotel Parslow, a finished sibling style built from the same data. Copy it to themed/render_t.py and adapt it: keep its data handling (live.json reading, numbering, small_img picture lookup, no-picture handling, em dash replacement, add_switcher.run at the end), replace the markup and words with this direction's. Look at mockup-r/css/site.css for how the grid and cards were done, but this design must look like its own thing, not Hotel Parslow recoloured.
4. ~/.claude/skills/artdesk/references/formats.md   only the "landing" section
5. ~/.claude/skills/artdesk/references/builder-briefs.md   only "What the build must contain"
Look at mockup-t/assets/hero.jpg and themed/t/artdesk/directions.png before laying out the first viewport.

How the page is made: themed/render_t.py (python3, stdlib only, run as `python3 -I themed/render_t.py` from the repo root) reads themed/live.json and writes mockup-t/index.html in full. At the end it calls add_switcher.run('t') and prints how many projects it rendered and any without a picture. Links and pictures are relative to mockup-t/ (../legal/index.html#id, ../assets/thumbs/id.jpg); generated images are assets/<file>; css and js are css/... and js/....

Fonts: paste this at the top of css/tokens.css:
@font-face{font-family:'Bricolage Grotesque';src:url('../fonts/bricolage-grotesque/BricolageGrotesque_opsz_wdth_wght_.ttf') format('truetype');font-weight:200 800;font-style:normal;font-stretch:75% 100%;font-display:swap}

Tokens: --surface #1A1411, --ink #EDE3CF, --accent #F2A33A, --raised #241C17, --rule color-mix(in srgb, var(--ink) 14%, transparent). Display Bricolage Grotesque 360, font-stretch 88%, tracking -0.045em, leading 0.9, size clamp(58px, 8.4vw, 136px). Title clamp(30px, 3vw, 44px) 420, stretch 92%. Body 17px/1.6 weight 380. Labels 14px. Set color-scheme: dark. One easing token --ease cubic-bezier(.2,.7,.2,1). 12-column grid, 40px inset at 1440, 24px gutter, named spans.

Hero: hero.jpg full bleed across the first viewport (object-fit cover, keep the radio centred low). The upper ~45% of the photo is plain darkness: the h1 sits there across span 1 to 9, never over the lit dial glass; body line and the two actions at the left in the dark, clear of the radio at 1440x900. Directly under the photo comes the tuning dial set piece with the facts strip under its scale. At 390px wide: the photo as a band (about 44vh, radio visible), then headline and body on the surface below; the dial still works by touch and nothing overflows sideways.

Motion: one fade-and-rise reveal via IntersectionObserver (once per element), reduced motion honoured. Hover: exactly one rule that moves: the station card picture tilts slightly in 3D (perspective, rotateY about 6deg, translateZ) while the card text stays flat beside it. Everything else on hover is colour or underline only. Card pictures use loading="lazy" except those in the first two screens, with width and height attributes set.

Set piece: the tuning dial exactly as direction.md describes it. It is the one piece of JavaScript beyond the reveal: a real <input type=range> styled as the dial (cream ticks for all 100 stations, band segments in proportion, numbers every tenth station, the glowing amber needle), keyboard and touch native, aria-valuetext kept current, and the Now playing readout updating on input. render_t.py writes the station data as a JSON <script type="application/json"> block. Without JS the readout shows LW 101 and the range is hidden. Make it feel good to drag: needle moves instantly with the thumb; the readout picture swaps without layout shift.

Rules you must not break:
- Nothing loads from another host. Fonts only from mockup-t/fonts. No other font-family names (the Style dropdown inherits).
- No blue, purple or periwinkle anywhere.
- At most two :hover rules that transform, animate, clip or filter (target: one).
- Use the copy in direction.md word for word. No em dashes. No filler phrases. No test counts. No failure language.
- Do not generate, download or edit images. If an image does not fit a slot, say so in your report.

When the page is written, check it from the repo root:
  python3 -I themed/render_t.py
  sh themed/t/shoot_t.sh round-1
  sh themed/t/lint_t.sh
Open themed/t/shots/round-1/shot-first.png, the crops and shot-mobile.png and look at them carefully. Note the shooter's tall captures can show reveal-animated sections as empty; that is a capture artefact if the elements are in the DOM with content. Fix what the lint reports and anything visibly broken (overlap, clipped text, an empty area, a missing image, text over a busy part of a photo), then shoot again into the same round. Do not redesign.

Report in under 15 lines: files written, projects rendered and any without a picture, lint result (line by line if anything fails), anything in direction.md you could not do and why.
