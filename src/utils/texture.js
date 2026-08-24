import * as THREE from 'three'

// Procedural stand-in "painting" texture so every frame reads as an actual
// piece of art rather than a flat color swatch. Swap for a real photo by
// passing an `imageUrl` into FramedArtwork instead of relying on this.
export function generateArtworkTexture({ palette, mode = 'painterly', seed = 1 }) {
  // Canvas is a browser-only API — during SSR this just isn't renderable yet;
  // callers should compute this client-side (useEffect, not useMemo) and
  // treat a null return as "not ready".
  if (typeof document === 'undefined') return null

  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const rand = mulberry32(seed)

  // base wash
  const bg = ctx.createLinearGradient(0, 0, size, size)
  bg.addColorStop(0, palette[0])
  bg.addColorStop(1, palette[1])
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)

  if (mode === 'painterly') {
    for (let i = 0; i < 7; i++) {
      const r = size * (0.15 + rand() * 0.35)
      const x = rand() * size
      const y = rand() * size
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
      const c = palette[2 + (i % (palette.length - 2))] || palette[1]
      grad.addColorStop(0, hexAlpha(c, 0.55))
      grad.addColorStop(1, hexAlpha(c, 0))
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
  } else if (mode === 'architectural') {
    ctx.strokeStyle = hexAlpha(palette[2] || '#ffffff', 0.5)
    ctx.lineWidth = 2
    const cols = 10
    for (let i = 0; i <= cols; i++) {
      const x = (i / cols) * size
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, size)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(0, size * 0.62)
    ctx.lineTo(size * 0.5, size * 0.2)
    ctx.lineTo(size, size * 0.62)
    ctx.lineTo(size, size)
    ctx.lineTo(0, size)
    ctx.closePath()
    ctx.fillStyle = hexAlpha(palette[3] || palette[1], 0.85)
    ctx.fill()
  } else if (mode === 'linework') {
    ctx.strokeStyle = hexAlpha(palette[2] || '#111111', 0.7)
    for (let i = 0; i < 40; i++) {
      ctx.lineWidth = 1 + rand() * 3
      ctx.beginPath()
      ctx.moveTo(rand() * size, rand() * size)
      ctx.bezierCurveTo(
        rand() * size, rand() * size,
        rand() * size, rand() * size,
        rand() * size, rand() * size,
      )
      ctx.stroke()
    }
  }

  // fine grain
  const grain = ctx.getImageData(0, 0, size, size)
  for (let i = 0; i < grain.data.length; i += 4) {
    const n = (rand() - 0.5) * 14
    grain.data[i] += n
    grain.data[i + 1] += n
    grain.data[i + 2] += n
  }
  ctx.putImageData(grain, 0, 0)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function hexAlpha(hex, alpha) {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
