// Drawn in three projections on a common artboard. Keep the metal and
// lighting in the page palette, including when the illustration is paused.
type Kind = "design" | "build" | "systems";

function Materials({ id }: { id: Kind }) {
  return (
    <defs>
      <linearGradient id={id + "-glass"} x2=".42" y2="1">
        <stop stopColor="var(--high)" />
        <stop offset=".38" stopColor="var(--panel)" />
        <stop offset="1" stopColor="var(--ink)" />
      </linearGradient>
      <linearGradient id={id + "-rim"} x2=".72" y2="1">
        <stop stopColor="var(--dim)" />
        <stop offset=".2" stopColor="var(--edge)" />
        <stop offset=".48" stopColor="var(--paper)" />
        <stop offset=".67" stopColor="var(--edge)" />
        <stop offset="1" stopColor="var(--dim)" stopOpacity=".42" />
      </linearGradient>
      <linearGradient id={id + "-steel"}>
        <stop stopColor="var(--edge)" />
        <stop offset=".07" stopColor="var(--ink)" />
        <stop offset=".48" stopColor="var(--edge)" />
        <stop offset=".5" stopColor="var(--dim)" />
        <stop offset=".54" stopColor="var(--high)" />
        <stop offset=".9" stopColor="var(--ink)" />
        <stop offset="1" stopColor="var(--edge)" />
      </linearGradient>
      <linearGradient id={id + "-light"} x2=".7" y2="1">
        <stop stopColor="var(--ink)" />
        <stop offset=".4" stopColor="var(--accent)" />
        <stop offset="1" stopColor="var(--paper)" />
      </linearGradient>
      <pattern
        id={id + "-grid"}
        width="12"
        height="12"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M0 12V0h12"
          fill="none"
          stroke="var(--dim)"
          strokeWidth=".65"
          opacity=".38"
        />
      </pattern>
    </defs>
  );
}

function Design() {
  return (
    <g transform="translate(17 29) rotate(-9 160 88)">
      <g>
        <rect
          x="68"
          y="7"
          width="196"
          height="169"
          rx="14"
          fill="url(#design-steel)"
          stroke="var(--edge)"
        />
        <rect
          x="68"
          y="2"
          width="196"
          height="169"
          rx="14"
          fill="url(#design-glass)"
          stroke="url(#design-rim)"
        />
        <rect
          x="72"
          y="6"
          width="188"
          height="161"
          rx="11"
          fill="url(#design-grid)"
        />
        <path
          d="M96 3V170M236 3V170M69 29H264M69 141H264"
          stroke="var(--dim)"
          strokeOpacity=".45"
          strokeDasharray="3 4"
        />
        <path
          d="M178 29C136 29 132 141 96 141H142C176 141 182 29 221 29Z"
          fill="url(#design-light)"
        />
        <path d="M181 110Q193 80 199 70L236 141H197Z" fill="var(--paper)" />
        <g fill="none" stroke="var(--accent)">
          <path d="M96 141C132 141 136 29 178 29H221C182 29 176 141 142 141Z" />
          <path d="M96 141H26M142 141H184M178 29H136M221 29H279" />
          {[26, 184, 136, 279].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={x === 136 || x === 279 ? 29 : 141}
              r="3"
              fill="var(--accent)"
            />
          ))}
          {[
            [96, 141],
            [142, 141],
            [178, 29],
            [221, 29],
          ].map(([x, y]) => (
            <rect
              key={x}
              x={x - 3.5}
              y={y - 3.5}
              width="7"
              height="7"
              fill="var(--paper)"
            />
          ))}
        </g>
      </g>
      <g className="tool-rail">
        <rect
          x="33"
          y="12"
          width="36"
          height="109"
          rx="11"
          fill="url(#design-glass)"
          stroke="url(#design-rim)"
        />
        <rect
          x="38"
          y="18"
          width="26"
          height="26"
          rx="6"
          fill="var(--accent)"
        />
        <path
          d="m45 24 10 3 3 7-4 4-7-3-2-11m0 0 6 6m3 8 4-4"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.6"
        />
        <circle cx="51" cy="31" r="2" fill="var(--ink)" />
        <path
          d="M44 61V56H58V61M51 56V71M47 71H55M44 91H58V105H44Z"
          fill="none"
          stroke="var(--dim)"
          strokeWidth="1.7"
        />
      </g>
      <g className="pen-tip">
        <path
          d="M227 35L261 51L244 55L236 69Z"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
      </g>
      <g className="swatches">
        <rect
          x="168"
          y="144"
          width="126"
          height="40"
          rx="12"
          fill="url(#design-glass)"
          stroke="url(#design-rim)"
        />
        {["edge", "dim", "paper", "accent"].map((color, i) => (
          <circle
            key={color}
            cx={189 + i * 28}
            cy="164"
            r="10"
            fill={`var(--${color})`}
          />
        ))}
      </g>
    </g>
  );
}

function Development() {
  const chart = "M63 108C84 108 92 69 113 79S145 112 168 73 190 88 222 49";
  return (
    <>
      <g transform="matrix(1 .09 0 1 35 19)">
        <rect
          x="-3"
          y="4"
          width="233"
          height="159"
          rx="13"
          fill="url(#build-steel)"
          stroke="var(--edge)"
        />
        <rect
          width="233"
          height="159"
          rx="13"
          fill="url(#build-glass)"
          stroke="url(#build-rim)"
        />
        <path d="M1 24H232M49 25V158" stroke="var(--edge)" />
        <path
          d="M12 12H33"
          stroke="var(--dim)"
          strokeWidth="4"
          strokeDasharray=".1 8"
        />
        <rect x="66" y="8" width="110" height="8" rx="4" fill="var(--ink)" />
        <rect
          x="7"
          y="37"
          width="35"
          height="12"
          rx="3"
          fill="var(--color-accent-muted)"
        />
        <path d="M13 43H35" stroke="var(--accent)" strokeWidth="2" />
        <path
          d="M13 60H31M13 77H36M13 94H26M13 111H32"
          stroke="var(--edge)"
          strokeWidth="3"
        />
        <rect
          x="62"
          y="38"
          width="58"
          height="5"
          rx="2.5"
          fill="var(--paper)"
        />
        <rect x="62" y="53" width="160" height="65" fill="url(#build-grid)" />
        <path
          d={chart + "V119H63Z"}
          fill="url(#build-light)"
          fillOpacity=".22"
        />
        <path
          className="graph-line"
          d={chart}
          pathLength="1"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        <circle
          cx="113"
          cy="79"
          r="4"
          stroke="var(--accent)"
          strokeWidth="2"
          fill="var(--ink)"
        />
        <path
          d="M64 132H107M117 132H143M153 132H196M64 143H87M96 143H159"
          stroke="var(--edge)"
          strokeWidth="4"
        />
      </g>
      <g transform="translate(218 43) rotate(9 44 86)">
        <g className="handset">
          <rect
            x="-4"
            y="2"
            width="92"
            height="176"
            rx="20"
            fill="url(#build-steel)"
            stroke="var(--edge)"
          />
          <rect
            width="92"
            height="176"
            rx="20"
            fill="var(--ink)"
            stroke="url(#build-rim)"
            strokeWidth="2"
          />
          <rect
            x="5"
            y="5"
            width="82"
            height="166"
            rx="16"
            fill="url(#build-glass)"
            stroke="var(--edge)"
          />
          <rect x="32" y="9" width="28" height="7" rx="3.5" fill="var(--ink)" />
          <path d="M88 47V68M4 36V50M4 56V68" stroke="var(--dim)" />
          <circle
            cx="46"
            cy="59"
            r="25"
            fill="none"
            stroke="var(--edge)"
            strokeWidth="7"
          />
          <circle
            className="progress-ring"
            cx="46"
            cy="59"
            r="25"
            transform="rotate(-90 46 59)"
            fill="none"
            stroke="url(#build-light)"
            strokeWidth="7"
            strokeDasharray="119 160"
          />
          <path
            d="m38 60 5 5 11-12"
            stroke="var(--paper)"
            strokeWidth="2.7"
            fill="none"
          />
          <path
            d="M17 104H51M17 115H71M17 125H60"
            stroke="var(--dim)"
            strokeWidth="3.5"
          />
          <rect
            x="16"
            y="140"
            width="60"
            height="14"
            rx="5"
            fill="var(--accent)"
          />
          <path d="M33 165H59" stroke="var(--paper)" strokeWidth="2" />
        </g>
      </g>
    </>
  );
}

function Systems() {
  const plate =
    "M79 0Q79 -5 87 -9L166 -49Q180 -56 194 -49L273 -9Q289 0 273 9L194 49Q180 56 166 49L87 9Q79 5 79 0Z";
  return (
    <>
      <g fill="none" stroke="var(--edge)" strokeWidth="1.3">
        {[false, true].map((right) => (
          <g
            key={String(right)}
            transform={right ? "translate(360) scale(-1 1)" : undefined}
          >
            <path d="M8 77H47L143 125M19 89H44L124 129M1 141H52L105 114M45 189 99 162H138M61 54 102 75V133M33 138H81L129 114" />
            <path d="M19 103H38L86 127V155L46 175" stroke="var(--accent)" />
            <circle cx="19" cy="103" r="3.5" stroke="var(--accent)" />
            <circle
              cx="46"
              cy="175"
              r="3"
              fill="var(--paper)"
              className="port-light"
            />
            <path d="M30 113H48M29 118H37" />
          </g>
        ))}
      </g>
      {[161, 117, 73].map((y, i) => (
        <g transform={`translate(0 ${y})`} key={y}>
          <g className={["base-layer", "middle-layer", "top-layer"][i]}>
            <path
              d="M79 0V10Q79 15 87 19L166 59Q180 66 194 59L273 19Q281 15 281 10V0Z"
              fill="url(#systems-steel)"
              stroke="var(--edge)"
            />
            <path
              d={plate}
              transform="translate(0 7)"
              stroke={i === 1 ? "var(--accent)" : "var(--dim)"}
              strokeOpacity={i === 1 ? 1 : 0.38}
              fill="none"
              strokeWidth={i === 1 ? 2 : 1}
              className={i === 1 ? "port-light" : undefined}
            />
            <path
              d={plate}
              fill="url(#systems-glass)"
              stroke="url(#systems-rim)"
            />
            <path
              d={plate}
              transform="translate(18) scale(.9)"
              fill="url(#systems-grid)"
              stroke="var(--edge)"
            />
            <path
              d={plate}
              transform="translate(36) scale(.8)"
              fill="var(--panel)"
              stroke="var(--accent)"
              strokeOpacity=".7"
              strokeDasharray="1 4"
            />
            <path
              d="M208 48 227 38"
              stroke="var(--paper)"
              strokeWidth="2"
              strokeDasharray="1 4"
            />
            <path d="M109 26 123 33" stroke="var(--accent)" strokeWidth="2.5" />
          </g>
        </g>
      ))}
      <g transform="translate(0 73)">
        <g
          className="top-layer"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="1.8"
        >
          <path
            d="M180 0 147 17M180 0 213 17M180 0 214 -17M180 0 146 -17"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          {[
            [146, -17],
            [214, -17],
            [147, 17],
            [213, 17],
          ].map(([x, y]) => (
            <ellipse key={x} cx={x} cy={y} rx="7.5" ry="4.3" />
          ))}
          <path d="M158 0 180 -12 202 0V5L180 17 158 5Z" fill="var(--accent)" />
          <path d="M158 0 180 -12 202 0 180 12Z" />
          <ellipse cx="180" rx="6" ry="3" fill="var(--accent)" stroke="none" />
        </g>
      </g>
    </>
  );
}

export function ServiceArt({ kind }: { kind: Kind }) {
  return (
    <figure className="mini service-art" aria-hidden="true" data-scene={kind}>
      <svg viewBox="0 0 360 240" strokeLinecap="round" strokeLinejoin="round">
        <Materials id={kind} />
        {kind === "design" ? (
          <Design />
        ) : kind === "build" ? (
          <Development />
        ) : (
          <Systems />
        )}
      </svg>
    </figure>
  );
}
