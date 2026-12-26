import { useRef } from "react";
import "./HeroOption1.css";

const WHATSAPP_URL =
  "https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India.";

type Place = {
  name: string;
  state: string;
  chipLabel: string;
  image: string;
  alt: string;
};

const PLACES: Place[] = [
  {
    name: "Tawang",
    state: "Arunachal Pradesh",
    chipLabel: "Arunachal",
    image: "/site-assets/e7a6baffd0f6fba6.webp",
    alt: "Tawang Monastery in Arunachal Pradesh",
  },
  {
    name: "Kaziranga",
    state: "Assam",
    chipLabel: "Assam",
    image: "/site-assets/2e6aa42538c52148.jpg",
    alt: "One-horned rhino and safari jeeps in Kaziranga, Assam",
  },
  {
    name: "Cherrapunji",
    state: "Meghalaya",
    chipLabel: "Meghalaya",
    image: "/site-assets/6ec28af4ddced0ab.webp",
    alt: "Waterfall and clear pool near Cherrapunji, Meghalaya",
  },
  {
    name: "Loktak Lake",
    state: "Manipur",
    chipLabel: "Manipur",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/A_view_of_Loktak_Lake.jpg/960px-A_view_of_Loktak_Lake.jpg",
    alt: "Floating phumdis on Loktak Lake, Manipur",
  },
  {
    name: "Dzukou Valley",
    state: "Nagaland",
    chipLabel: "Nagaland",
    image: "/site-assets/96b0e3ff45679f50.webp",
    alt: "Green rolling hills of Dzukou Valley, Nagaland",
  },
  {
    name: "Majuli",
    state: "Assam",
    chipLabel: "Assam",
    image: "/site-assets/178d309f684a9df5.jpg",
    alt: "Stilt house by the river on Majuli island, Assam",
  },
];

// One circular chip per state (Majuli shares Assam with Kaziranga).
const CHIPS = PLACES.slice(0, 5);

export function HeroOption1() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>(".nn-hero-card");
    const step = card ? card.offsetWidth + 18 : 260;
    scroller.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="nn-hero" aria-label="Northnest introduction">
      <div className="nn-hero-inner">
        <h1 className="nn-hero-heading">
          The Northeast of India, <em>travelled with attention.</em>
        </h1>
        <p className="nn-hero-sub">
          Slow, comfortable, community-led journeys into one of Asia&apos;s
          least-travelled corners, permits handled, small groups, and the
          people of the place at the centre.
        </p>
        <div className="nn-hero-actions">
          <a className="nn-hero-btn nn-hero-btn-primary" href="/plan">
            Plan my trip <span aria-hidden="true">→</span>
          </a>
          <a
            className="nn-hero-btn nn-hero-btn-outline"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>

        <ul className="nn-hero-chips" aria-label="States we travel to">
          {CHIPS.map((place) => (
            <li key={place.chipLabel} className="nn-hero-chip">
              <img src={place.image} alt="" loading="eager" decoding="async" />
              <span>{place.chipLabel}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="nn-hero-cards-wrap">
        <div
          className="nn-hero-cards"
          ref={scrollerRef}
          aria-label="Best places to visit in Northeast India"
        >
          {PLACES.map((place, index) => (
            <article
              key={place.name}
              className="nn-hero-card"
              style={{ "--nn-i": index } as React.CSSProperties}
            >
              <img
                src={place.image}
                alt={place.alt}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
              />
              <div className="nn-hero-card-label">
                <h2>{place.name}</h2>
                <p>
                  <span aria-hidden="true">◎</span> {place.state}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="nn-hero-controls">
          <button
            type="button"
            aria-label="Scroll places left"
            onClick={() => scrollCards(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Scroll places right"
            onClick={() => scrollCards(1)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
