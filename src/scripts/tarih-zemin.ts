export type Terrain = {
  width: number
  height: number
  pw: number
  ph: number
  padX: number
  padY: number
  ox: number
  oy: number
  sx: number
  sy: number
  relief: boolean
  detail: boolean
  land: number
  states: { path: number; color: string }[]
}

export function paintTerrain(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  { width, height, pw, ph, padX, padY, ox, oy, sx, sy, relief, land, states }: Terrain,
  paths: Path2D[],
  raster?: ImageBitmap | HTMLImageElement,
) {
  ctx.setTransform(pw / width, 0, 0, ph / height, (padX * pw) / width, (padY * ph) / height)
  ctx.fillStyle = relief ? "#d6ecf0" : "#e9ffff"
  ctx.fillRect(-padX, -padY, width, height)
  ctx.save()
  ctx.translate(ox, oy)
  ctx.scale(sx, sy)
  ctx.fillStyle = "#e9ffff"
  ctx.fillRect(-180, -90, 360, 180)
  ctx.lineJoin = "round"
  ctx.lineWidth = 1 / sx
  ctx.fillStyle = "#f0ede3"
  ctx.strokeStyle = "#7f9897"
  ctx.fill(paths[land], "evenodd")
  ctx.stroke(paths[land])
  if (states.length) {
    ctx.lineWidth = 0.8 / sx
    ctx.strokeStyle = "#5e635f"
    for (const s of states) {
      ctx.fillStyle = s.color
      ctx.fill(paths[s.path], "evenodd")
      ctx.stroke(paths[s.path])
    }
  }
  if (relief && raster) {
    ctx.globalCompositeOperation = "multiply"
    ctx.globalAlpha = 0.42
    const x = (-padX - ox) / sx,
      y = (-padY - oy) / sy
    const k = raster.width / 360
    ctx.drawImage(
      raster,
      (180 + x) * k,
      (90 + y) * k,
      (width / sx) * k,
      (height / sy) * k,
      x,
      y,
      width / sx,
      height / sy,
    )
    ctx.globalCompositeOperation = "source-over"
    ctx.globalAlpha = 1
  }
  ctx.beginPath()
  const step = sx > 24 ? 5 : sx > 9 ? 10 : 20
  for (let x = -180; x <= 180; x += step) {
    ctx.moveTo(x, -90)
    ctx.lineTo(x, 90)
  }
  for (let y = -80; y <= 80; y += step) {
    ctx.moveTo(-180, y)
    ctx.lineTo(180, y)
  }
  ctx.lineWidth = 0.65 / sx
  ctx.strokeStyle = "#37556323"
  ctx.stroke()
  ctx.restore()
}
