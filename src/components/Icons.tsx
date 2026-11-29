import { useId } from 'react'

/** TimeBridge's mark: two lined-up timelines and the Tide D where they meet.
 * The bars follow the text colour; the D uses the accent. Source: design/timebridge-logo-final. */
export function BridgeMark({ size = 20 }: { size?: number }) {
  const cut = useId()
  return (
    <svg height={size} width={Math.round((size * 684) / 510)} viewBox="170 258 684 510" aria-hidden="true">
      <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
        <rect width="1024" height="1024" fill="#fff" />
        <path d="M462 396 H512 A116 116 0 0 1 512 628 H462 Q396 628 396 562 V462 Q396 396 462 396 Z" fill="#000" />
      </mask>
      <g mask={`url(#${cut})`} fill="currentColor">
        <rect x="194" y="280" width="560" height="150" rx="75" />
        <rect x="270" y="594" width="560" height="150" rx="75" />
      </g>
      <path d="M462 430 H512 A82 82 0 0 1 512 594 H462 Q430 594 430 562 V462 Q430 430 462 430 Z" fill="var(--accent)" />
    </svg>
  )
}

/** Wraps the part of `text` that matches `query` in <mark> (Quiet: matches in ink weight 600). */
export function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim().toLowerCase()
  const at = q ? text.toLowerCase().indexOf(q) : -1
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  )
}
