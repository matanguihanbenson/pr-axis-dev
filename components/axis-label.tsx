// A miniature of the banner's three plates. The central bearing also
// connects the last and first frames of the CRM tour.
export function AxisAccent() {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 21h20M59 21h20M40 1v39" opacity=".38" />
      <path d="M8 18.5v5m64-5v5M17 21h6m34 0h6" opacity=".72" />
      <circle cx="14" cy="21" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="66" cy="21" r="1.45" fill="currentColor" stroke="none" />
      {[12, 6, 0].map((offset, i) => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <path
            d="M24 15Q22 14 24 13L38 6Q40 5 42 6L56 13Q58 14 56 15L42 22Q40 23 38 22Z"
            fill="var(--panel)"
          />
          <path
            d="M24 15 38 22Q40 23 42 22L56 15"
            strokeWidth="1.75"
            opacity={i === 2 ? 1 : 0.68}
          />
          <path
            d="M24 14 40 6 56 14 40 22Z"
            fill="currentColor"
            stroke="none"
            opacity={0.08 + i * 0.09}
          />
        </g>
      ))}
      <ellipse cx="40" cy="14" rx="8" ry="4.3" strokeOpacity=".64" />
      <path d="M40 2v12" />
      <circle cx="40" cy="14" r="3.4" className="axis-pivot" />
      <circle cx="40" cy="2" r="1.45" fill="currentColor" stroke="none" />
    </g>
  );
}
export function AxisLabel({ children, id }: { children: string; id?: string }) {
  return (
    <p className="kicker" id={id}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 80 42"
        width="64"
        height="34"
      >
        <AxisAccent />
      </svg>
      {children}
    </p>
  );
}
