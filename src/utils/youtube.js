// Pulls the 11-char video ID out of any common YouTube URL shape, or
// passes through a bare ID if that's what was pasted.
export function extractYoutubeId(input) {
  if (!input) return ''
  const trimmed = input.trim()

  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ]
  for (const pattern of patterns) {
    const match = trimmed.match(pattern)
    if (match) return match[1]
  }

  if (/^[\w-]{11}$/.test(trimmed)) return trimmed
  return trimmed
}
