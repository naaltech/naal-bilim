import { paintTerrain, type Terrain } from "./tarih-zemin"

const surface = new OffscreenCanvas(1, 1)
const ctx = surface.getContext("2d", { alpha: false })
if (!ctx) throw Error("OffscreenCanvas 2D")
const paths: Path2D[] = []
let relief: ImageBitmap | undefined
let detail: ImageBitmap | undefined
let requested = false

async function loadRelief(file: string) {
  const response = await fetch("/tarih-veri/" + file + ".webp")
  if (!response.ok) return
  const bitmap = await createImageBitmap(await response.blob())
  if (file === "relief") detail = bitmap
  else relief = bitmap
  self.postMessage(null)
}
// Rölyef ağdan alınamazsa siyasi harita yine kullanılabilir.
loadRelief("relief-4096").catch(() => {})

self.onmessage = ({ data }: MessageEvent<{ terrain: Terrain; shapes: string[] }>) => {
  const { terrain, shapes } = data
  for (const d of shapes) paths.push(new Path2D(d))
  if (terrain.relief && terrain.detail && !requested) {
    requested = true
    loadRelief("relief").catch(() => {})
  }
  if (surface.width !== terrain.pw) surface.width = terrain.pw
  if (surface.height !== terrain.ph) surface.height = terrain.ph
  paintTerrain(ctx, terrain, paths, terrain.detail && detail ? detail : relief)
  const bitmap = surface.transferToImageBitmap()
  self.postMessage(bitmap, { transfer: [bitmap] })
}
