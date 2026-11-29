import type { NextRequest } from 'next/server'
import { toFigma } from '@/lib/tools/figma'
import { badRequest, json, options, readJson, trackToolCall } from '@/lib/tools/http'
import { LIMITS } from '@/lib/tools/limits'

/**
 * Figma export (D47): DTCG token files as the files Figma's own variable import reads.
 *   GET  /api/figma?files=<JSON: { "<file name>": <DTCG JSON> }>&rem=16&base_mode=Light
 *   POST /api/figma { files: { "color.json": {...}, "color.dark.json": {...}, "palette.json": {...} }, rem?, base_mode? }
 * File names carry modes, as for the validator. Returns { collections, files, not_carried, converted, errors, summary }:
 * save each file, then in Figma drag each collection's files into a new collection (one mode per file).
 */
const EXAMPLE = `/api/figma?files=${encodeURIComponent(JSON.stringify({
  'palette.json': { palette: { blue: { '600': { $type: 'color', $value: '#1F5FD1' } } } },
  'color.json': { color: { primary: { $type: 'color', $value: '{palette.blue.600}' } } },
}))}`

function respond(request: Request, filesRaw: unknown, remRaw: unknown, baseModeRaw: unknown, bodyId?: unknown) {
  const fail = (error: string) => {
    trackToolCall(request, 'figma', { c: bodyId, status: 400, error })
    return badRequest(error, EXAMPLE)
  }
  let files = filesRaw
  if (typeof files === 'string') {
    try {
      files = JSON.parse(files)
    } catch {
      return fail('"files" must be JSON: an object of file name to token file, such as {"color.json": {...}}.')
    }
  }
  if (!files || typeof files !== 'object' || Array.isArray(files)) return fail('Send "files": an object of file name to token file, such as {"palette.json": {...}, "color.json": {...}, "color.dark.json": {...}}.')
  const entries = Object.entries(files as Record<string, unknown>)
  if (entries.length === 0) return fail('Send at least one token file.')
  if (entries.length > LIMITS.figma.files) return fail(`At most ${LIMITS.figma.files} files per request.`)
  if (JSON.stringify(files).length > LIMITS.figma.total_kb * 1024) return fail(`At most ${LIMITS.figma.total_kb} KB of token files per request.`)
  let remPx: number | undefined
  if (remRaw !== undefined && remRaw !== null && remRaw !== '') {
    remPx = Number(remRaw)
    if (!Number.isFinite(remPx) || remPx < 1 || remPx > 64) return fail('"rem" is the pixels per rem, a number from 1 to 64 (default 16).')
  }
  let baseMode: string | undefined
  if (baseModeRaw !== undefined && baseModeRaw !== null && baseModeRaw !== '') {
    if (typeof baseModeRaw !== 'string' || !/^[\w -]{1,40}$/.test(baseModeRaw)) return fail('"base_mode" names the default theme\'s mode, such as "Light" (letters, numbers, spaces, hyphens).')
    baseMode = baseModeRaw
  }
  const result = toFigma(files as Record<string, unknown>, { remPx, baseMode })
  trackToolCall(request, 'figma', { c: bodyId, status: 200, items: entries.length, ...result.summary })
  return json(result)
}

export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams
  return respond(request, q.get('files') ?? undefined, q.get('rem') ?? undefined, q.get('base_mode') ?? undefined)
}

export async function POST(request: NextRequest) {
  const body = await readJson(request)
  const b = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}
  return respond(request, b.files, b.rem, b.base_mode, b.c)
}

export const OPTIONS = options
