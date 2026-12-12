// Each plane shares the same projection. The rim, ports and traces are
// real SVG geometry so the diagram stays sharp at every pixel density.
const plate =
  "M336 162Q360 149 384 162L593 277Q617 290 593 303L384 418Q360 431 336 418L127 303Q103 290 127 277Z";
const rim =
  "M115 290Q115 297 127 303L336 418Q360 431 384 418L593 303Q605 297 605 290V306Q605 313 593 319L384 434Q360 447 336 434L127 319Q115 313 115 306Z";
const ports = [
  [212, 266],
  [507, 266],
  [360, 375],
  [243, 339],
  [477, 339],
];
export function Engine() {
  return (
    <svg
      className="engine"
      viewBox="0 0 720 640"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="facet" x2=".75" y2="1">
          <stop stopColor="#505155" />
          <stop offset=".36" stopColor="#28292d" />
          <stop offset=".69" stopColor="#15161a" />
          <stop offset="1" stopColor="#303136" />
        </linearGradient>
        <linearGradient id="steel">
          {[
            "#626367",
            "#252629",
            "#131416",
            "#0d0e10",
            "#222327",
            "#494a4f",
            "#151619",
            "#222429",
            "#393b40",
            "#6e7075",
            "#282a30",
          ].map((v, i) => (
            <stop
              key={v}
              offset={
                [0, 0.04, 0.15, 0.4, 0.48, 0.5, 0.53, 0.78, 0.94, 0.985, 1][i]
              }
              stopColor={v}
            />
          ))}
        </linearGradient>
        <linearGradient id="bevel" x2="1" y2=".25">
          <stop stopColor="#d6d7df" />
          <stop offset=".17" stopColor="#76777d" />
          <stop offset=".48" stopColor="#44454b" />
          <stop offset=".77" stopColor="#a6a8b2" />
          <stop offset="1" stopColor="#505156" />
        </linearGradient>
        <linearGradient
          id="beam"
          gradientUnits="userSpaceOnUse"
          x2="0"
          y2="607"
        >
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".4" stopColor="currentColor" />
          <stop offset=".83" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="shadow">
          <stop stopColor="black" />
          <stop offset=".72" stopColor="#030406" stopOpacity=".86" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="matrix"
          width="22"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0L22 12M22 0 0 12"
            stroke="#dadce4"
            opacity=".07"
            strokeWidth=".65"
          />
          <circle cx="11" cy="6" r=".88" fill="#dae0ef" opacity=".32" />
        </pattern>
        <filter
          id="soft"
          x="-65%"
          y="-65%"
          width="230%"
          height="230%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <g id="port">
          <circle
            r="7"
            fill="#101722"
            stroke="currentColor"
            strokeOpacity=".68"
          />
          <circle r="3.4" fill="currentColor" />
          <circle r="1.7" fill="white" />
        </g>
        <g id="base-plate">
          <path d={rim} fill="url(#steel)" stroke="#55565a" strokeWidth=".8" />
          <path
            d={plate}
            fill="url(#facet)"
            stroke="url(#bevel)"
            strokeWidth="1.5"
          />
          <path d={plate} fill="url(#matrix)" />
          <path
            d="m145 301 194 107q21 12 42 0l194-107"
            stroke="white"
            opacity=".18"
          />
          <path
            d="m145 316 36 20m5 2 5 3m5 2 5 3"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="m495 353 67-37"
            stroke="#08080a"
            strokeWidth="7"
            strokeDasharray="1.7 3"
          />
        </g>
      </defs>
      <ellipse cx="360" cy="480" rx="311" ry="139" fill="url(#shadow)" />
      <g stroke="#a7afc0" strokeWidth=".85">
        <ellipse
          cx="360"
          cy="340"
          rx="342"
          ry="206"
          opacity=".21"
          transform="rotate(-21 360 340)"
        />
        <ellipse
          cx="360"
          cy="340"
          rx="368"
          ry="225"
          opacity=".33"
          transform="rotate(-21 360 340)"
          strokeDasharray="2 7"
        />
        <path
          opacity=".35"
          d="m44 465 626-344M63 126l596 329M29 295h660M360 14v598"
          strokeDasharray="4 6"
        />
        <path
          opacity=".25"
          d="m53 472 307 169 312-172M131 255v199m458-199v199"
        />
      </g>
      <g className="plane plate-bottom">
        <g transform="translate(0 124)">
          <use href="#base-plate" />
          <ellipse cx="360" cy="272" rx="235" ry="132" fill="url(#shadow)" />
        </g>
      </g>
      <g className="plane plate-middle">
        <g transform="translate(0 62)">
          <use href="#base-plate" />
          <path
            d={plate}
            stroke="currentColor"
            strokeWidth="4"
            filter="url(#soft)"
          />
          <path d={plate} stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="360" cy="272" rx="235" ry="132" fill="url(#shadow)" />
        </g>
      </g>
      <g className="plane plate-top">
        <use href="#base-plate" />
        <g stroke="currentColor" strokeOpacity=".75">
          <path d="m360 290 85 47h32l47-26m-164-21-85 47h-32l-49-27m166-20-67-37h-58l-23 13m148 24 68-37h56l23 13M360 290v85" />
          <path
            d="m360 290 52-29h57l24 13m-133 16-51-29h-56l-24 13m60 32-40 22h-28m208-22 40 22h28"
            strokeOpacity=".35"
          />
        </g>
        <g transform="translate(360 290) scale(1 .55)">
          <g className="dial">
            <circle
              r="112"
              stroke="white"
              strokeOpacity=".25"
              strokeWidth="1.5"
            />
            <circle
              r="122"
              stroke="#adb1bb"
              strokeWidth="7"
              strokeDasharray="1 7"
              opacity=".5"
            />
            <circle
              r="97"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="68 8 34 195"
            />
            <circle r="92" fill="url(#shadow)" />
          </g>
        </g>
        {ports.map(([x, y]) => (
          <use key={x} href="#port" x={x} y={y} />
        ))}
        <g
          className="core"
          transform="translate(360 280) scale(.35) translate(-360 -290)"
        >
          <path
            d={rim}
            transform="translate(0 21)"
            fill="url(#steel)"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path d={rim} transform="translate(0 12)" fill="url(#steel)" />
          <use href="#base-plate" />
          <image
            href="/pr-axis-mark.svg"
            x="240"
            y="170"
            width="240"
            height="240"
          />
        </g>
        <path
          d="m284 294 67 37q9 5 18 0l67-37"
          stroke="currentColor"
          strokeWidth="5"
          filter="url(#soft)"
        />
        <path
          d="m284 294 67 37q9 5 18 0l67-37"
          stroke="#b5d7ff"
          strokeWidth="1.6"
        />
      </g>
      <g className="wires" stroke="currentColor" strokeWidth="1.35">
        <path d="M360 0v235M360 445v162" stroke="url(#beam)" />
        <path
          d="M212 266v-55l-64-35v-44M507 266v-49l58-32v-27M360 375v111l-41 23H194"
          strokeOpacity=".85"
        />
      </g>
      <use href="#port" x="360" y="104" />
      <use href="#port" x="360" y="486" />
      <circle
        cx="360"
        cy="104"
        r="16"
        stroke="currentColor"
        strokeOpacity=".42"
      />
      <circle
        cx="360"
        cy="104"
        r="24"
        stroke="currentColor"
        strokeOpacity=".17"
      />
      <circle cx="360" cy="104" r="5" fill="currentColor" filter="url(#soft)" />
      <circle cx="360" cy="104" r="3" fill="white" />
      <g fill="#959aa4">
        <circle cx="57" cy="465" r="3" />
        <circle cx="637" cy="443" r="2.5" />
        <circle cx="414" cy="130" r="2.5" />
      </g>
    </svg>
  );
}
