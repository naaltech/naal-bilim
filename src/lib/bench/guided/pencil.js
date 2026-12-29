// Saydam yüzeylere çizimden sonra uygulanır. Taneciklerin yeri kareler arasında sabittir.
export function pencilTexture(context) {
  const tile = document.createElement("canvas")
  tile.width = tile.height = 192
  const c = tile.getContext("2d")
  let seed = 141
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let i = 0; i < 6500; i++) {
    const x = random() * 192,
      y = random() * 192
    c.strokeStyle = i % 3 ? "rgba(255,255,255,.55)" : "rgba(38,56,73,.28)"
    c.lineWidth = 0.45 + random() * 0.95
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x + random() * 2.3, y - random() * 2.7)
    c.stroke()
  }
  return context.createPattern(tile, "repeat")
}

const pigments = {
  "#ffd24a": "#905020",
  "#7ff0c0": "#08654f",
  "#ffb98a": "#a04e23",
  "#ff9d7a": "#a04020",
  "#9fd8ff": "#26568b",
  "#57e0ff": "#216282",
  "#ff6a2b": "#ad4626",
  "#ffcf6a": "#86531b",
  "#ff8a3d": "#a04622",
}
export function ink(color) {
  if (typeof color !== "string" || !color.startsWith("#")) return "#304756"
  if (pigments[color]) return pigments[color]
  const hex = color.length === 4 ? color.slice(1).replace(/./g, "$&$&") : color.slice(1, 7)
  const n = parseInt(hex, 16)
  return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 > 135 ? "#304756" : color
}

// Camın bombesini izleyen aralıklı tarama.
export function hatchGlass(ctx, shape, x, y) {
  ctx.save()
  ctx.lineWidth = 0.78
  for (const side of [-1, 1]) {
    ctx.strokeStyle = side === 1 ? "rgba(42,75,95,.50)" : "rgba(62,106,132,.28)"
    ctx.beginPath()
    for (let i = 5; i < shape.h - 3; i += 3.4) {
      const r = shape.r(i / shape.h)
      const d = Math.min(11, r * (side === 1 ? 0.27 : 0.15)) * (0.83 + 0.16 * Math.sin(i * 17))
      const dy = d * 0.74
      const next = shape.r(Math.min(1, (i + dy) / shape.h))
      ctx.moveTo(x + side * (r - 2), y - i)
      ctx.lineTo(x + side * (next - 2 - d), y - i - dy)
    }
    ctx.stroke()
  }
  ctx.restore()
}
