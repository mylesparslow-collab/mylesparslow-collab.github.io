# Critique, round 1 (shots/round-1, checked again in a browser at 1024 and in shots/final)

scores: 1 idea 5 (x3) · 2 hero 4 (x3) · 3 images 5 (x3) · 4 type 4 (x2) · 5 palette 5 (x2) · 6 depth 4 (x2) · 7 copy 4 (x2) · 8 finish 4 (x1) = 80/90
lint: PASS on every rule.
hard rules: none broken. One hover that moves (the card picture tilts in 3D beside flat text). No image over text.

worst three:
1. Hero reads a little like a left-right split; the board edge and the h1 touch but do not overlap. Left as is: overlapping the board would put type over a busy photo.
2. Nine rooms have no image anywhere on the site (text-only write-ups); they showed an empty tinted box.
3. Lobby note claimed rooms are "listed A to Z on each floor"; they are listed in floor order.

tidy: no-picture rooms get a walnut door panel reading "Read the write-up" (render_r.py card(), site.css .card__door).
tidy: removed the untrue A to Z sentence from the lobby note.
keep: the key board hero, the walnut lobby directory, the fob room numbers, the five floor photographs, the house rules.
Stop: total 80 >= 72, nothing under 3, lint passes.
