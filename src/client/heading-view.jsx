/** Renders structured heading segments: plain text plus the host's typeset KaTeX formulas. */
import React, { memo } from 'react'
import { headingMathHtml } from './heading-model.js'

const cx = (...parts) => parts.filter(Boolean).join(' ')

function fallbackMath(segment) {
  const tex = String(segment.tex ?? '').replace(/\s+/g, ' ').trim()
  if (tex === '') return null
  const delimiter = segment.display === true ? '$$' : '$'
  return `${delimiter}${tex}${delimiter}`
}

/**
 * Render a heading model's segments. Visual output is hidden from assistive
 * technology because callers expose the plain `heading.text` label instead;
 * `srOnly` adds that label as visually hidden text where no aria-label applies.
 */
export const HeadingContent = memo(function HeadingContent({ heading, srOnly = false }) {
  if (!heading) return null
  const segments = Array.isArray(heading.segments) && heading.segments.length > 0
    ? heading.segments
    : [{ type: 'text', value: heading.text ?? '' }]
  return (
    <>
      <span className="bmr-heading-content" aria-hidden="true">
        {segments.map((segment, index) => {
          if (segment.type === 'text') {
            return segment.value === '' ? null : <React.Fragment key={index}>{segment.value}</React.Fragment>
          }
          const html = typeof segment.html === 'string' && segment.html !== ''
            ? segment.html
            : headingMathHtml(segment)
          if (html !== '') {
            return (
              <span
                key={index} className={cx('bmr-heading-math', segment.display === true && 'is-display')}
                data-bmr-heading-math=""
                dangerouslySetInnerHTML={{ __html: html }}
              />
            )
          }
          const fallback = fallbackMath(segment)
          return fallback === null ? null : <span key={index} className="bmr-heading-math is-fallback">{fallback}</span>
        })}
      </span>
      {srOnly && heading.text ? <span className="bmr-sr-only">{heading.text}</span> : null}
    </>
  )
})
