// Strata — rock layers cut and polished, one stone per seed.
// Every random choice comes from $fx.rand, so a hash always gives the same stone.

const PALETTES = {
  Rhodochrosite: { paper: "#f4ece4", inks: ["#c2546a", "#e8a3a6", "#f6d7c9", "#9e3b52", "#fbefe6", "#d97c86"] },
  Malachite: { paper: "#e9eee6", inks: ["#0f4d3a", "#2f8a5f", "#7cc49a", "#0a2f24", "#b7e2c3", "#1d6b4a"] },
  "Tiger's Eye": { paper: "#f1e7d4", inks: ["#3b2414", "#b8782a", "#e0b25a", "#6e4420", "#1c120b", "#d39a3e"] },
  Sandstone: { paper: "#f5ebdd", inks: ["#b5532e", "#e2a06b", "#f0cfa3", "#8c3b22", "#d9794a", "#f7e3c8"] },
  "Basalt & Lichen": { paper: "#ecebe6", inks: ["#2a2a2a", "#55534f", "#8d8a83", "#c8c4b8", "#b9c23a", "#151515"] },
  Carnelian: { paper: "#f6eee6", inks: ["#a8321c", "#e06a3b", "#f3b58c", "#6f1e12", "#fbe2cf", "#c94a26"] },
}

const W = 2000
const H = 2500

const pick = arr => arr[Math.floor($fx.rand() * arr.length)]

// seeded value noise ---------------------------------------------------------
function makeNoise() {
  const p = new Uint8Array(512)
  const base = [...Array(256).keys()]
  for (let i = 255; i > 0; i--) {
    const j = Math.floor($fx.rand() * (i + 1))
    ;[base[i], base[j]] = [base[j], base[i]]
  }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255]
  const fade = t => t * t * (3 - 2 * t)
  const h = (x, y) => p[(p[x & 255] + y) & 255] / 255
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y)
    const xf = fade(x - xi), yf = fade(y - yi)
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
}

// traits: chosen once, at load ----------------------------------------------
const paletteName = pick(Object.keys(PALETTES))
const palette = PALETTES[paletteName]
const layerCount = 9 + Math.floor($fx.rand() * 22)
const fold = pick(["Flat", "Gentle", "Gentle", "Folded", "Folded", "Folded", "Contorted", "Contorted", "Contorted", "Contorted"])
const foldAmp = { Flat: 40, Gentle: 120, Folded: 260, Contorted: 420 }[fold]
const hasFault = $fx.rand() < 0.45
const lineWeight = pick(["Hairline", "Fine", "Coarse"])

$fx.features({
  Stone: paletteName,
  Layers: layerCount,
  Folding: fold,
  Fault: hasFault ? "Yes" : "No",
  Grain: lineWeight,
})

// the stone, as numbers, built once ----------------------------------------
const noise = makeNoise()
const freq = 0.0008 + $fx.rand() * 0.0012
const tilt = ($fx.rand() - 0.5) * 0.5
const fault = {
  x: W * (0.25 + $fx.rand() * 0.5),
  slope: ($fx.rand() - 0.5) * 1.2,
  slip: (80 + $fx.rand() * 260) * ($fx.rand() < 0.5 ? -1 : 1),
}

// band edges: uneven thicknesses that sum past the canvas so no gap shows
const edges = []
{
  const raw = []
  for (let i = 0; i < layerCount; i++) raw.push(0.2 + $fx.rand() ** 2 * 2.5)
  const total = raw.reduce((a, b) => a + b, 0)
  let y = -foldAmp - 200
  const span = H + 2 * foldAmp + 400
  edges.push(y)
  for (const r of raw) {
    y += (r / total) * span
    edges.push(y)
  }
}
const bandInks = []
for (let i = 0; i < layerCount; i++) {
  let ink
  do ink = pick(palette.inks)
  while (ink === bandInks[i - 1])
  bandInks.push(ink)
}
const lineGap = { Hairline: 2.2, Fine: 3.5, Coarse: 6 }[lineWeight]

function edgeY(i, x) {
  let y = edges[i] + tilt * (x - W / 2)
  y += (noise(x * freq, i * 0.15) - 0.5) * 2 * foldAmp
  y += (noise(x * freq * 4, 50 + i * 0.15) - 0.5) * foldAmp * 0.25
  return y
}


function drawBands(ctx) {
  // a local generator, so both halves and every redraw repeat the same marks
  let s = parseInt($fx.hash.slice(2, 10), 36) || 1
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const step = 12
  for (let i = 0; i < layerCount; i++) {
    const ink = bandInks[i]
    const top = [], bot = []
    for (let x = -step; x <= W + step; x += step) {
      top.push(edgeY(i, x))
      bot.push(edgeY(i + 1, x))
    }

    // solid band
    ctx.fillStyle = ink
    ctx.globalAlpha = 1
    ctx.beginPath()
    top.forEach((y, k) => {
      const x = -step + k * step
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
    })
    for (let k = bot.length - 1; k >= 0; k--) {
      const x = -step + k * step
      ctx.lineTo(x, bot[k])
    }
    ctx.closePath()
    ctx.fill()

    // laminations inside the band, lighter and darker strokes
    const thick = Math.max(...bot.map((b, k) => b - top[k]))
    const n = Math.floor(thick / lineGap)
    ctx.lineWidth = lineGap * 0.45
    for (let j = 1; j < n; j++) {
      const t = j / n
      ctx.strokeStyle = r() < 0.5 ? palette.paper : "#000"
      ctx.globalAlpha = 0.03 + r() * 0.12
      ctx.beginPath()
      for (let k = 0; k < top.length; k++) {
        const x = -step + k * step
        const y = top[k] + (bot[k] - top[k]) * t
        k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      ctx.stroke()
    }

    // a crisp line at each contact
    ctx.globalAlpha = 0.35
    ctx.strokeStyle = "#000"
    ctx.lineWidth = 1.5
    ctx.beginPath()
    top.forEach((y, k) => {
      const x = -step + k * step
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
    })
    ctx.stroke()
  }

}

// drawing --------------------------------------------------------------------
function draw() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H)
  const cw = Math.max(1, Math.floor(W * scale))
  const ch = Math.max(1, Math.floor(H * scale))

  let canvas = document.querySelector("canvas")
  if (!canvas) {
    canvas = document.createElement("canvas")
    document.body.appendChild(canvas)
  }
  canvas.width = cw * dpr
  canvas.height = ch * dpr
  canvas.style.width = cw + "px"
  canvas.style.height = ch + "px"

  const ctx = canvas.getContext("2d")
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0)
  document.body.style.background = palette.paper
  ctx.fillStyle = palette.paper
  ctx.fillRect(0, 0, W, H)

  // the fault: draw the stone twice, each half clipped, the right half slipped
  const fTop = fault.x + fault.slope * (-H / 2 - 600)
  const fBot = fault.x + fault.slope * (H / 2 + 600)
  const halves = hasFault
    ? [
        { poly: [[-50, -600], [fTop, -600], [fBot, H + 600], [-50, H + 600]], dy: 0 },
        { poly: [[fTop, -600], [W + 50, -600], [W + 50, H + 600], [fBot, H + 600]], dy: fault.slip },
      ]
    : [{ poly: null, dy: 0 }]
  for (const half of halves) {
    ctx.save()
    if (half.poly) {
      ctx.beginPath()
      half.poly.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.closePath()
      ctx.clip()
    }
    ctx.translate(0, half.dy)
    drawBands(ctx)
    ctx.restore()
  }

  // the fault plane itself
  if (hasFault) {
    ctx.globalAlpha = 0.6
    ctx.strokeStyle = "#000"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(fault.x + fault.slope * (0 - H / 2), 0)
    ctx.lineTo(fault.x + fault.slope * (H - H / 2), H)
    ctx.stroke()
  }

  // polish grain
  let g = parseInt($fx.hash.slice(10, 18), 36) || 7
  const r = () => ((g = (g * 16807) % 2147483647) / 2147483647)
  ctx.fillStyle = "#000"
  for (let k = 0; k < 40000; k++) {
    ctx.globalAlpha = r() * 0.08
    ctx.fillRect(r() * W, r() * H, 1.6, 1.6)
  }
  ctx.globalAlpha = 1
}

draw()
$fx.preview()
window.addEventListener("resize", draw)
