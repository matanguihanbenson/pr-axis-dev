// The three tracks end at the centres of the service illustrations.
export function LightPath() {
  return (
    <svg
      className="light-path"
      viewBox="0 0 1200 80"
      aria-hidden="true"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <path
          id="distribution"
          d="M600 5V19Q600 37 580 37H228Q193 37 193 69M600 5V69M600 5V19Q600 37 620 37H972Q1007 37 1007 69"
          pathLength="1"
        />
      </defs>
      <use href="#distribution" stroke="var(--edge)" />
      <use
        className="trace"
        href="#distribution"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray=".05 1"
      />
      {[193, 600, 1007].map((x) => (
        <g key={x}>
          <circle cx={x} cy="69" r="6" stroke="var(--edge)" fill="var(--ink)" />
          <circle cx={x} cy="69" r="2.5" fill="var(--accent)" />
        </g>
      ))}
      <path d="M593 6H607M600 0V12" stroke="var(--accent)" />
    </svg>
  );
}
