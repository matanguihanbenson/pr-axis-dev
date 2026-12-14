// A bundle of paths converges at the blue node, then spreads out again.
export function Signal() {
  return (
    <svg
      className="signal"
      aria-hidden="true"
      viewBox="0 0 720 230"
      fill="none"
    >
      <defs>
        <linearGradient id="strand">
          <stop stopColor="var(--accent)" stopOpacity="0" />
          <stop offset=".29" stopColor="var(--accent)" stopOpacity=".68" />
          <stop offset=".55" stopColor="var(--paper)" />
          <stop offset=".72" stopColor="var(--accent)" stopOpacity=".7" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="signal-light">
          <stop stopColor="var(--paper)" />
          <stop offset=".14" stopColor="var(--accent)" stopOpacity=".68" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M10 114H710M360 2V228"
        opacity=".38"
        stroke="var(--dim)"
        strokeDasharray="2 6"
      />
      {Array.from({ length: 36 }, (_, i) => {
        const t = i / 35;
        return (
          <path
            key={i}
            stroke="url(#strand)"
            strokeWidth=".9"
            opacity={0.26 + 0.5 * t}
            d={`M0 ${92 + t * 66}C122 ${211 - t * 166} 205 ${-95 + t * 418} 360 114S578 ${95 - t * 48} 720 ${80 + t * 76}`}
          />
        );
      })}
      {[24, 42, 81].map((r) => (
        <circle
          key={r}
          cx="360"
          cy="114"
          r={r}
          stroke="var(--accent)"
          strokeDasharray={r === 42 ? "1 4" : undefined}
          opacity=".35"
        />
      ))}
      <circle cx="360" cy="114" r="42" fill="url(#signal-light)" />
      <circle cx="360" cy="114" r="5" fill="var(--paper)" />
      <path d="M355 33h10m-5-5v10m-5 157h10m-5 -5v10" stroke="var(--accent)" />
    </svg>
  );
}
