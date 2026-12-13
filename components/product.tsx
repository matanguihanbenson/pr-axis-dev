import { AxisAccent } from "./axis-label";
import { Icon, type Glyph } from "./symbol";

// The two illustrations share a core CRM. Service names and the final
// automation belong to the sample business, not a public package catalog.
const businesses = {
  cleaning: {
    name: "Luma Home",
    initials: "LH",
    industry: "Home cleaning",
    customer: "Jamie Lee",
    avatar: "JL",
    service: "Weekly clean",
    note: "Can we do Tuesdays?",
    booking: "Home visits",
    automation: "Reviews",
    option: "Review requests",
    when: "After the visit",
    message: ["How was your clean,", "Jamie?"],
    outcome: "Review requested",
  },
  dental: {
    name: "Luna Dental",
    initials: "LD",
    industry: "Dental care",
    customer: "Sam Ellis",
    avatar: "SE",
    service: "New patient exam",
    note: "Is Tuesday open?",
    booking: "Exams",
    automation: "Reminders",
    option: "Exam reminders",
    when: "The day before",
    message: ["Sam, your exam is", "tomorrow at 10 AM."],
    outcome: "Reminder sent",
  },
};

function GlyphAt({
  name,
  x,
  y,
  size = 24,
}: {
  name: Glyph;
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2})`}>
      <Icon name={name} size={size} />
    </g>
  );
}

function Tick({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="film-blue">
      <circle r="13" fill="currentColor" fillOpacity=".15" />
      <GlyphAt name="check" x={0} y={0} size={18} />
    </g>
  );
}

function Profile({ business }: { business: string }) {
  return (
    <g data-track="profile" className="film-transient">
      {[
        ["Business name", business],
        ["Location", "Austin, TX"],
        ["Opens at", "8:00 AM"],
        ["Closes at", "5:00 PM"],
        ["Time zone", "Central Time (CT)"],
      ].map(([label, value], index) => (
        <g key={label} transform={`translate(0 ${192 + index * 58})`}>
          {index > 0 && <path className="film-rule" d="M60 -29H540" />}
          <rect
            data-focus=""
            x="47"
            y="-25"
            width="506"
            height="50"
            rx="12"
            className="film-tint"
          />
          <text x="63" y="8" className="film-dim">
            {label}
          </text>
          <text x="254" y="8" data-type="">
            {value}
          </text>
          <path data-caret="" d="M255 -13V13" className="film-line" />
          <g data-tick="">
            <Tick x={520} y={0} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Industry({ name }: { name: string }) {
  // Top suggestions give way to matches for "Home". The third row then
  // moves to the top as the query narrows to "Home cl".
  const suggestions: [Glyph, string][] = [
    ["tooth", "Dental care"],
    ["car", "Auto detailing"],
    ["paw", "Pet grooming"],
    ["leaf", "Landscaping"],
    ["search", "Home inspection"],
    ["plan", "Home remodeling"],
    ["clean", name],
    ["heart", "Home care"],
  ];
  return (
    <g data-track="industry" className="film-transient">
      <rect
        x="58"
        y="174"
        width="484"
        height="60"
        rx="16"
        className="film-field"
      />
      <g className="film-blue">
        <GlyphAt x={89} y={204} name="search" size={25} />
      </g>
      <text data-track="placeholder" x="117" y="212" className="film-dim">
        Search industries
      </text>
      <text x="117" y="212" data-type="">
        {name}
      </text>
      <path data-caret="" d="M118 192V217" className="film-line" />
      {suggestions.map(([icon, label], i) => {
        const chosen = label === name;
        return (
          <g key={label} transform={`translate(0 ${268 + (i % 4) * 51})`}>
            <g data-suggestion="">
              {chosen && (
                <rect
                  data-track="choice"
                  x="58"
                  y="-23"
                  width="484"
                  height="47"
                  rx="12"
                  className="film-tint"
                />
              )}
              <g className="film-blue">
                <GlyphAt x={89} y={0} name={icon} size={24} />
              </g>
              <text x="117" y="8">
                {i < 4 ? (
                  label
                ) : (
                  <>
                    <tspan className="film-match">Home</tspan>
                    {label.slice(4)}
                  </>
                )}
              </text>
              {chosen ? (
                <>
                  <g className="film-dim" data-track="chosen-arrow">
                    <GlyphAt x={511} y={0} name="up" size={17} />
                  </g>
                  <g data-track="industry-check">
                    <Tick x={511} y={0} />
                  </g>
                </>
              ) : (
                <g className="film-dim">
                  <GlyphAt x={511} y={0} name="up" size={17} />
                </g>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}

const rows = [205, 268, 331, 394];

function Modules({ sample }: { sample: keyof typeof businesses }) {
  const biz = businesses[sample];
  const modules: [Glyph, string, string][] = [
    ["user", "Contacts", "Contacts"],
    ["flow", "Pipeline", "Pipeline"],
    [
      "calendar",
      biz.booking,
      sample === "cleaning" ? "Home visit bookings" : "Exam bookings",
    ],
    [sample === "cleaning" ? "review" : "time", biz.automation, biz.option],
  ];
  return (
    <>
      <g data-track="groups" className="film-transient film-muted">
        <text x="63" y="191">
          Default modules
        </text>
        <text x="63" y="331">
          For {biz.industry.toLowerCase()}
        </text>
        <path className="film-rule" d="M60 300H540" />
      </g>
      <path data-track="divider" className="film-rule" d="M222 158V461" />
      <g data-track="active" className="film-transient">
        <circle cx="222" cy="205" r="11" fill="url(#film-light)" />
        <circle cx="222" cy="205" r="3.1" fill="var(--accent)" />
        <rect
          x="45"
          y="180"
          width="165"
          height="50"
          rx="12"
          className="film-tint"
        />
      </g>
      {modules.map(([icon, short, long], i) => (
        <g key={icon} transform={`translate(0 ${rows[i]})`}>
          <g data-module="">
            <g className="film-blue">
              <GlyphAt name={icon} x={71} y={0} size={23} />
            </g>
            <text data-compact="" x="93" y="7" className="film-nav">
              {short}
            </text>
            <g data-full="" className="film-transient">
              <text x="95" y="8">
                {long}
              </text>
              <circle cx="519" cy="0" r="12" className="film-outline" />
              <g data-toggle="">
                <Tick x={519} y={0} />
              </g>
            </g>
          </g>
        </g>
      ))}
    </>
  );
}

function Calendar() {
  return (
    <g data-track="calendar" className="film-transient">
      {["M", "T", "W", "T", "F"].map((day, i) => (
        <g key={i} transform={`translate(${270 + i * 62} 0)`}>
          {i === 1 && (
            <rect
              data-track="day"
              x="-25"
              y="255"
              width="50"
              height="83"
              rx="16"
              className="film-tint"
            />
          )}
          <text x="0" y="284" className="film-muted" textAnchor="middle">
            {day}
          </text>
          <text x="0" y="320" textAnchor="middle">
            {15 + i}
          </text>
        </g>
      ))}
      <g data-track="appointment">
        <rect
          x="249"
          y="354"
          width="292"
          height="73"
          rx="16"
          className="film-tint"
        />
        <path d="M267 372V409" className="film-line" />
        <text x="285" y="399">
          10 AM · Booked
        </text>
        <Tick x={513} y={390} />
      </g>
    </g>
  );
}

function Workspace({ sample }: { sample: keyof typeof businesses }) {
  const biz = businesses[sample];
  return (
    <>
      <g data-track="contact">
        <circle cx="273" cy="204" r="27" className="film-tint" />
        <text
          x="273"
          y="211"
          className="film-nav film-blue"
          textAnchor="middle"
        >
          {biz.avatar}
        </text>
        <text x="315" y="199" className="film-strong">
          {biz.customer}
        </text>
        <text x="315" y="225" className="film-muted">
          {biz.service}
        </text>
      </g>
      <g data-track="message" className="film-transient">
        <text className="film-muted" x="250" y="287">
          New inquiry
        </text>
        <rect
          x="249"
          y="308"
          width="291"
          height="68"
          rx="19"
          className="film-option"
        />
        <text x="267" y="350">
          {biz.note}
        </text>
        <g data-track="saved">
          <Tick x={265} y={412} />
          <text className="film-muted" x="291" y="420">
            Contact saved
          </text>
        </g>
      </g>
      <g data-track="pipeline" className="film-transient">
        <path className="film-rule" d="M268 275V405" />
        <path data-track="connect" d="M268 275V405" className="film-line" />
        {[
          "Inquiry",
          sample === "cleaning" ? "Quote sent" : "Consultation",
          sample === "cleaning" ? "Quote accepted" : "Exam requested",
        ].map((stage, i) => (
          <g key={stage} transform={`translate(0 ${275 + i * 65})`}>
            <circle cx="268" r="13" className="film-outline" />
            <g data-stage="">
              <Tick x={268} y={0} />
              <text x="300" y="8">
                {stage}
              </text>
            </g>
          </g>
        ))}
      </g>
      <Calendar />
      <g data-track="outreach" className="film-transient">
        <text x="249" y="279" className="film-muted">
          {biz.when}
        </text>
        <g data-track="bubble">
          <path
            className="film-tint"
            d="M271 296H515Q536 296 536 318V362Q536 379 545 384Q531 385 520 378H271Q249 378 249 357V318Q249 296 271 296Z"
          />
          {biz.message.map((line, i) => (
            <text x="269" y={329 + i * 28} key={line}>
              {line}
            </text>
          ))}
        </g>
        <g data-track="sent" className="film-blue">
          <g data-track="plane">
            <GlyphAt name="send" x={445} y={412} size={20} />
          </g>
          <text x="470" y="420">
            Sent
          </text>
        </g>
      </g>
      <g data-track="result">
        <path className="film-rule" d="M250 251H538" />
        {[
          sample === "cleaning" ? "Quote accepted" : "Patient added",
          "Visit booked",
          biz.outcome,
        ].map((label, i) => (
          <g key={label} transform={`translate(0 ${290 + i * 58})`}>
            <g data-result="">
              <Tick x={263} y={0} />
              <text x="290" y="8">
                {label}
              </text>
            </g>
          </g>
        ))}
      </g>
    </>
  );
}

export function CrmFilm({
  sample = "cleaning",
}: {
  sample?: keyof typeof businesses;
}) {
  const business = businesses[sample];
  const full = sample === "cleaning";
  const titles = [
    ...(full ? ["Set up your business.", "Choose your industry."] : []),
    "Pick your modules.",
    "Your CRM is ready.",
    "Save each inquiry.",
    full ? "Track each quote." : "Track each inquiry.",
    full ? "Book a visit." : "Schedule an exam.",
    full ? "Ask for a review." : "Send a reminder.",
    full ? "From inquiry to review." : "From inquiry to exam.",
  ];
  const caption = full
    ? "Sample setup for Luma Home in Austin, Texas. Its owner sets business hours and time zone and chooses home cleaning. Contacts and pipeline are joined by home visit bookings and review requests. Jamie’s inquiry becomes an accepted quote, a visit and a request for feedback."
    : "Sample dental practice. Luna Dental adds exam bookings and reminders to its contacts and pipeline. Sam’s inquiry becomes a scheduled exam with a reminder the day before.";
  return (
    <figure
      id="adapt"
      className="crm-film"
      role="img"
      aria-label={caption}
      data-scene="crm-tour"
      data-business={sample}
    >
      <svg viewBox="0 0 600 490" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="film-light">
            <stop stopColor="var(--accent)" stopOpacity=".75" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="film-shine">
            <stop stopColor="var(--accent)" stopOpacity="0" />
            <stop offset=".45" stopColor="var(--accent)" />
            <stop offset=".55" stopColor="var(--paper)" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <clipPath id="film-crop">
            <rect x="32" y="96" width="536" height="367" rx="27" />
          </clipPath>
          <linearGradient id="film-surface" x2="0" y2="1">
            <stop stopColor="var(--high)" />
            <stop offset="1" stopColor="var(--panel)" />
          </linearGradient>
          <linearGradient id="film-rim" x1="0" y1="0" x2=".5" y2="1">
            <stop stopColor="var(--paper)" stopOpacity=".42" />
            <stop offset=".56" stopColor="var(--paper)" stopOpacity=".12" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity=".28" />
          </linearGradient>
        </defs>
        {titles.map((title, i) => {
          const words = title.split(" ");
          return (
            <text
              key={title}
              data-title=""
              x="300"
              y="60"
              textAnchor="middle"
              className={
                i === titles.length - 1
                  ? "film-title"
                  : "film-title film-transient"
              }
            >
              {words.map((word, j) => (
                <tspan key={j}>
                  {j ? " " : ""}
                  {word}
                </tspan>
              ))}
            </text>
          );
        })}
        {/* The same three planes as the Axis Engine briefly separate at setup. */}
        {[0, 1].map((layer) => (
          <g className="film-transient" data-plate="" key={layer}>
            <rect
              className="film-plate"
              x="32"
              y="96"
              width="536"
              height="367"
              rx="27"
            />
            <path
              d="M65 454H535"
              className="film-line"
              strokeOpacity={layer ? 0.9 : 0.4}
            />
          </g>
        ))}
        <g data-track="window">
          <rect
            className="film-window"
            x="32"
            y="96"
            width="536"
            height="367"
            rx="27"
          />
          <g clipPath="url(#film-crop)">
            <g data-track="shine" className="film-transient">
              <path d="M-80 97H80" stroke="url(#film-shine)" strokeWidth="3" />
              <path d="M-80 462H80" stroke="url(#film-shine)" strokeWidth="3" />
            </g>
          </g>
          <path className="film-rule" d="M33 157H567" />
          <image
            href="/pr-axis-mark.svg"
            x="57"
            y="112"
            width="30"
            height="30"
          />
          {full && (
            <g data-track="profile-title" className="film-transient">
              <text x="100" y="136" className="film-strong">
                Business profile
              </text>
            </g>
          )}
          <g data-track="business">
            <text x="100" y="136" className="film-strong">
              {business.name}
            </text>
          </g>
          <g data-track="industry-tag">
            <text x="539" y="134" textAnchor="end" className="film-muted">
              {business.industry}
            </text>
          </g>
          {full && (
            <>
              <Profile business={business.name} />
              <Industry name={business.industry} />
            </>
          )}
          <Modules sample={sample} />
          <Workspace sample={sample} />
          <g data-track="pointer" className="film-transient">
            <circle data-track="touch" r="14" className="film-pointer" />
            <circle r="6" fill="var(--paper)" />
          </g>
        </g>
        <g transform="translate(300 245)" className="film-blue">
          <g data-track="pivot" className="film-transient">
            <g transform="translate(-80 -42) scale(2)">
              <AxisAccent />
            </g>
          </g>
        </g>
      </svg>
    </figure>
  );
}
