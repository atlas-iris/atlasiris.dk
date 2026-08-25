import Image from "next/image";
import { BOOKING_URL } from "@/lib/site";
import { Monogram } from "./monogram";

// The brochure's cover as the page's opening. The intro sequence
// (styles/_motion.scss) draws the monogram, tracks the lockup in, draws the
// rule and raises the words; the sheet below then lifts into place.
const ATLAS = ["A", "T", "L", "A", "S"];
const IRIS = ["I", "R", "I", "S"];

function Letters({ word, offset, iris = false }: { word: string[]; offset: number; iris?: boolean }) {
  const mid = (word.length - 1) / 2;
  return (
    <>
      {word.map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className={`cover__letter${iris ? " cover__letter--iris" : ""}`}
          style={{ "--n": offset + i, "--dx": `${(i - mid) * -0.35}em` } as React.CSSProperties}
        >
          {ch}
        </span>
      ))}
    </>
  );
}

export function Cover() {
  return (
    <section className="cover" id="top">
      <div className="cover__inner">
        <div className="cover__mark">
          <Monogram />
        </div>

        <p className="cover__lockup" aria-label="Atlas Iris">
          <Letters word={ATLAS} offset={0} />
          <Letters word={IRIS} offset={5} iris />
        </p>

        <span className="cover__rule" aria-hidden="true" />

        <h1 className="cover__title">
          Bliv <em>fundet</em>.<br />
          Bliv <em>booket</em>.
        </h1>

        <p className="cover__sub">Professionelle hjemmesider til lokale forretninger i Aarhus.</p>

        <div className="cover__cta">
          <a className="btn btn--blue" href={BOOKING_URL} target="_blank" rel="noopener">
            Book et opkald
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <p className="cover__trust">
          Gratis demo, før du betaler
          <span className="dot" aria-hidden="true">
            •
          </span>
          Live på højst 10 dage
          <span className="dot" aria-hidden="true">
            •
          </span>
          Ingen binding
        </p>
      </div>

      <div className="cover__photo" aria-hidden="true">
        <Image
          src="/images/aarhus-dokk1-iris.jpg"
          alt=""
          fill
          priority
          fetchPriority="high"
          decoding="sync"
          sizes="100vw"
          quality={70}
        />
      </div>
    </section>
  );
}
