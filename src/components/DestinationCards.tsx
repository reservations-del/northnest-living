import { useEffect, useRef, useState } from "react";
import { DESTINATIONS, type Destination } from "./destinations-data";
import "./DestinationCards.css";

const WHATSAPP_URL =
  "https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India.";


/** Prev/next arrows for a horizontal card row (mobile). */
export function RowArrows({ target }: { target: string }) {
  const [state, setState] = useState({ prev: true, next: false });
  useEffect(() => {
    const row = document.querySelector<HTMLElement>(target);
    if (!row) return;
    const sync = () =>
      setState({
        prev: row.scrollLeft <= 4,
        next: row.scrollLeft >= row.scrollWidth - row.clientWidth - 4,
      });
    sync();
    row.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      row.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [target]);
  const go = (dir: number) => {
    const row = document.querySelector<HTMLElement>(target);
    if (!row) return;
    const card = row.firstElementChild as HTMLElement | null;
    row.scrollBy({ left: dir * (card ? card.offsetWidth + 14 : row.clientWidth * 0.85), behavior: "smooth" });
  };
  return (
    <div className="nn-row-controls">
      <button type="button" className="nn-row-btn" aria-label="Previous cards" disabled={state.prev} onClick={() => go(-1)}>‹</button>
      <button type="button" className="nn-row-btn" aria-label="Next cards" disabled={state.next} onClick={() => go(1)}>›</button>
    </div>
  );
}

export function DestinationCard({
  d,
  selected,
  onToggle,
  onOpen,
}: {
  d: Destination;
  selected: boolean;
  onToggle: (title: string) => void;
  onOpen: (d: Destination) => void;
}) {
  return (
    <article className="nn-dcard">
      <button
        type="button"
        className="nn-dcard-media"
        onClick={() => onOpen(d)}
        aria-label={`View details of ${d.title}`}
      >
        <img src={d.image} alt={d.title} loading="lazy" decoding="async" />
        <span className="nn-dcard-chip nn-dcard-chip-loc">◎ {d.location}</span>
        <span className="nn-dcard-chip nn-dcard-chip-dur">◷ {d.duration}</span>
      </button>
      <div className="nn-dcard-body">
        <h3>{d.title}</h3>
        {d.description && <p>{d.description}</p>}
        <div className="nn-dcard-foot">
          <button type="button" className="nn-dcard-details" onClick={() => onOpen(d)}>
            Details
          </button>
          <button
            type="button"
            className={"nn-dcard-add" + (selected ? " is-added" : "")}
            aria-pressed={selected}
            onClick={() => onToggle(d.title)}
          >
            {selected ? "✓ Added" : "Add to trip"}
          </button>
          <button
            type="button"
            className="nn-dcard-arrow"
            aria-label={`Open ${d.title} details`}
            onClick={() => onOpen(d)}
          >
            →
          </button>
        </div>
      </div>
    </article>
  );
}

export function DestinationModal({
  d,
  selected,
  onToggle,
  onClose,
}: {
  d: Destination;
  selected: boolean;
  onToggle: (title: string) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="nn-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="nn-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${d.title} details`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="nn-modal-close" aria-label="Close details" onClick={onClose}>
          ✕
        </button>
        <div className="nn-modal-media">
          <img src={d.image} alt={d.title} />
          <span className="nn-dcard-chip nn-dcard-chip-loc">◎ {d.location}</span>
          <span className="nn-dcard-chip nn-dcard-chip-dur">◷ {d.duration}</span>
        </div>
        <div className="nn-modal-body">
          <p className="nn-modal-eyebrow">{d.location}</p>
          <h3>{d.title}</h3>
          {d.description ? (
            <>
              <h4>What you will see</h4>
              <ul className="nn-modal-highlights">
                {d.description
                  .split(/\s{2,}|,\s*/)
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((h) => (
                    <li key={h}>{h}</li>
                  ))}
              </ul>
            </>
          ) : (
            <p>
              A {d.duration.toLowerCase()} experience in {d.location}, planned with local hosts,
              permits and logistics handled by Northnest.
            </p>
          )}
          {(d.difficulty || d.idealSeason.length > 0 || d.ageGroup.length > 0 || d.transport.length > 0 || d.stay.length > 0 || d.food.length > 0 || d.idealFor.length > 0 || d.nearby) && (
            <dl className="nn-modal-facts">
              {d.difficulty && (<div><dt>Difficulty</dt><dd>{d.difficulty}</dd></div>)}
              {d.idealSeason.length > 0 && (<div><dt>Best season</dt><dd>{d.idealSeason.join(", ")}</dd></div>)}
              {d.ageGroup.length > 0 && (<div><dt>Age group</dt><dd>{d.ageGroup.join(", ")}</dd></div>)}
              {d.transport.length > 0 && (<div><dt>Getting around</dt><dd>{d.transport.join(", ")}</dd></div>)}
              {d.stay.length > 0 && (<div><dt>Stay options</dt><dd>{d.stay.join(", ")}</dd></div>)}
              {d.food.length > 0 && (<div><dt>Food</dt><dd>{d.food.join(", ")}</dd></div>)}
              {d.idealFor.length > 0 && (<div><dt>Ideal for</dt><dd>{d.idealFor.join(", ")}</dd></div>)}
              {d.nearby && (<div><dt>Nearby</dt><dd>{d.nearby}</dd></div>)}
            </dl>
          )}
          {d.tags.length > 0 && (
            <div className="nn-modal-tags">
              {d.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
          <div className="nn-modal-actions">
            <button
              type="button"
              className={"btn btn-primary" + (selected ? " is-added" : "")}
              aria-pressed={selected}
              onClick={() => onToggle(d.title)}
            >
              {selected ? "✓ Added to trip" : "＋ Add to trip"}
            </button>
            <a className="btn btn-ghost" href="/plan">
              Plan this trip →
            </a>
            <a className="btn btn-ghost" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Animated dotted route that draws itself as the section scrolls. */
export function DottedRoute() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const path = svg.querySelector("path");
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `2 10`;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = svg.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height * 0.6)),
      );
      path.style.strokeDashoffset = String(len * (1 - progress));
      svg.style.setProperty("--nn-route-progress", String(progress));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <svg
      ref={ref}
      className="nn-dotted-route"
      viewBox="0 0 1200 900"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M40,120 C300,20 420,260 640,200 S980,60 1160,180 C980,300 760,300 620,430 S300,560 90,520 C320,640 620,600 820,700 S1080,820 1160,780"
        fill="none"
        stroke="#c79a3b"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DestinationsGrid({
  state,
  selectedTrips,
  onToggleTrip,
  featuredIds,
}: {
  state?: string;
  selectedTrips: string[];
  onToggleTrip: (title: string) => void;
  featuredIds?: string[];
}) {
  const [open, setOpen] = useState<Destination | null>(null);
  const [query, setQuery] = useState("");
  const stateName: Record<string, string> = {
    arunachal: "Arunachal Pradesh",
    assam: "Assam",
    meghalaya: "Meghalaya",
    nagaland: "Nagaland",
  };
  const base = featuredIds
    ? featuredIds
        .map((id) => DESTINATIONS.find((d) => d.id === id))
        .filter((d): d is Destination => Boolean(d))
    : state
      ? stateName[state]
        ? DESTINATIONS.filter((d) => d.location.endsWith(stateName[state]))
        : []
      : DESTINATIONS;
  const list = query.trim()
    ? base.filter((d) =>
        `${d.title} ${d.location} ${d.tags.join(" ")}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : base;

  return (
    <div className="nn-dgrid-wrap">
      {!featuredIds && (
        <label className="nn-dsearch">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations, places, experiences…"
            aria-label="Search destinations"
          />
        </label>
      )}
      {list.length === 0 && (
        <div className="nn-dempty">
          <h3>No day experiences here yet</h3>
          <p>
            We are still adding experiences for this state. Tell us where you want to go and we
            will build it into your trip.
          </p>
          <a className="btn btn-primary" href="/plan">Plan my trip →</a>{" "}
          <a className="btn btn-ghost" href="/destinations">See all destinations</a>
        </div>
      )}
      <RowArrows target=".nn-dgrid" />
      <div className="nn-dgrid">
        {list.map((d) => (
          <DestinationCard
            key={d.id}
            d={d}
            selected={selectedTrips.includes(d.title)}
            onToggle={onToggleTrip}
            onOpen={setOpen}
          />
        ))}
      </div>
      {open && (
        <DestinationModal
          d={open}
          selected={selectedTrips.includes(open.title)}
          onToggle={onToggleTrip}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

const JOURNEY_STEPS = [
  { n: "01", title: "Tell us your dates", text: "One conversation on WhatsApp or the plan form — where, when, how slow." },
  { n: "02", title: "We design the route", text: "Stays, drives and day experiences pinned to exact places, priced transparently." },
  { n: "03", title: "Permits handled", text: "Inner Line Permits, safety and logistics sorted before you arrive." },
  { n: "04", title: "Travel with locals", text: "Community hosts, small groups, and a named person reachable throughout." },
];

/** Journey explained card-wise, dotted route drawing card to card on scroll. */
export function JourneyRouteSteps() {
  return (
    <section className="nn-journey-steps" aria-label="How your journey comes together">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Your journey, step by step</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">
            Follow the dotted route
          </span>
        </div>
        <div className="nn-steps-wrap">
          <DottedRoute />
          <RowArrows target=".nn-steps" />
          <ol className="nn-steps">
            {JOURNEY_STEPS.map((s) => (
              <li key={s.n} className="nn-step">
                <span className="nn-step-dot" aria-hidden="true" />
                <span className="nn-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a className="btn btn-primary" href="/plan">
            Start step one →
          </a>
        </div>
      </div>
    </section>
  );
}
