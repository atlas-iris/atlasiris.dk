import { FlagIcon } from "./icons";

// "Sådan foregår det": the brochure's winding route. Copy verbatim from the
// brochure (v4 inside), with the 10-day promise. Stop positions are % of the
// map box (760 x 560 on desktop); labels sit on the OUTSIDE of their stop
// (flip = label to the left), so the wave runs through the empty middle and
// never meets text.
const STOPS = [
  { x: "28%", y: "10%", flip: true, text: "Vi kommer forbi med et færdigt udkast af din side." },
  { x: "72%", y: "30%", flip: false, text: "Kan du lide det: fem små ting i ét besøg." },
  { x: "28%", y: "50%", flip: true, text: "Vi bygger færdig, og du følger med på WhatsApp." },
  { x: "72%", y: "70%", flip: false, text: "Din side er live på højst 10 dage." },
  { x: "28%", y: "90%", flip: true, text: "Lynkursus, nøglerne i din hånd og 30 dages gratis service." },
];

// A clean wave through the stop centres (213, 547 = 28 % and 72 % of 760):
// every segment leaves and arrives horizontally, so the line never overshoots
// a stop, with the bend in the middle of the run.
const PATH =
  "M213 56 C 453 56, 307 168, 547 168 C 307 168, 453 280, 213 280 C 453 280, 307 392, 547 392 C 307 392, 453 504, 213 504";

export function Route() {
  return (
    <div className="route" data-reveal>
      <div className="route__map">
        <svg className="route__svg" viewBox="0 0 760 560" aria-hidden="true" focusable="false">
          <path className="route__guide" d={PATH} />
          <path className="route__pen" d={PATH} pathLength={1} />
        </svg>

        <span className="route__start" aria-hidden="true">
          Start her
        </span>

        <div className="route__compass" aria-hidden="true">
          <span>N</span>
          <svg viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#4f8dff" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="2" fill="#4f8dff" />
            <g className="needle">
              <path d="M24 6 L29 24 L24 22 L19 24 Z" fill="#4f8dff" />
              <path d="M24 42 L29 24 L24 26 L19 24 Z" fill="#c9d6ec" />
            </g>
          </svg>
        </div>

        <ol className="route__items">
          {STOPS.map((s, i) => (
            <li
              key={s.text}
              className={`route__item${s.flip ? " route__item--flip" : ""}`}
              style={{ "--x": s.x, "--y": s.y, "--i": i } as React.CSSProperties}
            >
              <span className="route__stop" style={{ "--i": i } as React.CSSProperties}>
                {i + 1}
                {i === STOPS.length - 1 && (
                  <span className="route__flag" aria-hidden="true">
                    <FlagIcon />
                  </span>
                )}
              </span>
              <span className="route__label">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
