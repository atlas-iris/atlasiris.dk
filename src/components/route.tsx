import { FlagIcon } from "./icons";

// "Sådan foregår det": the brochure's winding route. Copy verbatim from the
// brochure (v4 inside), with the 10-day promise. Stop positions are % of the
// map box; the SVG route runs through the same points in a 520 x 560 space.
const STOPS = [
  { x: "12%", y: "10%", flip: false, text: "Vi kommer forbi med et færdigt udkast af din side." },
  { x: "88%", y: "30%", flip: true, text: "Kan du lide det: fem små ting i ét besøg." },
  { x: "12%", y: "50%", flip: false, text: "Vi bygger færdig, og du følger med på WhatsApp." },
  { x: "88%", y: "70%", flip: true, text: "Din side er live på højst 10 dage." },
  { x: "12%", y: "90%", flip: false, text: "Lynkursus, nøglerne i din hånd og 30 dages gratis service." },
];

// A clean wave: every segment leaves and arrives horizontally (so the line
// never overshoots a stop) with the bend in the middle of the run.
const PATH = "M62 56 C 347 56, 173 168, 458 168 C 173 168, 347 280, 62 280 C 347 280, 173 392, 458 392 C 173 392, 347 504, 62 504";

export function Route() {
  return (
    <div className="route" data-reveal>
      <div className="route__map">
        <svg className="route__svg" viewBox="0 0 520 560" aria-hidden="true" focusable="false">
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
              </span>
              <span className="route__label">{s.text}</span>
            </li>
          ))}
        </ol>

        <span className="route__flag" aria-hidden="true">
          <FlagIcon />
        </span>
      </div>
    </div>
  );
}
