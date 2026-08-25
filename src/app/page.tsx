import Image from "next/image";
import { CountUp } from "@/components/count-up";
import { Cover } from "@/components/cover";
import {
  CalendarIcon,
  ChevronIcon,
  EyeIcon,
  KeyIcon,
  MonitorIcon,
  PhoneIcon,
  RefreshIcon,
  ShieldIcon,
  WalletIcon,
  WrenchIcon,
} from "@/components/icons";
import { Monogram } from "@/components/monogram";
import { PbWindow } from "@/components/pb-window";
import { Route } from "@/components/route";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

/* The page follows the printed brochure (v4, 2026-08) top to bottom. Copy is
   the brochure's, generalised from salon to any local business and with the
   10-day promise everywhere; no em dashes, no prices. */

const promises = [
  {
    icon: <EyeIcon />,
    title: "Du ser dit udkast, før du betaler en krone",
    body: "Vi bygger et færdigt udkast af din side, helt gratis. Overbeviser det dig ikke, giver vi hånd og skilles som venner.",
  },
  {
    icon: <WalletIcon />,
    title: "Halvdelen ved start, resten når du er tilfreds",
    body: "Siger du ja til udkastet, betaler du halvdelen ved start. Resten falder først, når du har godkendt din færdige side.",
  },
  {
    icon: <RefreshIcon />,
    title: "30 dages pengene tilbage",
    body: "Fortryder du inden for 30 dage efter lancering, får du pengene tilbage.",
  },
  {
    icon: <WrenchIcon />,
    title: "30 dages gratis service",
    body: "Den første måned efter lancering retter vi til og hjælper, uden at det koster ekstra.",
  },
];

const bonuses = [
  {
    title: "Billeder som fra fotografen",
    body: "Vi tager dem selv med rigtigt kamera hos dig: dit sted, dit arbejde og dine folk. Du skal ikke andet end at passe din forretning.",
  },
  {
    title: "Tre bud på dit look, du peger bare",
    body: "Vi kommer med tre færdige forslag i hver sin stil. Kan du ikke lide det første, skifter vi til det næste, mens du kigger med.",
  },
  {
    title: "Ordene skrevet for dig",
    body: "Alle tekster skrevet for dig på dansk: forsiden, dine ydelser og ordene om dig selv. Du siger bare ja eller retter et enkelt ord.",
  },
  {
    title: "Fundet på Google",
    body: "Din Google-profil sat op med book-knap, åbningstider og billeder, og Instagram koblet på siden. Så finder de dig, når de søger.",
  },
  {
    title: "Hele starten på ét besøg",
    body: "Vi skal kun bruge fem små ting, og dem samler vi, mens vi er der. Bagefter følger du med på WhatsApp uden at løfte en finger.",
  },
];

const pack = [
  {
    icon: <MonitorIcon />,
    title: "Din side, dit navn",
    body: "Komplet hjemmeside i din stil, bygget til mobilen: ydelser, priser og book-knap. Registreret i dit navn fra dag ét.",
  },
  {
    icon: <CalendarIcon />,
    title: "Behold det, der virker",
    body: "Du beholder det bookingsystem, du kender, vi bygger det ind i siden. Booker du i hånden, ringer knappen bare direkte til dig.",
  },
  {
    icon: <ShieldIcon />,
    title: "Den juridiske rustning",
    body: "GDPR, cookiebanner og handelsbetingelser sat op og holdt ved lige, så du er dækket ind uden at læse en eneste regel.",
  },
  {
    icon: <KeyIcon />,
    title: "Nøglerne i din hånd",
    body: "Domæne, side og alle konti i dit navn. Ét ark med hvert eneste login og et lynkursus ved din egen disk.",
  },
  {
    icon: <PhoneIcon />,
    title: "En at ringe til",
    body: "Vi er med dig efter lancering, og den første måned er gratis. Derefter kun, hvis du selv vil. Ingen binding.",
  },
];

const faq = [
  {
    q: "Hvad koster det?",
    a: "Én fast pris, der passer til en lokal forretning, uden store engangsregninger. Du får den præcise pris i den første snak. Siger du ja til udkastet, betaler du halvdelen ved start og resten, når du har godkendt din færdige side.",
  },
  {
    q: "Kan mine kunder selv booke tid?",
    a: "Ja, døgnet rundt, også uden for åbningstid. Bruger du allerede en bookingkalender, kobler vi siden sammen med den, du kender.",
  },
  {
    q: "Hvad med GDPR og cookies?",
    a: "Det er sat rigtigt op fra dag ét: samtykke, privatlivspolitik og datasikkerhed. Du skal ikke selv holde styr på reglerne.",
  },
];

function Cta({
  children,
  className = "btn btn--navy",
  href = BOOKING_URL,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {children}
      {external && (
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </a>
  );
}

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <main className="flex-1">
      <Cover />

      <div className="sheet">
        {/* ============ Din side. Dit navn. Din tid. ============ */}
        <section className="section">
          <div className="intro-panel">
            <div data-reveal>
              <h2 className="intro-panel__title">
                Din side.
                <br />
                Dit navn.
                <br />
                <em>Din tid.</em>
              </h2>
              <p className="intro-panel__body">
                Vi bygger professionelle hjemmesider til lokale forretninger på højst 10 dage. Siden har ét job: at
                tage imod for dig. Den viser priser, svarer på spørgsmål og tager bookinger, mens du har hænderne
                fulde. Den passer sig selv.
              </p>
            </div>
            <div data-reveal style={delay(120)}>
              <div className="intro-panel__photo">
                <Image
                  src="/images/aarhus-domkirke-iris.jpg"
                  alt="Aarhus set fra oven, domkirken og havnen. Her bygger vi."
                  fill
                  sizes="(max-width: 960px) 100vw, 560px"
                  quality={72}
                />
              </div>
              <div className="stat-card" style={{ marginTop: 24 }}>
                <div>
                  <CountUp className="stat-card__num" to={1} prefix="+" />
                  <span className="stat-card__unit">Måned</span>
                </div>
                <div>
                  <p className="stat-card__title">Et godt ord betaler tilbage</p>
                  <p className="stat-card__body">
                    Kender du en, der også mangler en rigtig side? Anbefal os. Siger de ja, får du en måneds gratis
                    service oveni.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Sådan foregår det ============ */}
        <section className="section section--mist">
          <div className="section__inner">
            <div className="section__head" data-reveal>
              <span className="pill">Sådan foregår det</span>
              <h2 className="section__title">
                Fra første besøg til <em>live</em> på højst 10 dage
              </h2>
              <p className="section__lede">Fem stop. Du behøver kun være med på det første.</p>
            </div>
            <div style={{ marginTop: 48, maxWidth: 640, marginInline: "auto" }}>
              <Route />
            </div>
          </div>
        </section>

        {/* ============ Bag scenen ============ */}
        <section className="section">
          <div className="section__inner">
            <div className="section__head" data-reveal>
              <span className="pill">Bag scenen</span>
              <h2 className="section__title">
                Resultater siger mere end <em>løfter</em>
              </h2>
              <p className="section__lede">Rigtige forretninger, rigtige sider. Kig med i vinduet herunder.</p>
            </div>
            <div className="scene">
              <figure className="scene__window" data-reveal>
                <PbWindow />
                <figcaption className="scene__caption">
                  <strong>Bag scenen: Princess Beauty · Aarhus</strong>. Webshop, kurser og booking på én side. Klik
                  rundt mellem siderne, som var du på besøg.
                </figcaption>
              </figure>
              <div className="scene__aside">
                <div className="scene__quote" data-reveal style={delay(140)}>
                  <p>»Én side, der samler det hele. Ikke fire systemer, der driller.«</p>
                  <p>Fra arbejdet med Princess Beauty</p>
                </div>
                <div className="scene__next" data-reveal style={delay(280)}>
                  <strong>Næste i rækken:</strong> Klinik BeautyLab. Og måske din forretning.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Fem løfter ============ */}
        <section className="section section--mist">
          <div className="section__inner promises">
            <div>
              <div data-reveal>
                <span className="pill pill--navy">Vores garantier</span>
                <h2 className="section__title" style={{ maxWidth: "10em" }}>
                  Fem løfter, <em>sort på hvidt</em>.
                </h2>
              </div>
              <ol className="promises__list" style={{ marginTop: 40 }}>
                {promises.map((p, i) => (
                  <li key={p.title} className="promise" data-reveal style={delay(i * 110)}>
                    <span className="promise__icon">{p.icon}</span>
                    <div>
                      <p className="promise__title">{p.title}</p>
                      <p className="promise__body">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal style={delay(300)}>
              <div className="stat-card">
                <div>
                  <CountUp className="stat-card__num" to={10} />
                  <span className="stat-card__unit">Dage</span>
                </div>
                <div>
                  <p className="stat-card__title">Live på højst 10 dage</p>
                  <p className="stat-card__body">
                    Fra fem små ting til en færdig side. Rammer vi ikke datoen, får du en ekstra måneds gratis service
                    oveni.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 28 }}>
                <Cta>Book et opkald</Cta>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Uden at koste ekstra ============ */}
        <section className="section">
          <div className="section__inner bonuses">
            <div>
              <div data-reveal>
                <h2 className="section__title" style={{ marginTop: 0 }}>
                  Uden at koste <em>ekstra</em>.
                </h2>
              </div>
              <ol className="bonuses__list" style={{ marginTop: 36 }}>
                {bonuses.map((b, i) => (
                  <li key={b.title} className="bonus" data-reveal style={delay(i * 90)}>
                    <span className="bonus__num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="bonus__title">{b.title}</p>
                      <p className="bonus__body">{b.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="campaign" data-reveal style={delay(260)}>
              <span className="pill pill--blue">Kampagne</span>
              <p className="campaign__title">
                De fem bonusser følger med, <em>men kun i en begrænset periode.</em>
              </p>
              <p className="campaign__body">
                Billederne, teksterne og hele starten er med i kampagnen. Få dit gratis udkast, mens den kører.
              </p>
            </div>
          </div>
        </section>

        {/* ============ Hele pakken ============ */}
        <section className="section section--mist">
          <div className="section__inner">
            <div className="section__head" data-reveal>
              <h2 className="section__title" style={{ marginTop: 0 }}>
                Én fast pris. <em>Ingen binding</em>.
              </h2>
              <p className="section__lede">Alt det her er med, hver gang. Ingen tillæg, ingen overraskelser.</p>
            </div>
            <div className="pack" data-reveal>
              <span className="ribbon">Hele pakken</span>
              <ul className="pack__list">
                {pack.map((p) => (
                  <li key={p.title} className="pack__item">
                    <span className="promise__icon">{p.icon}</span>
                    <div>
                      <p className="promise__title">{p.title}</p>
                      <p className="promise__body">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ Jonas & Fran ============ */}
        <section className="section">
          <div className="section__inner people">
            <div data-reveal>
              <span className="pill">Menneskene bag</span>
              <h2 className="people__title">
                Mød dem, der bygger <em>din</em> side
              </h2>
              <p className="people__body">
                Atlas Iris er <strong>Jonas og Fran</strong>, to stiftere i Aarhus. Vi kunne se, at mange af byens
                bedste små forretninger enten ingen hjemmeside havde, eller havde én, der ikke gav bookinger.
              </p>
              <p className="people__body">
                Ikke fordi ejerne er ligeglade, men fordi det har været{" "}
                <strong>for dyrt, for langsomt og for besværligt</strong>. Det laver vi om på: vi bygger hurtigt,
                taler almindeligt dansk og tager en pris, der passer til en lokal forretning, ikke til en koncern.
              </p>
              <div className="people__chips">
                {["10 dage, ikke måneder", "Bygget i Aarhus", "Dansk først"].map((chip) => (
                  <span key={chip} className="people__chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="people__quote" data-reveal style={delay(150)}>
              <p className="eyebrow">Hvorfor vi gør det</p>
              <p>
                Ingen god lokal forretning skal være <em>usynlig</em> på nettet.
              </p>
              <p>Jonas &amp; Fran</p>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section section--mist">
          <div className="section__inner faq">
            <div className="section__head" data-reveal>
              <span className="pill">Inden du beslutter dig</span>
              <h2 className="section__title">
                Godt at vide, <em>før</em> du siger ja
              </h2>
              <p className="section__lede">Klare svar på det, de fleste ejere spørger os om, før de går i gang.</p>
              <div style={{ marginTop: 28 }}>
                <Cta className="btn btn--navy btn--small" href={PHONE_HREF}>
                  Stadig i tvivl? Ring til os
                </Cta>
              </div>
            </div>
            <div className="faq__list">
              {faq.map((f, i) => (
                <details key={f.q} data-reveal style={delay(i * 60)}>
                  <summary>
                    {f.q}
                    <ChevronIcon />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ============ Back cover ============ */}
      <section className="back">
        <div data-reveal>
          <div className="back__mark">
            <Monogram />
          </div>
          <h2 className="back__title">
            Gratis demo, <em>før du betaler</em>.
          </h2>
          <p className="back__trust">Ingen binding · Bygget i Aarhus</p>
          <div className="back__cta">
            <Cta className="btn btn--blue">Book et opkald</Cta>
          </div>
          <p className="back__phone">
            Eller ring direkte: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
          <p className="back__domain">atlasiris.dk</p>
        </div>
      </section>
    </main>
  );
}
