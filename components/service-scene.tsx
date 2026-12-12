import type { SceneId } from "@/lib/workspace";

// A shared 216 × 124 artboard keeps UI copy readable at half a phone width.
// Each drawing is authored in its completed state. Motion only moves the pieces.
function Panel({
  x,
  y,
  w,
  h,
  soft = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  soft?: boolean;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={soft ? 5 : 8}
      className={soft ? "wash" : "sheet"}
    />
  );
}
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <rect className="sheet" x="9" y="4" width="81" height="116" rx="13" />
      <path d="M40 12h19M41 112h17" />
      {children}
    </g>
  );
}
function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <g className="finish">
        <circle r="9" className="wash" />
        <path d="m-4 0 3 3 5-6" className="blue" />
      </g>
    </g>
  );
}
function Line({ y, label }: { y: number; label: string }) {
  return (
    <g>
      <Panel x={119} y={y} w={93} h={29} />
      <text x={165} y={y + 19}>
        {label}
      </text>
    </g>
  );
}
function Calendar() {
  return (
    <>
      <Panel x={121} y={15} w={90} h={94} />
      <text x="166" y="35">
        Tue 16
      </text>
      <path d="M122 43h87M122 64h87M122 85h87M150 44v42m30-42v42" />
      <g className="slot-in">
        <Panel x={127} y={51} w={78} h={25} soft />
        <text x="166" y="68">
          10 AM ET
        </text>
      </g>
      <g className="finish">
        <text x="166" y="101" className="accent">
          Booked
        </text>
      </g>
    </>
  );
}
function Contact() {
  return (
    <>
      <Panel x={120} y={9} w={91} h={106} />
      <circle cx={165} cy={27} r={7} className="wash" />
      <path d="M153 44q12-16 24 0M129 70h73" />
      <text x="165" y="62">
        Alex M.
      </text>
    </>
  );
}
function Part({ id }: { id: SceneId }) {
  switch (id) {
    case "text-back":
      return (
        <>
          <Phone>
            <text x="49" y="32">
              Alex M.
            </text>
            <g className="call-first ghost">
              <circle cx="50" cy="66" r="19" className="wash" />
              <path
                className="blue"
                d="m40 55 6 1 1 5-2 3q3 6 8 8l3-3 5 2 1 5q-18 2-22-21z"
              />
            </g>
            <g className="after-call">
              <text x="49" y="55" className="muted">
                Missed
              </text>
              <path className="blue" d="m39 68 10 9 11-10m-21 6v-5h6" />
            </g>
          </Phone>
          <g className="move-right">
            <Line y={18} label="Need help?" />
          </g>
          <g className="raise later">
            <Panel x={120} y={73} w={92} h={31} soft />
            <text x="166" y="93">
              Sink leak
            </text>
          </g>
        </>
      );
    case "booking":
      return (
        <>
          <Phone>
            <text x="50" y="32">
              Choose
            </text>
            <g className="settle">
              <text className="muted" x="50" y="55">
                9 AM
              </text>
              <text className="muted" x="50" y="99">
                2 PM
              </text>
            </g>
            <g className="press">
              <Panel x={19} y={62} w={61} h={21} soft />
              <text x="50" y="78">
                10 AM
              </text>
            </g>
          </Phone>
          <Calendar />
        </>
      );
    case "lead-capture":
      return (
        <>
          <g className="plug">
            <Panel x={4} y={29} w={81} h={65} />
            <path d="M15 41h46m-46 10h59" />
            <Panel x={11} y={63} w={67} h={22} soft />
            <text x="45" y="79">
              Inquiry
            </text>
          </g>
          <g className="move-right">
            <Panel x={120} y={9} w={92} h={106} />
            <text x="166" y="31">
              Alex M.
            </text>
            <path d="M130 41h72" />
            <text x="166" y="61" className="muted">
              Owner
            </text>
            <text x="166" y="78">
              J. Lee
            </text>
            <text x="166" y="103" className="finish accent">
              Call back
            </text>
          </g>
        </>
      );
    case "pipeline":
      return (
        <>
          <g className="arch">
            <path d="M17 86h182M38 56v30m70-30v30m70-30v30" />
            <text x="36" y="105">
              New
            </text>
            <text x="108" y="105">
              Quote
            </text>
            <text x="179" y="105" className="accent">
              Won
            </text>
          </g>
          <g className="deal">
            <Panel x={144} y={25} w={68} h={46} soft />
            <text x="178" y="43">
              Repair
            </text>
            <text x="178" y="60">
              $240
            </text>
          </g>
          <g className="ghost touchpoint">
            <Panel x={60} y={4} w={90} h={22} />
            <text x="105" y="20">
              Follow-up
            </text>
          </g>
          <Check x={201} y={19} />
        </>
      );
    case "messaging":
      return (
        <>
          <g className="plug">
            <Panel x={4} y={15} w={78} h={32} />
            <text x="43" y="36">
              Email
            </text>
            <Panel x={4} y={77} w={78} h={32} />
            <text x="43" y="98">
              SMS
            </text>
          </g>
          <Contact />
          <g className="merge-up">
            <text x={165} y={87}>
              Inquiry
            </text>
          </g>
          <g className="merge-down">
            <text x={165} y={105} className="accent">
              Replied
            </text>
          </g>
        </>
      );
    case "contacts":
      return (
        <>
          <g className="combine">
            <Panel x={51} y={8} w={114} h={108} />
            <text x="108" y="29">
              Alex Morgan
            </text>
            <path d="M71 47v48" />
            {["Call", "Reply", "Visit"].map((name, i) => (
              <g key={name} className={"log line" + i}>
                <circle cx={71} cy={46 + i * 24} r="3" className="solid" />
                <text x="111" y={51 + i * 24}>
                  {name}
                </text>
              </g>
            ))}
          </g>
          <g className="ghost duplicate">
            <Panel x={8} y={15} w={84} h={29} />
            <text x="50" y="34">
              Alex M.
            </text>
          </g>
          <g className="ghost duplicate second">
            <Panel x={126} y={81} w={84} h={29} />
            <text x="168" y="100">
              Alex M.
            </text>
          </g>
        </>
      );
    case "follow-ups":
      return (
        <>
          <g className="wake">
            <Panel x={4} y={24} w={86} h={76} />
            <text x="47" y="46">
              Quote
            </text>
            <path d="M15 58h64" />
            <text x="47" y="81" className="muted">
              Open
            </text>
          </g>
          <g className="reminder">
            <circle cx="162" cy="33" r="17" className="sheet" />
            <path d="M162 22v11l8 5" className="blue" />
          </g>
          <g className="raise later">
            <Panel x={116} y={67} w={96} h={47} soft />
            <text x="164" y="86">
              Check-in
            </text>
            <text x="164" y="104" className="finish accent">
              Text sent
            </text>
          </g>
          <Check x={202} y={67} />
        </>
      );
    case "reviews":
      return (
        <>
          <Phone>
            <text x="50" y="38">
              Job done
            </text>
            <path d="M19 48h61" />
            <text x="50" y="66" className="after-call">
              Review
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={"translate(" + (21 + i * 14) + " 85)"}>
                <path
                  className={"star s" + i}
                  d="M0-6 2-2 6-2 3 1 4 6 0 3-4 6-3 1-6-2-2-2Z"
                />
              </g>
            ))}
            <circle className="ghost finger" cx="77" cy="85" r="9" />
          </Phone>
          <g className="raise later">
            <Contact />
            <text x="165" y="89">
              Review
            </text>
            <text x="165" y="106" className="accent">
              saved
            </text>
          </g>
        </>
      );
    case "reporting":
      return (
        <>
          <Panel x={10} y={5} w={196} h={114} />
          <text x="108" y="23">
            This week
          </text>
          {["Missed call", "Text sent", "Booked", "Follow-up"].map(
            (label, i) => (
              <g key={label} className={"log line" + i}>
                <circle
                  cx="26"
                  cy={39 + i * 21}
                  r="3"
                  className={i === 3 ? "sheet" : "solid"}
                />
                <text x="38" y={44 + i * 21} textAnchor="start">
                  {label}
                </text>
                <text
                  x="172"
                  y={44 + i * 21}
                  className={i === 3 ? "accent" : "muted"}
                >
                  {["Mon", "Mon", "Tue", "Due"][i]}
                </text>
              </g>
            ),
          )}
          <path className="finish blue" d="M21 91h173" />
        </>
      );
    case "automations":
      return (
        <>
          <path d="M24 24v76" className="blue" />
          {["Visit booked", "Record updated", "Reminder set"].map((s, i) => (
            <g key={s} className={"log line" + i}>
              <Panel x={40} y={9 + 38 * i} w={165} h={30} />
              <text x="122" y={29 + 38 * i}>
                {s}
              </text>
              <circle cx={24} cy={24 + i * 38} r="9" className="sheet" />
              <path d={"M20 " + (24 + i * 38) + "l3 3 5-6"} className="blue" />
            </g>
          ))}
        </>
      );
    case "graphics":
      return (
        <>
          {[-1, 0, 1].map((n, i) => (
            <g key={n} transform={"translate(" + (108 + n * 69) + " 62)"}>
              <g className={["fan-left", "press", "fan-right"][i]}>
                <Panel
                  x={-30}
                  y={[-35, -50, -25][i]}
                  w={60}
                  h={[70, 100, 50][i]}
                />
                <circle cx="-11" cy="-9" r="6" className="wash" />
                <path className="blue" d="M-20 10 4-11 20 10Zm0 8h40" />
              </g>
            </g>
          ))}
        </>
      );
    case "brand":
      return (
        <>
          <circle cx="64" cy="62" r="40" strokeDasharray="2 4" />
          <g className="mark">
            <path className="solid" d="M36 81 57 39l10 19-12 23Z" />
            <path fill="currentColor" d="m70 64 7-15 16 32H61Z" />
          </g>
          <text x="163" y="76" className="letter">
            Aa
          </text>
        </>
      );
    case "mobile-apps":
      return (
        <>
          {[-1, 1, 0].map((n) => (
            <g
              key={n}
              transform={
                "translate(" + (108 + n * 57) + " 61) rotate(" + n * 9 + ")"
              }
            >
              <g
                className={
                  n === 0 ? "front" : n === -1 ? "fan-left" : "fan-right"
                }
              >
                <Panel x={-30} y={-52} w={60} h={104} />
                <path d="M-7-44H7m-27 17h40m-40 9h31m-31 10h36" />
                <Panel x={-20} y={23} w={40} h={16} soft />
              </g>
            </g>
          ))}
          <circle cx="108" cy="92" r="13" className="ghost finger" />
          <Check x={108} y={68} />
        </>
      );
    case "systems":
      return (
        <>
          <g className="plug">
            <Panel x={5} y={10} w={82} h={29} />
            <text x="46" y="29">
              Calendar
            </text>
            <Panel x={5} y={85} w={82} h={29} />
            <text x="46" y="105">
              Records
            </text>
          </g>
          <path className="grow blue" d="M88 24h12l22 38-22 38H88" />
          <g className="raise">
            <Panel x={121} y={32} w={92} h={60} />
            <text x="167" y="56">
              One hub
            </text>
            <text x="167" y="78" className="accent">
              Synced
            </text>
          </g>
          <Check x={201} y={30} />
        </>
      );
    case "ui-ux":
    case "redesign":
    case "websites":
    case "web-apps":
      return (
        <>
          <g
            className={
              id === "websites" || id === "web-apps" ? "unfold" : "refine"
            }
          >
            <Panel x={23} y={9} w={170} h={106} />
            <path d="M23 28h170M32 19h2m4 0h2m4 0h2" />
            {id === "web-apps" ? (
              <>
                <path d="M53 28v86M31 43h14m-14 9h10m-10 9h12" />
                {[29, 42, 19, 51, 38, 63].map((height, i) => (
                  <rect
                    key={i}
                    className="bar-rise"
                    x={66 + i * 18}
                    y={100 - height}
                    width="10"
                    height={height}
                    rx="2"
                  />
                ))}
                <path d="M60 102h116" className="grow" />
              </>
            ) : id === "ui-ux" ? (
              <>
                <Panel x={36} y={41} w={52} h={60} soft />
                <circle cx="62" cy="58" r="7" />
                <path d="M47 76h30m-30 8h20" />
                <g className="grow">
                  <path className="blue" d="M88 71h34m-7-7 7 7-7 7" />
                </g>
                <Panel x={128} y={41} w={52} h={60} />
                <path d="M139 82h30m-30 8h25" />
                <Check x={154} y={62} />
              </>
            ) : id === "redesign" ? (
              <>
                <path d="M39 43h62M39 78h48M39 90h42" />
                <path className="blue" strokeWidth="4" d="M39 57h33" />
                <g className="grow">
                  <Panel x={116} y={39} w={64} h={65} />
                  <path d="M126 50h31m-31 10h40m-40 10h36" />
                  <Panel x={125} y={80} w={46} h={15} soft />
                </g>
                <Check x={177} y={40} />
              </>
            ) : (
              <>
                <path d="M39 66h53m-53 8h38" />
                <path
                  className="blue"
                  strokeWidth="4"
                  d="M39 45h53m-53 10h39"
                />
                <Panel x={39} y={85} w={42} h={14} soft />
                <path
                  className="grow blue"
                  d="m110 95 22-31 15 11 30-36m-49 56h47"
                />
                <circle cx="130" cy="47" r="6" className="wash" />
              </>
            )}
          </g>
          {id === "ui-ux" ? (
            <g className="ghost sketch" strokeDasharray="3 3">
              <rect x="37" y="40" width="59" height="57" />
              <rect x="110" y="40" width="66" height="57" />
              <path d="M110 40l66 57m0-57-66 57M1 39h214M37 0v124m139-124v124M1 98h214" />
            </g>
          ) : id === "redesign" ? (
            <g className="ghost sketch">
              <path
                d="M41 54h90m10 0h36M41 65h54m15 0h67M41 79h30m11 0h45m12 0h38M41 94h133"
                strokeWidth="5"
              />
            </g>
          ) : (
            <g className="ghost code">
              <text x="108" y="52">
                &lt;main&gt;
              </text>
              <text x="108" y="78">
                {id === "websites" ? "<nav />" : "<chart />"}
              </text>
            </g>
          )}
          {id === "redesign" && <path className="ghost scan" d="M23 3v118" />}
        </>
      );
  }
}

export function ServiceScene({ id }: { id: SceneId }) {
  return (
    <figure className="mini" data-scene={id} aria-hidden="true">
      <svg
        viewBox="0 0 216 124"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      >
        <path
          className="blue"
          opacity=".48"
          d="M0 62H216"
          strokeDasharray="3 4"
        />
        <circle cx="108" cy="62" r="3.5" className="solid" />
        <circle cx="108" cy="62" r="4" className="pulse ghost" />
        <Part id={id} />
      </svg>
      {(id === "text-back" ||
        id === "lead-capture" ||
        id === "pipeline" ||
        id === "booking" ||
        id === "messaging" ||
        id === "contacts" ||
        id === "reporting" ||
        id === "reviews") && <figcaption>Sample data</figcaption>}
    </figure>
  );
}
