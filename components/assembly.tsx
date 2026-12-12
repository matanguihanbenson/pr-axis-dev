import { Icon } from "./symbol";

// One continuous phone, one record, one week. All copy exists before the first
// frame. The base layout is also the complete reduced-motion version.
export function Assembly({ children }: { children: React.ReactNode }) {
  return (
    <figure
      className="assembly"
      data-story=""
      aria-label="Sample workflow. Alex’s missed call triggers a text. Alex chooses Tuesday at 10 AM Eastern time. The visit is booked and the contact moves to Booked."
    >
      <section aria-hidden="true">
        {children}
        <section className="handset">
          <section className="display">
            <header>
              9:41 <i />
              <Icon name="signal" size={16} />
            </header>
            <section className="caller">
              <strong>AM</strong>
              <h3>Alex Morgan</h3>
              <p>
                <b>Incoming call</b>
                <b>Missed call</b>
              </p>
              <small>00:00</small>
              <i>
                <Icon name="phone" />
              </i>
            </section>
            <section className="thread">
              <header>
                <i>AM</i>Alex Morgan
              </header>
              <small>
                <Icon name="missed" size={14} /> Missed call
              </small>
              <p className="outgoing">
                {"Sorry we missed you. Can we come Tuesday at 10 AM?"
                  .split(" ")
                  .map((word, i) => (
                    <em key={i}>{word} </em>
                  ))}
              </p>
              <small className="delivered">Text sent · Delivered</small>
              <p className="incoming">Yes, 10 AM works.</p>
            </section>
            <section className="notice">
              <Icon name="missed" />
              <p>
                <strong>Missed call</strong>Alex Morgan
              </p>
            </section>
          </section>
        </section>
        <section className="customer">
          <header>
            <Icon name="user" /> Contact record
          </header>
          <strong>Alex Morgan</strong>
          <p>AC service</p>
          <footer>
            <small>Pipeline</small>
            <b>
              <i>Inquiry</i>
              <i>Booked</i>
            </b>
          </footer>
        </section>
        <section className="appointment">
          <header>
            <Icon name="calendar" />
            June <small>ET</small>
          </header>
          <ol>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <li key={i}>
                {d}
                <b>{15 + i}</b>
              </li>
            ))}
          </ol>
          <strong>10 AM · AC service</strong>
          <p>
            <Icon name="check" />
            Booking confirmed
          </p>
        </section>
        <i className="capture" />
        <i className="receipt" />
        <b className="time-flight">10 AM</b>
        <small className="sample">Sample data</small>
      </section>
    </figure>
  );
}
