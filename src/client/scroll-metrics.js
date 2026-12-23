/** Pure geometry math for the reader's scroll HUD. */

/** Clamp a raw scroll position to a 0..1 reading-progress ratio. */
export function scrollProgress(scrollTop, scrollHeight, clientHeight) {
  const maximum = Math.max(0, scrollHeight - clientHeight)
  if (!(maximum > 0) || !Number.isFinite(scrollTop)) return 0
  return Math.min(1, Math.max(0, scrollTop / maximum))
}

/** Integer percent for the progress bar: React state changes at most 101 times per document. */
export function progressPercent(ratio) {
  if (!Number.isFinite(ratio)) return 0
  return Math.round(Math.min(1, Math.max(0, ratio)) * 100)
}

/**
 * Find the last heading at or above the reading threshold in a sorted list of
 * scroll-content offsets. Offsets are cached between scroll frames, so the hot
 * path is a binary search with no layout reads.
 * @param {readonly number[]} offsets - heading top edges relative to scroll content.
 * @param {number} scrollTop - current scroller offset.
 * @param {number} threshold - pixels below the scroller's top edge counted as active.
 * @returns {number} index into offsets, or -1 before the first heading.
 */
export function findActiveHeading(offsets, scrollTop, threshold = 74) {
  if (!Array.isArray(offsets) || offsets.length === 0) return -1
  const line = scrollTop + threshold
  let low = 0
  let high = offsets.length - 1
  let found = -1
  while (low <= high) {
    const middle = (low + high) >> 1
    if (offsets[middle] <= line) { found = middle; low = middle + 1 }
    else high = middle - 1
  }
  return found
}

/**
 * Convert each heading's viewport rect into a scroll-content offset. The
 * caller measures all rects in one layout read, then scrolling never touches
 * the layout again until the content or viewport actually changes.
 * @param {{top:number}[]} rects - heading rects, in document order.
 * @param {number} scrollerTop - scroller viewport top.
 * @param {number} scrollTop - scroller scroll offset.
 * @returns {number[]} sorted offsets (non-decreasing).
 */
export function offsetsFromRects(rects, scrollerTop, scrollTop) {
  const offsets = []
  for (const rect of rects) offsets.push(rect.top - scrollerTop + scrollTop)
  return offsets
}
