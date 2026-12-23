/** Hand-drawn 24px stroke icons for the reader; no dependency on host icon sprite names. */
import React from 'react'

function Svg({ size = 16, strokeWidth = 1.75, children, fill = 'none', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconList(props) {
  return (
    <Svg {...props}>
      <path d="M8.5 6.5h11M8.5 12h11M8.5 17.5h11" />
      <circle cx="4.2" cy="6.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.2" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.2" cy="17.5" r="1" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function IconMinus(props) {
  return <Svg {...props}><path d="M5 12h14" /></Svg>
}

export function IconPlus(props) {
  return <Svg {...props}><path d="M12 5v14M5 12h14" /></Svg>
}

export function IconChevronDown(props) {
  return <Svg {...props}><path d="M6 9l6 6 6-6" /></Svg>
}

export function IconChevronUp(props) {
  return <Svg {...props}><path d="M6 15l6-6 6 6" /></Svg>
}

export function IconSearch(props) {
  return (
    <Svg {...props}>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="M15.5 15.5L20.5 20.5" />
    </Svg>
  )
}

export function IconHighlighter(props) {
  return (
    <Svg {...props}>
      <path d="M4 20l4.4-.9L19 8.5a2.05 2.05 0 0 0-2.9-2.9L5.5 16.2 4 20z" />
      <path d="M13.9 7.8l3.3 3.3M11 20h9" />
    </Svg>
  )
}

export function IconNote(props) {
  return (
    <Svg {...props}>
      <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9.5L16 20H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5z" />
      <path d="M15.5 20v-3.5a1 1 0 0 1 1-1H20M8 9h8M8 13h5" />
    </Svg>
  )
}

export function IconSparkles(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5l1.45 4.05L17.5 9l-4.05 1.45L12 14.5l-1.45-4.05L6.5 9l4.05-1.45L12 3.5z" />
      <path d="M18.5 14.5l.72 2.03 2.03.72-2.03.72-.72 2.03-.72-2.03-2.03-.72 2.03-.72.72-2.03zM5 15.5l.5 1.4 1.4.5-1.4.5L5 19.3l-.5-1.4-1.4-.5 1.4-.5.5-1.4z" />
    </Svg>
  )
}

export function IconClose(props) {
  return <Svg {...props}><path d="M6 6l12 12M18 6L6 18" /></Svg>
}

export function IconCheck(props) {
  return <Svg {...props}><path d="M5 12.6l4.2 4.2L19 7" /></Svg>
}

export function IconAlert(props) {
  return (
    <Svg {...props}>
      <path d="M12 4.2l9 15.3H3L12 4.2z" />
      <path d="M12 9.5v4.2M12 16.6h.01" />
    </Svg>
  )
}

export function IconCopy(props) {
  return (
    <Svg {...props}>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 8.5V6.7A1.7 1.7 0 0 0 13.8 5H6.7A1.7 1.7 0 0 0 5 6.7v7.1a1.7 1.7 0 0 0 1.7 1.7h1.8" />
    </Svg>
  )
}

export function IconTrash(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 7h15M9.5 7V4.8h5V7M7 7l.9 12.2h8.2L17 7" />
      <path d="M10.2 10.8v5M13.8 10.8v5" />
    </Svg>
  )
}

export function IconSend(props) {
  return (
    <Svg {...props}>
      <path d="M20.5 3.8L3.8 10.6l6.5 2.4 2.4 6.5 7.8-15.7z" />
      <path d="M10.3 13l4.4-4.4" />
    </Svg>
  )
}

export function IconRotateCcw(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 11.5a7.7 7.7 0 1 1 2.1 5.6" />
      <path d="M4.2 5.8v5.7h5.6" />
    </Svg>
  )
}

export function IconExport(props) {
  return (
    <Svg {...props}>
      <path d="M12 15.5V4.5M8 8l4-4 4 4" />
      <path d="M5 13.5v4A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5v-4" />
    </Svg>
  )
}

export function IconArrowUp(props) {
  return <Svg {...props}><path d="M12 19V5M6.5 10.5L12 5l5.5 5.5" /></Svg>
}

export function IconEye(props) {
  return (
    <Svg {...props}>
      <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.6" />
    </Svg>
  )
}
