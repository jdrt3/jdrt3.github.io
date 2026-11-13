export function SunMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true" data-oid="9cc2ba6e59" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true">
      <circle cx="100" cy="100" r="33" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="13">
        <path d="M100 4V48M100 152V196M4 100H48M152 100H196" />
        <path d="M100 4V48M100 152V196M4 100H48M152 100H196" transform="rotate(30 100 100)" />
        <path d="M100 4V48M100 152V196M4 100H48M152 100H196" transform="rotate(60 100 100)" />
      </g>
    </svg>
  )
}
