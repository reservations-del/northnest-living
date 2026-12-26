import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useSiteMenu } from "../lib/use-site-menu";
import capturedCSS from "../styles/pages/destinations.css?raw";
import { DestinationsGrid } from "../components/DestinationCards";

export const Route = createFileRoute("/destinations")({
  head: () => ({ meta: [
    { title: "Destinations | Day Experiences Across Northeast India, Northnest" },
    { name: "description", content: "Explore local day experiences across Northeast India and filter them by state before planning a trip." },
    { property: "og:title", content: "Destinations | Day Experiences Across Northeast India, Northnest" },
    { property: "og:description", content: "Explore local day experiences across Northeast India and filter them by state before planning a trip." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  validateSearch: z.object({ state: z.string().optional() }),
  staticData: { importedDocument: { html: { "className": "lora_22b62962-module__uMQZXq__variable manrope_59df1c12-module__oxVZlW__variable", "lang": "en" }, body: { "style": { "--img-footer-scenery": "url(\"/site-assets/e980c663bf389997.webp\")" } as import("react").CSSProperties } } },
  component: Index,
});

function Index() {
  const mobileMenu = useSiteMenu();
  const { state: rawState } = Route.useSearch();
  const state = ["arunachal", "assam", "meghalaya", "nagaland", "manipur", "mizoram", "tripura"].includes(rawState ?? "") ? rawState : undefined;
  const [selectedTrips, setSelectedTrips] = useState<string[]>([]);
  const toggleTrip = (title: string) => setSelectedTrips((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <div hidden />
      <div className="page-escapes">
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a href="/journeys">Journeys</a>
              <a href="/plan">Plan Your Trip</a>
              <a className="active" aria-current="page" href="#">Destinations</a>
              <div className="nav-dd relative">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="741">
                  <a href="/how-it-works" role="menuitem">How It Works<span className="dd-sub">How a journey comes together</span></a>
                  <a href="/about" role="menuitem">About<span className="dd-sub">Who we are</span></a>
                </div>
              </div>
            </nav>
            <div className="nav-cta items-center gap-[0.6rem]">
              <a className="nav-phone items-center gap-[0.4rem] whitespace-nowrap [font-size:0.9rem] [font-weight:600]" aria-label="Call Northnest on +91 99540 65459" href="tel:+919954065459">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <span>+91 99540 65459</span>
              </a>
              <a className="btn btn-gold items-center rounded-[999px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan">Plan my trip</a>
              <button className="menu-toggle [background:0px_0px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer]" id="menuToggle" aria-label={mobileMenu.isOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenu.isOpen} aria-controls="navDrawer" ref={mobileMenu.triggerRef} onClick={mobileMenu.toggle}>
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>
        <div className={"nav-scrim [@media(max-width:949px)]:fixed [@media(max-width:949px)]:[background:rgba(43,46,38,0.45)] [@media(max-width:949px)]:[inset:0px] [@media(max-width:949px)]:[z-index:90]" + (mobileMenu.isOpen ? " show" : "")} aria-hidden="true" onClick={mobileMenu.close} />
        <ImportedAsideMenu isOpen={mobileMenu.isOpen} onClose={mobileMenu.close} />
        <main id="top">
          <section className="hero [color:var(--cream-light)] [overflow:hidden]" style={{ padding: "0px" }}>
            <img className="object-cover [max-width:100%] [z-index:0]" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="A one-horned rhino grazing in golden morning mist in Assam" fetchPriority="high" decoding="async" sizes="100vw" srcSet="/site-assets/576b0f3dffa846ba.avif 640w, /site-assets/14b650d3b5c4e377.avif 750w, /site-assets/5c6edf29ebacf5ab.avif 828w, /site-assets/4ba2bd7013f5c93b.avif 1080w, /site-assets/1a4548bb69fe741f.avif 1200w, /site-assets/3e0f57213237be2d.avif 1920w, /site-assets/59d36f967f4818f3.avif 2048w, /site-assets/cf1c88300df5a755.avif 3840w" src="/site-assets/cf1c88300df5a755.avif" />
            <div className="wrap hero-inner relative [z-index:2] [@media(max-width:640px)]:text-center">
              <h1>Destinations, <span className="serif-i [color:rgb(221,178,87)]">a day, done well.</span></h1>
              <p>Single activities pinned to an exact place, from a boat hour to a tea-garden morning. Filter by state, see each one on the map, add the ones you want, and we will build a trip around them.</p>
            </div>
          </section>
          <div className="escapes-filter sticky [backdrop-filter:blur(12px)] [background:rgba(230,221,201,0.92)] [border-bottom:1px_solid_var(--line)] [z-index:40]">
            <div className="wrap">
              <div className={"\x66ilter-row items-center [gap:0.5rem]"} role="group" aria-label="Filter by state">
                <span className="lbl min-w-[52px] uppercase [color:var(--ink-soft)] [font-size:0.7rem] [font-weight:600] [letter-spacing:0.12em]">State</span>
                <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (!state ? " active" : "")} to="/destinations" search={{}}>All</Link>
                <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "arunachal" ? " active" : "")} to="/destinations" search={{ state: "arunachal" }}>Arunachal Pradesh</Link>
                <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "assam" ? " active" : "")} to="/destinations" search={{ state: "assam" }}>Assam</Link>
                <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "meghalaya" ? " active" : "")} to="/destinations" search={{ state: "meghalaya" }}>Meghalaya</Link>
                <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "nagaland" ? " active" : "")} to="/destinations" search={{ state: "nagaland" }}>Nagaland</Link>
              </div>
            </div>
          </div>
          <section className="escapes-body"><div className="wrap">
            <p className="count [font-size:0.86rem] [font-weight:600]"><strong>{state === "arunachal" ? 16 : state === "assam" ? 13 : state === "meghalaya" ? 9 : state === "nagaland" ? 4 : state ? 0 : 42}</strong> destinations — tap Details on any card to see what is included</p>
            {selectedTrips.length > 0 && <div className="trip-selection-summary" aria-live="polite"><div><strong>{selectedTrips.length} {selectedTrips.length === 1 ? "experience" : "experiences"} added to your trip</strong><p>{selectedTrips.join(" · ")}</p></div><Link className="btn btn-primary" to="/plan" search={{ selected: selectedTrips.join("||") }}>Plan this trip</Link><button type="button" onClick={() => selectedTrips.forEach(toggleTrip)}>Clear</button></div>}
            <DestinationsGrid state={state} selectedTrips={selectedTrips} onToggleTrip={toggleTrip} />
          </div></section>
          <section className="escapes-cross scenic-outro text-center [color:var(--ink)]">
            <div className="wrap">
              <p>Prefer a fuller trip? Browse <a href="/journeys">our journeys</a> to see routes that already fold these activities into a few well-held days.</p>
            </div>
          </section>
        </main>
        <ImportedFooterExplore />
      </div>
      <a className="wa-float rounded-[50%] h-[58px] place-items-center fixed right-[20px] w-[58px] [background:rgb(37,211,102)] [bottom:calc(20px_+_max(var(--tray-h,0px),env(safe-area-inset-bottom,0px)))] [box-shadow:rgba(0,0,0,0.35)_0px_10px_28px_-8px] [transition:transform_0.2s] [z-index:80]" aria-label="Message Northnest on WhatsApp" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
      <nav className="contact-bar [@media(max-width:640px)]:gap-[8px] [@media(max-width:640px)]:fixed [@media(max-width:640px)]:[background:var(--cream)] [@media(max-width:640px)]:[border-top:1px_solid_var(--line-strong)] [@media(max-width:640px)]:[box-shadow:rgba(0,0,0,0.25)_0px_-8px_24px_-12px] [@media(max-width:640px)]:[inset:auto_0px_0px] [@media(max-width:640px)]:[z-index:80]" aria-label="Contact Northnest">
        <a className="contact-bar-wa [@media(max-width:640px)]:items-center [@media(max-width:640px)]:rounded-[999px] [@media(max-width:640px)]:justify-center [@media(max-width:640px)]:min-h-[46px] [@media(max-width:640px)]:[background:rgb(14,122,62)] [@media(max-width:640px)]:[font-size:0.95rem] [@media(max-width:640px)]:[font-weight:600] [@media(max-width:640px)]:[gap:0.5rem]" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>WhatsApp us</a>
        <a className="contact-bar-call [@media(max-width:640px)]:items-center [@media(max-width:640px)]:rounded-[999px] [@media(max-width:640px)]:justify-center [@media(max-width:640px)]:min-h-[46px] [@media(max-width:640px)]:[background:var(--green-deep)] [@media(max-width:640px)]:[font-size:0.95rem] [@media(max-width:640px)]:[font-weight:600] [@media(max-width:640px)]:[gap:0.5rem]" href="tel:+919954065459"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" /></svg>Call</a>
      </nav>
    </>
  );
}

function ImportedAsideMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <aside className={"nav-drawer " + (isOpen ? "show " : "") + "[@media(max-width:949px)]:flex-col [@media(max-width:949px)]:fixed [@media(max-width:949px)]:w-[min(82vw,330px)] [@media(max-width:949px)]:[background:var(--paper)] [@media(max-width:949px)]:[border-left:1px_solid_var(--line)] [@media(max-width:949px)]:[bottom:0px] [@media(max-width:949px)]:[box-shadow:rgba(44,74,46,0.5)_-18px_0px_50px_-28px] [@media(max-width:949px)]:[overflow-y:auto] [@media(max-width:949px)]:[overscroll-behavior:contain] [@media(max-width:949px)]:[right:0px] [@media(max-width:949px)]:[top:0px] [@media(max-width:949px)]:[z-index:91]"} id="navDrawer" aria-label="Menu" aria-hidden={!isOpen} inert={!isOpen}>
      <div className="nav-drawer-head [@media(max-width:949px)]:items-center [@media(max-width:949px)]:flex-none [@media(max-width:949px)]:h-[74px] [@media(max-width:949px)]:justify-between [@media(max-width:949px)]:[border-bottom:1px_solid_var(--line)] [@media(max-width:949px)]:[gap:1rem]">
        <span className="[@media(max-width:949px)]:uppercase [@media(max-width:949px)]:[color:var(--gold-text)] [@media(max-width:949px)]:[font-size:0.74rem] [@media(max-width:949px)]:[font-weight:600] [@media(max-width:949px)]:[letter-spacing:0.14em]">Menu</span>
        <button className="nav-drawer-close [@media(max-width:949px)]:rounded-[10px] [@media(max-width:949px)]:flex-none [@media(max-width:949px)]:h-[38px] [@media(max-width:949px)]:place-items-center [@media(max-width:949px)]:w-[38px] [@media(max-width:949px)]:[background:0px_0px] [@media(max-width:949px)]:[border-color:currentcolor] [@media(max-width:949px)]:[border-image:none] [@media(max-width:949px)]:[border-style:none] [@media(max-width:949px)]:[border-width:medium] [@media(max-width:949px)]:[color:var(--green)] [@media(max-width:949px)]:[cursor:pointer]" type="button" aria-label="Close menu" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav className="nav-drawer-links [@media(max-width:949px)]:flex-col" aria-label="Mobile" onClick={onClose}>
        <a href="/">Home</a>
        <a href="/journeys">Journeys</a>
        <a href="/plan">Plan Your Trip</a>
        <a className="active" aria-current="page" href="#">Destinations</a>
        <a href="/how-it-works">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center rounded-[999px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:[width:100%]" href="/plan">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedSection({ state, selectedTrips, onToggleTrip }: { state: string | undefined; selectedTrips: string[]; onToggleTrip: (title: string) => void }) {
  return (
    <section className="escapes-body">
      <div className="wrap">
        <p className="count [font-size:0.86rem] [font-weight:600]"><strong>{state === "arunachal" ? 16 : state === "assam" ? 13 : state === "meghalaya" ? 9 : state === "nagaland" ? 4 : state ? 0 : 42}</strong> destinations</p>
        {selectedTrips.length > 0 && <div className="trip-selection-summary" aria-live="polite"><div><strong>{selectedTrips.length} {selectedTrips.length === 1 ? "experience" : "experiences"} added to your trip</strong><p>{selectedTrips.join(" · ")}</p></div><Link className="btn btn-primary" to="/plan" search={{ selected: selectedTrips.join("||") }}>Plan this trip</Link><button type="button" onClick={() => selectedTrips.forEach(onToggleTrip)}>Clear</button></div>}
        <div className="escape-grid gap-[1.4rem]">
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/e7a6baffd0f6fba6.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Tawang, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/855577ff-8eee-49ec-a63c-87339f433d37">A Day at Tawang</a>
              </h3>
              <p>Tawang Monastery Buddha Park War memorial Army Light show</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Heritage &amp; History</span>
                <span>Food &amp; Culinary</span>
                <span>Handloom &amp; Craft</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Wellness &amp; Slow Travel</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/855577ff-8eee-49ec-a63c-87339f433d37">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("A Day at Tawang")} onClick={() => onToggleTrip("A Day at Tawang")}>{selectedTrips.includes("A Day at Tawang") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/817fe3370915ebcb.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Tawang, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/3ad85b43-e13b-42c1-8b51-30217ebe87c5">Bum La Pass</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Heritage &amp; History</span>
                <span>Food &amp; Culinary</span>
                <span>Handloom &amp; Craft</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/3ad85b43-e13b-42c1-8b51-30217ebe87c5">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Bum La Pass")} onClick={() => onToggleTrip("Bum La Pass")}>{selectedTrips.includes("Bum La Pass") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/b7d2712949a045a2.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/4a5b7165-db18-4ace-b47c-ced1e55de510">Chug Valley experience</a>
              </h3>
              <p>Lunch in Damu's heritage restaurant.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Festival</span>
                <span>Food &amp; Culinary</span>
                <span>Wellness &amp; Slow Travel</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/4a5b7165-db18-4ace-b47c-ced1e55de510">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Chug Valley experience")} onClick={() => onToggleTrip("Chug Valley experience")}>{selectedTrips.includes("Chug Valley experience") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/a79cf4f3e4e51175.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/ebc657b7-84f2-4da7-b898-86f29033b1ed">Dirang Village experience</a>
              </h3>
              <p>A slow experience and a picnic day.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Sightseeing</span>
                <span>Viewpoint</span>
                <span>Tribal Village Visit</span>
                <span>Cultural Immersion</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/ebc657b7-84f2-4da7-b898-86f29033b1ed">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Dirang Village experience")} onClick={() => onToggleTrip("Dirang Village experience")}>{selectedTrips.includes("Dirang Village experience") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/7f31c749dc25bac5.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/9370b7af-ac4d-47c4-ba95-15e3815ce970">Eaglenest Sanctuary</a>
              </h3>
              <p>Home to the indegenous 'Bugun Liochicla' named after the Bugun tribe in Arunachal Pradesh found only in Eaglenest Sanctuary in the whole world.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Birdwatching</span>
                <span>Trekking</span>
                <span>Tribal Village Visit</span>
                <span>Photography</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Forest Lake</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/9370b7af-ac4d-47c4-ba95-15e3815ce970">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Eaglenest Sanctuary")} onClick={() => onToggleTrip("Eaglenest Sanctuary")}>{selectedTrips.includes("Eaglenest Sanctuary") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/38b4d868e9b8acb6.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/9b80e7a2-fa27-4279-b0f4-4f59d052930b">Gonkarla Lake</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Road Trip</span>
                <span>Lake &amp; Island</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/9b80e7a2-fa27-4279-b0f4-4f59d052930b">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Gonkarla Lake")} onClick={() => onToggleTrip("Gonkarla Lake")}>{selectedTrips.includes("Gonkarla Lake") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/5bb8db9697a962b7.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/2d24050e-2fd9-44d1-ba78-b83634d0be2c">Jang Village experience</a>
              </h3>
              <p>Nuranang Waterfall visit (Tallest plunge in Arunachal Pradesh) Visit to Chakzam Bridge.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Photography</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Waterfall &amp; Nature Walk</span>
                <span>Heritage &amp; History</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/2d24050e-2fd9-44d1-ba78-b83634d0be2c">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Jang Village experience")} onClick={() => onToggleTrip("Jang Village experience")}>{selectedTrips.includes("Jang Village experience") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/8db5ce6206b346a9.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/913ae6a7-b713-4c6a-97cf-9297f6d6f375">Jithang Valley Trek</a>
              </h3>
              <p>Mago Valley Gonkarla Lake Chuna Valley</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Camping</span>
                <span>Trekking</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/913ae6a7-b713-4c6a-97cf-9297f6d6f375">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Jithang Valley Trek")} onClick={() => onToggleTrip("Jithang Valley Trek")}>{selectedTrips.includes("Jithang Valley Trek") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/5521aa15e7657d9f.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Tawang, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/b8e8e218-b460-4edb-8fb6-2f6cc74de721">Khinzamani - The Holy tree of Dalai Lama</a>
              </h3>
              <p>No Foreigners allowed</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Wellness &amp; Slow Travel</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/b8e8e218-b460-4edb-8fb6-2f6cc74de721">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Khinzamani - The Holy tree of Dalai Lama")} onClick={() => onToggleTrip("Khinzamani - The Holy tree of Dalai Lama")}>{selectedTrips.includes("Khinzamani - The Holy tree of Dalai Lama") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/16d16dce99865974.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/7e8330ac-9683-4159-a036-a58f2ade8a91">Mago Valley</a>
              </h3>
              <p>Gonkarla Lake Chuna Valley Jithang valley trek</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Road Trip</span>
                <span>Photography</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Tribal Village Visit</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/7e8330ac-9683-4159-a036-a58f2ade8a91">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Mago Valley")} onClick={() => onToggleTrip("Mago Valley")}>{selectedTrips.includes("Mago Valley") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/15778614262df1cc.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/71452196-5880-4e2a-a849-3f590e88e29f">Mandala Top</a>
              </h3>
              <p>Beautiful roads and views of the hills and valleys.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Road Trip</span>
                <span>Sightseeing and Viewpoints</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/71452196-5880-4e2a-a849-3f590e88e29f">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Mandala Top")} onClick={() => onToggleTrip("Mandala Top")}>{selectedTrips.includes("Mandala Top") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/1bb7d82a2dda97c1.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Seijosa, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/0f8a4e6d-24ca-4e1f-8540-088aaa9e1bbb">Pakke Tiger Reserve</a>
              </h3>
              <p>Do not promise guaranteed animal sightings.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Birdwatching</span>
                <span>Tribal Village Visit</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/0f8a4e6d-24ca-4e1f-8540-088aaa9e1bbb">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Pakke Tiger Reserve")} onClick={() => onToggleTrip("Pakke Tiger Reserve")}>{selectedTrips.includes("Pakke Tiger Reserve") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/35da12d96567db46.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/d36ef093-345f-4f56-bf71-3294ebd03cfe">Sangti Valley</a>
              </h3>
              <p>Can be added as a slow day in the valley.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Tribal Village Visit</span>
                <span>Festival</span>
                <span>Camping</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Forest walk</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/d36ef093-345f-4f56-bf71-3294ebd03cfe">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Sangti Valley")} onClick={() => onToggleTrip("Sangti Valley")}>{selectedTrips.includes("Sangti Valley") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/b602da29982a64dc.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/22b9a5d9-0c45-4045-ab78-b3434e038bc8">Shergaon</a>
              </h3>
              <p>Nearest town in Arunachal from Guwahati.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wellness &amp; Slow Travel</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/22b9a5d9-0c45-4045-ab78-b3434e038bc8">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Shergaon")} onClick={() => onToggleTrip("Shergaon")}>{selectedTrips.includes("Shergaon") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/9e97c4cea1666add.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Kameng, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/c520911f-50e4-4c6a-aeaa-2371797ed788">Thembang Village</a>
              </h3>
              <p>Fortified historical village made up of stones entirely.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Heritage &amp; History</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Photography</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Birdwatching</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/c520911f-50e4-4c6a-aeaa-2371797ed788">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Thembang Village")} onClick={() => onToggleTrip("Thembang Village")}>{selectedTrips.includes("Thembang Village") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/8b029fa6a95cc6eb.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Tawang, Arunachal Pradesh</span>
              <h3>
                <a href="/journeys/e9568021-7233-4f58-9a4f-589c128908a6">Zemithang Village</a>
              </h3>
              <p>Gorsam Stupa</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Cycling</span>
                <span>Heritage &amp; History</span>
                <span>Waterfall &amp; Nature Walk</span>
                <span>Monastery &amp; Spiritual</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Birdwatching</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/e9568021-7233-4f58-9a4f-589c128908a6">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Zemithang Village")} onClick={() => onToggleTrip("Zemithang Village")}>{selectedTrips.includes("Zemithang Village") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/29893fb7ce39ed9b.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Majuli, Assam</span>
              <h3>
                <a href="/journeys/ad5e1ae7-69e5-4059-bd1d-a80e164fc42f">Cultural Arts of Majuli</a>
              </h3>
              <p>Cultural arts</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/ad5e1ae7-69e5-4059-bd1d-a80e164fc42f">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Cultural Arts of Majuli")} onClick={() => onToggleTrip("Cultural Arts of Majuli")}>{selectedTrips.includes("Cultural Arts of Majuli") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/fb695b6f32cc73b1.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Jorhat, Assam</span>
              <h3>
                <a href="/journeys/c51710f4-2534-4626-bbef-637fc8fa3c7e">Hoolock Gibbon Sanctuary</a>
              </h3>
              <p>It is an early morning experience.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Birdwatching</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/c51710f4-2534-4626-bbef-637fc8fa3c7e">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Hoolock Gibbon Sanctuary")} onClick={() => onToggleTrip("Hoolock Gibbon Sanctuary")}>{selectedTrips.includes("Hoolock Gibbon Sanctuary") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/e5d0e72787986145.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Guwahati, Assam</span>
              <h3>
                <a href="/journeys/bc53472c-9948-420c-b5fd-175caf6d22a1">Kamakhya Temple Run</a>
              </h3>
              <p>VIP darshan is booked online exactly 7 days before the darshan in the official Kamakhya temple website.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/bc53472c-9948-420c-b5fd-175caf6d22a1">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Kamakhya Temple Run")} onClick={() => onToggleTrip("Kamakhya Temple Run")}>{selectedTrips.includes("Kamakhya Temple Run") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/b45343ae1ec56320.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Golaghat, Assam</span>
              <h3>
                <a href="/journeys/187958bd-c68f-47fe-aa5c-34912aa59f5d">Karbi cultural expereince</a>
              </h3>
              <p>It is an immersive Karbi village expereince.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural Immersion</span>
                <span>Tribal Village Visit</span>
                <span>Food &amp; Culinary</span>
                <span>Handloom &amp; Craft</span>
                <span>Wellness &amp; Slow Travel</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/187958bd-c68f-47fe-aa5c-34912aa59f5d">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Karbi cultural expereince")} onClick={() => onToggleTrip("Karbi cultural expereince")}>{selectedTrips.includes("Karbi cultural expereince") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/2e6aa42538c52148.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Golaghat, Assam</span>
              <h3>
                <a href="/journeys/f9121de3-7569-4b39-a80e-648ce6f52135">Kaziranga Jeep Safari</a>
              </h3>
              <p>Morning time: 7.30 am Afternoon time: 1.30 pm Safari can last upto 3-4 hours depending on the guest's interest.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Birdwatching</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/f9121de3-7569-4b39-a80e-648ce6f52135">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Kaziranga Jeep Safari")} onClick={() => onToggleTrip("Kaziranga Jeep Safari")}>{selectedTrips.includes("Kaziranga Jeep Safari") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/cd4d0fe66e69d1c5.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Sonitpur, Assam</span>
              <h3>
                <a href="/journeys/cd3c9336-98cc-4ae8-ad7f-56c409b7ea54">Leisure Rafting in Nameri National Park</a>
              </h3>
              <p>Leisure rafting: No rapids, easy for all.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>River Rafting</span>
                <span>Birdwatching</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/cd3c9336-98cc-4ae8-ad7f-56c409b7ea54">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Leisure Rafting in Nameri National Park")} onClick={() => onToggleTrip("Leisure Rafting in Nameri National Park")}>{selectedTrips.includes("Leisure Rafting in Nameri National Park") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/3a3ccf5bd72e8b81.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Nameri, Assam</span>
              <h3>
                <a href="/journeys/b7cc595c-9edf-478a-a564-1548571d27ec">Nameri Forest Walk</a>
              </h3>
              <p>It is a 6 km hike and not a trek.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Birdwatching</span>
                <span>Trekking</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/b7cc595c-9edf-478a-a564-1548571d27ec">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Nameri Forest Walk")} onClick={() => onToggleTrip("Nameri Forest Walk")}>{selectedTrips.includes("Nameri Forest Walk") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/0314e50248704f60.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Guwahati, Assam</span>
              <h3>
                <a href="/journeys/9f25670f-1a48-470b-8c45-b4ee657aa894">Pobitora Wildlife Sanctuary</a>
              </h3>
              <p>Pobitora Safari timings in morning and afternoon according to the official website.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Photography</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/9f25670f-1a48-470b-8c45-b4ee657aa894">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Pobitora Wildlife Sanctuary")} onClick={() => onToggleTrip("Pobitora Wildlife Sanctuary")}>{selectedTrips.includes("Pobitora Wildlife Sanctuary") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/6c5e5fc0391cb538.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Sonitpur, Assam</span>
              <h3>
                <a href="/journeys/f2c39d7c-7c5d-4c15-800c-ee6f48466c56">River Dolphin Boat Safari</a>
              </h3>
              <p>Leisurely experience on the Brahmaputra river.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife &amp; Safari</span>
                <span>Birdwatching</span>
                <span>Leisure expereince</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/f2c39d7c-7c5d-4c15-800c-ee6f48466c56">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("River Dolphin Boat Safari")} onClick={() => onToggleTrip("River Dolphin Boat Safari")}>{selectedTrips.includes("River Dolphin Boat Safari") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/ed49a44a5825291f.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Chirang, Assam</span>
              <h3>
                <a href="/journeys/66f4e8e3-f349-4602-82aa-47fa0e8cbe4c">Safari at Manas National Park</a>
              </h3>
              <p>Additional experience of Golden langur sighting</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Wildlife</span>
                <span>Safari</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/66f4e8e3-f349-4602-82aa-47fa0e8cbe4c">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Safari at Manas National Park")} onClick={() => onToggleTrip("Safari at Manas National Park")}>{selectedTrips.includes("Safari at Manas National Park") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/1ca677c411110ad8.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Sivasagar, Assam</span>
              <h3>
                <a href="/journeys/71c47d16-02bc-45a7-bf40-cbf7d8ccb33f">Sivasagar: History of Ahom kingdom &amp; Archeological sites</a>
              </h3>
              <p>Charaideo Moidams</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Archaeological and History</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/71c47d16-02bc-45a7-bf40-cbf7d8ccb33f">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Sivasagar: History of Ahom kingdom & Archeological sites")} onClick={() => onToggleTrip("Sivasagar: History of Ahom kingdom & Archeological sites")}>{selectedTrips.includes("Sivasagar: History of Ahom kingdom & Archeological sites") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/6611bfea46e7e415.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Assam</span>
              <h3>
                <a href="/journeys/8eca34cc-40b9-4f2e-9fdd-2d919dd38aa9">Teas of Assam</a>
              </h3>
              <p>Lunch can be arranged in a nearby resort.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Under 2 hours</span>
                  <a href="/journeys/8eca34cc-40b9-4f2e-9fdd-2d919dd38aa9">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Teas of Assam")} onClick={() => onToggleTrip("Teas of Assam")}>{selectedTrips.includes("Teas of Assam") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/178d309f684a9df5.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Majuli, Assam</span>
              <h3>
                <a href="/journeys/68ea59c4-a039-452b-9c1a-04660a509fcf">Village visit in Majuli Island</a>
              </h3>
              <p>Satra visit, Samuguri Satra, Jorhat</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/68ea59c4-a039-452b-9c1a-04660a509fcf">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Village visit in Majuli Island")} onClick={() => onToggleTrip("Village visit in Majuli Island")}>{selectedTrips.includes("Village visit in Majuli Island") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/7255138024db0ffb.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/87cac0d8-48da-4283-be0b-c38370f5dadb">Arwah Caves</a>
              </h3>
              <p>Sohra waterfall and picnic</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Caving experience</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/87cac0d8-48da-4283-be0b-c38370f5dadb">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Arwah Caves")} onClick={() => onToggleTrip("Arwah Caves")}>{selectedTrips.includes("Arwah Caves") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/c78deb8c7739e1c8.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">West Jaintia Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/645f6228-5a1c-4d5b-9b26-881aa693fe50">Boating in the crystal clear waters of Dawki</a>
              </h3>
              <p>Shnongpdeng river activities, Jowai waterfalls, Indo-Bangadesh border.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Boating</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Under 2 hours</span>
                  <a href="/journeys/645f6228-5a1c-4d5b-9b26-881aa693fe50">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Boating in the crystal clear waters of Dawki")} onClick={() => onToggleTrip("Boating in the crystal clear waters of Dawki")}>{selectedTrips.includes("Boating in the crystal clear waters of Dawki") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/c42d90cbf535c83a.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/511ebb19-4326-4e40-a07f-c62fbfa4be07">Khasi Local Music</a>
              </h3>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/511ebb19-4326-4e40-a07f-c62fbfa4be07">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Khasi Local Music")} onClick={() => onToggleTrip("Khasi Local Music")}>{selectedTrips.includes("Khasi Local Music") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/448b814dd85e66d1.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Jaintia Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/91500205-3222-45f7-9b28-77038976855c">Krem Chympe</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cave rafting</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/91500205-3222-45f7-9b28-77038976855c">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Krem Chympe")} onClick={() => onToggleTrip("Krem Chympe")}>{selectedTrips.includes("Krem Chympe") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/075b11a41712512d.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/cdc95ed9-284b-4d01-9db8-e5ab378e0dbf">Mawlyngbna water escape</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Water Adventure</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/cdc95ed9-284b-4d01-9db8-e5ab378e0dbf">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Mawlyngbna water escape")} onClick={() => onToggleTrip("Mawlyngbna water escape")}>{selectedTrips.includes("Mawlyngbna water escape") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/d5d2eaac85235906.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/6e3a2d7e-9e61-48d3-8415-9edbdee7e29a">Mawphlang Sacred Grove</a>
              </h3>
              <p>Leisurely expereince.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Forest walk</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/6e3a2d7e-9e61-48d3-8415-9edbdee7e29a">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Mawphlang Sacred Grove")} onClick={() => onToggleTrip("Mawphlang Sacred Grove")}>{selectedTrips.includes("Mawphlang Sacred Grove") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/e0f0e86935279d80.jpg\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/8644566b-74da-4e83-aa56-d8d2c7adfe5b">Nongriat Living root bridge trek</a>
              </h3>
              <p>Full day trek/ Half day trek</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Nature trek</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/8644566b-74da-4e83-aa56-d8d2c7adfe5b">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Nongriat Living root bridge trek")} onClick={() => onToggleTrip("Nongriat Living root bridge trek")}>{selectedTrips.includes("Nongriat Living root bridge trek") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/6ec28af4ddced0ab.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/87e4cb53-4f2f-41e1-b8d5-e0d55c2a8c83">Offbeat Waterfalls and Picnic in Sohra</a>
              </h3>
              <p>Nohkalikai falls, Arwah caves</p>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/87e4cb53-4f2f-41e1-b8d5-e0d55c2a8c83">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Offbeat Waterfalls and Picnic in Sohra")} onClick={() => onToggleTrip("Offbeat Waterfalls and Picnic in Sohra")}>{selectedTrips.includes("Offbeat Waterfalls and Picnic in Sohra") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "meghalaya") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/0f81bd500f26474d.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">East Khasi Hills, Meghalaya</span>
              <h3>
                <a href="/journeys/222d6e98-f964-4957-93c1-89650bb825c4">Rangthylliang Living root bridge</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Forest hike</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/222d6e98-f964-4957-93c1-89650bb825c4">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Rangthylliang Living root bridge")} onClick={() => onToggleTrip("Rangthylliang Living root bridge")}>{selectedTrips.includes("Rangthylliang Living root bridge") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "nagaland") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/fa2a8065de2a2c11.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Kohima, Nagaland</span>
              <h3>
                <a href="/journeys/7aefd397-47bd-4511-8a1f-f846de54c227">A day in Kohima</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Cultural</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/7aefd397-47bd-4511-8a1f-f846de54c227">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("A day in Kohima")} onClick={() => onToggleTrip("A day in Kohima")}>{selectedTrips.includes("A day in Kohima") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "nagaland") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/96b0e3ff45679f50.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Kohima, Nagaland</span>
              <h3>
                <a href="/journeys/14cdbbf9-068e-4d4f-9adc-b817a6d3db5f">Dzukhou valley trek</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Nature trek</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/14cdbbf9-068e-4d4f-9adc-b817a6d3db5f">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Dzukhou valley trek")} onClick={() => onToggleTrip("Dzukhou valley trek")}>{selectedTrips.includes("Dzukhou valley trek") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "nagaland") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/46d82ebf2ece08ab.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Phek, Nagaland</span>
              <h3>
                <a href="/journeys/19d6d2f1-9521-4d6c-8cf6-52ca38b72733">Kapamodzu Peak</a>
              </h3>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Hike</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Full day (5-8 hours)</span>
                  <a href="/journeys/19d6d2f1-9521-4d6c-8cf6-52ca38b72733">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Kapamodzu Peak")} onClick={() => onToggleTrip("Kapamodzu Peak")}>{selectedTrips.includes("Kapamodzu Peak") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
          {(!state || state === "nagaland") && (
<article className={"escape-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="escape-media aspect-[16/10] relative" style={{ backgroundImage: "url(\"/site-assets/d4ffe383fbdafaab.webp\")" }} />
            <div className="escape-info flex-1 flex-col">
              <span className="uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [letter-spacing:0.06em]">Kohima, Nagaland</span>
              <h3>
                <a href="/journeys/446bdced-d635-473a-9111-0006dbadb9b8">Wild flavours of Nagaland</a>
              </h3>
              <p>Check availability before pitching.</p>
              <div className="escape-tags flex-wrap gap-[0.4rem]">
                <span>Food exprerience</span>
              </div>
              <div className="escape-foot items-center gap-[0.8rem] justify-between [border-top:1px_solid_var(--line)]">
                <div className="escape-meta flex-col gap-[0.15rem] [color:var(--ink-soft)]">
                  <span>Half day (2-4 hours)</span>
                  <a href="/journeys/446bdced-d635-473a-9111-0006dbadb9b8">Details</a>
                </div>
                <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Wild flavours of Nagaland")} onClick={() => onToggleTrip("Wild flavours of Nagaland")}>{selectedTrips.includes("Wild flavours of Nagaland") ? "Added to trip" : "Add to trip"}</button>
              </div>
            </div>
          </article>
)}
        </div>
      </div>
    </section>
  );
}

function ImportedFooterExplore() {
  return (
    <footer className="site-footer [background:var(--green-deep)] [color:rgba(230,221,201,0.85)]">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" style={{ fontSize: "1.3rem" }}><svg viewBox="312 313 523 392" width="38" height="30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#E6DDC9" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</div>
            <p>Slow, comfortable and community-led journeys into Northeast India. Travel the Northeast with attention.</p>
            <a className="foot-phone items-center [font-weight:600] [gap:0.5rem]" href="tel:+919954065459"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" /></svg>+91 99540 65459</a>
          </div>
          <div className="foot-col">
            <h2>Explore</h2>
            <a href="#">Destinations</a>
            <a href="/journeys">Journeys</a>
            <a href="/how-it-works">How it works</a>
            <a href="/plan">Plan your trip</a>
          </div>
          <div className="foot-col">
            <h2>Company</h2>
            <a href="/about">About us</a>
            <a href="/plan#contact">Contact</a>
            <a href="mailto:trade@northnest.in">Travel-agent partnerships</a>
          </div>
          <div className="foot-col">
            <h2>Good to know</h2>
            <a href="/journeys#permits">Permits &amp; safety</a>
            <a href="/journeys#when">Best time to visit</a>
            <a href="/how-it-works#pricing">Pricing</a>
            <a href="/plan#guide">Free planning guide</a>
          </div>
        </div>
        <div className="foot-bottom flex-wrap justify-between [border-top:1px_solid_rgba(230,221,201,0.14)] [color:rgba(230,221,201,0.8)] [gap:1rem]">
          <span>© 2026 Northnest · Jorhat, Assam, India</span>
          <span className="foot-legal items-baseline flex-wrap [gap:0.2rem_0.55rem]">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund-policy">Refunds &amp; cancellation</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
