// Camera math and camera persistence for the component canvas.
// A camera maps world coordinates to screen coordinates:
// screen = world * zoom + (x, y).

export type Camera = { x: number; y: number; zoom: number }
export type Rect = { x: number; y: number; width: number; height: number }
export type Size = { width: number; height: number }
export type Point = { x: number; y: number }

export const MIN_ZOOM = 0.05
export const MAX_ZOOM = 4
export const DEFAULT_CAMERA: Camera = { x: 64, y: 64, zoom: 1 }

// The amount of content, in screen pixels, that always stays in view.
const VISIBLE_MARGIN = 96

export function clampZoom(zoom: number) {
  if (!Number.isFinite(zoom)) {
    return 1
  }

  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom))
}

export function isCamera(value: unknown): value is Camera {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const { x, y, zoom } = value as Record<string, unknown>

  return (
    typeof x === "number" &&
    typeof y === "number" &&
    typeof zoom === "number" &&
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    Number.isFinite(zoom) &&
    zoom > 0
  )
}

// Keeps the zoom in range and keeps part of the content in the viewport, so
// the view can never be lost completely.
export function clampCamera(
  camera: Camera,
  content: Rect | null,
  viewport: Size
): Camera {
  const zoom = clampZoom(camera.zoom)
  let x = Number.isFinite(camera.x) ? camera.x : DEFAULT_CAMERA.x
  let y = Number.isFinite(camera.y) ? camera.y : DEFAULT_CAMERA.y

  if (content && viewport.width > 0 && viewport.height > 0) {
    const marginX = Math.min(VISIBLE_MARGIN, viewport.width / 2)
    const marginY = Math.min(VISIBLE_MARGIN, viewport.height / 2)
    const minX = marginX - (content.x + content.width) * zoom
    const maxX = viewport.width - marginX - content.x * zoom
    const minY = marginY - (content.y + content.height) * zoom
    const maxY = viewport.height - marginY - content.y * zoom

    x = Math.min(maxX, Math.max(minX, x))
    y = Math.min(maxY, Math.max(minY, y))
  }

  return { x, y, zoom }
}

// Zooms by a factor and keeps the world point under `point` in place.
export function zoomAt(camera: Camera, factor: number, point: Point): Camera {
  const zoom = clampZoom(camera.zoom * factor)
  const scale = zoom / camera.zoom

  return {
    x: point.x - (point.x - camera.x) * scale,
    y: point.y - (point.y - camera.y) * scale,
    zoom,
  }
}

// Shows the whole rect in the viewport, centered. It never zooms in past
// `maxZoom`.
export function fitCamera(
  rect: Rect,
  viewport: Size,
  { padding = 64, maxZoom = 1 } = {}
): Camera {
  const width = Math.max(1, rect.width)
  const height = Math.max(1, rect.height)
  const zoom = clampZoom(
    Math.min(
      (viewport.width - padding * 2) / width,
      (viewport.height - padding * 2) / height,
      maxZoom
    )
  )

  return {
    x: (viewport.width - width * zoom) / 2 - rect.x * zoom,
    y: (viewport.height - height * zoom) / 2 - rect.y * zoom,
    zoom,
  }
}

export function screenToWorld(camera: Camera, point: Point): Point {
  return {
    x: (point.x - camera.x) / camera.zoom,
    y: (point.y - camera.y) / camera.zoom,
  }
}

// Persistence. Only the camera is saved, in a versioned record.
//
// Version 1: { "v": 1, "camera": { "x": number, "y": number, "zoom": number } }
//
// There are no older formats. A record in an unknown format is removed, and
// the canvas starts from its defaults.

export const CAMERA_STORAGE_KEY = "component-canvas:shadcn-vega-faiz:camera"
const CAMERA_STORAGE_VERSION = 1
const MAX_STORED_LENGTH = 256

function getStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function removeStoredCamera(storage: Storage) {
  try {
    storage.removeItem(CAMERA_STORAGE_KEY)
  } catch {
    // Storage is not available. Nothing to clean up.
  }
}

export function loadCamera(): Camera | null {
  const storage = getStorage()

  if (!storage) {
    return null
  }

  let raw: string | null

  try {
    raw = storage.getItem(CAMERA_STORAGE_KEY)
  } catch {
    return null
  }

  if (raw === null) {
    return null
  }

  if (raw.length > MAX_STORED_LENGTH) {
    removeStoredCamera(storage)
    return null
  }

  let parsed: unknown

  try {
    parsed = JSON.parse(raw)
  } catch {
    removeStoredCamera(storage)
    return null
  }

  if (
    typeof parsed === "object" &&
    parsed !== null &&
    (parsed as { v?: unknown }).v === CAMERA_STORAGE_VERSION &&
    isCamera((parsed as { camera?: unknown }).camera)
  ) {
    const { camera } = parsed as { camera: Camera }
    return { x: camera.x, y: camera.y, zoom: clampZoom(camera.zoom) }
  }

  removeStoredCamera(storage)
  return null
}

export function saveCamera(camera: Camera) {
  const storage = getStorage()

  if (!storage || !isCamera(camera)) {
    return
  }

  const record = {
    v: CAMERA_STORAGE_VERSION,
    camera: {
      x: Math.round(camera.x * 100) / 100,
      y: Math.round(camera.y * 100) / 100,
      zoom: Math.round(camera.zoom * 10000) / 10000,
    },
  }

  try {
    storage.setItem(CAMERA_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Storage is full or blocked. The camera then lasts only for this visit.
  }
}
