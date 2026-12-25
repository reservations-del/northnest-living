import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useSiteMenu } from "../lib/use-site-menu";
import { useTravelEnquiry } from "../lib/use-travel-enquiry";
import capturedCSS from "../styles/pages/journeys.css?raw";

export const Route = createFileRoute("/journeys")({
  head: () => ({ meta: [
    { title: "Northeast India Tours & Journeys | Small-Group & Custom, Northnest" },
    { name: "description", content: "Browse Northnest small-group departures and custom journeys across Northeast India, with clear trip details and planning support." },
    { property: "og:title", content: "Northeast India Tours & Journeys | Small-Group & Custom, Northnest" },
    { property: "og:description", content: "Browse Northnest small-group departures and custom journeys across Northeast India, with clear trip details and planning support." },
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
  const state = ["assam", "meghalaya", "arunachal"].includes(rawState ?? "") ? rawState : undefined;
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
      <div className="page-journeys" style={{ "--img-fb-assam": "url(\"/site-assets/e7c6249e8181ba08.webp\")", "--img-fb-meghalaya": "url(\"/site-assets/1514229a73a08eba.webp\")", "--img-fb-nagaland": "url(\"/site-assets/bc81e350385d7d2d.webp\")", "--img-fb-arunachal": "url(\"/site-assets/9851ba9515877c9e.webp\")", "--img-fb-other": "url(\"/site-assets/a20eb2fe7b179db2.webp\")" } as CSSProperties}>
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a className="active" aria-current="page" href="#">Journeys</a>
              <a href="/plan">Plan Your Trip</a>
              <a href="/destinations">Destinations</a>
              <div className="nav-dd relative">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="622">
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
              <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan">Plan my trip</a>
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
            <img className="object-cover [z-index:0]" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="Tea gardens rolling towards hazy hills" fetchPriority="high" decoding="async" sizes="100vw" srcSet="/site-assets/f2f5400ee46711ec.avif 640w, /site-assets/1fc7933ffb35dda0.avif 750w, /site-assets/10e8e226cfc151af.avif 828w, /site-assets/bdd7558696d43dac.avif 1080w, /site-assets/35fff8b406ba541f.avif 1200w, /site-assets/f45fb6929c23dd0f.avif 1920w, /site-assets/b9ceafdf57f0bf14.avif 2048w, /site-assets/08b7eb84e1e28704.avif 3840w" src="/site-assets/08b7eb84e1e28704.avif" />
            <div className="wrap hero-inner relative [z-index:2] [@media(max-width:640px)]:text-center">
              <h1>Ready to join, or a <span className="serif-i">starting point</span> for your own.</h1>
              <p>Set departures, signature routes and fully custom trips across the four states. Every journey shows its price, length, group size and difficulty up front, so you can decide before you ever write to us.</p>
            </div>
          </section>
          <div className="formats [background:var(--paper)] [color:var(--ink)]">
            <div className="wrap">
              <div className="fmt-row is-armed in items-start justify-center relative">
                <span className="fmt-edge entry absolute w-[60vw] [height:100%] [overflow:visible] [right:100%] [top:0px] [z-index:2]" style={{ animationDelay: "0ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties} aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 40 C 55 40 82 60 100 60" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
                <div className={"fmt fmt-go flex-1 relative [border:1px_solid_var(--line)] [border-radius:var(--radius)] [cursor:pointer] [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [&:hover]:[box-shadow:var(--shadow-soft)] [@media(max-width:960px)]:[height:auto]"} style={{ animationDelay: "600ms", transform: "scale(1) rotate(-3deg)", opacity: "1" } as CSSProperties} data-site-import-responsive="37">
                  <h3>
                    <a href="/destinations">Destinations →</a>
                  </h3>
                  <p>Half-day and day experiences for travellers already in the region.</p>
                </div>
                <span className="fmt-link up self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "1100ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
                  <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 60 C 30 60 30 40 60 40" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:60%]" />
                  <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:40%]" />
                </span>
                <div className="fmt flex-1 [border:1px_solid_var(--line)] [border-radius:var(--radius)] [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "1700ms", transform: "scale(1) rotate(-3deg)", opacity: "1" } as CSSProperties} data-site-import-responsive="46">
                  <h3>Set Departures</h3>
                  <p>Fixed-date small groups of no more than 10, community-committed in advance.</p>
                </div>
                <span className="fmt-link down self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "2200ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
                  <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 40 C 30 40 30 60 60 60" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:40%]" />
                  <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:60%]" />
                </span>
                <div className="fmt flex-1 [border:1px_solid_var(--line)] [border-radius:var(--radius)] [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "2800ms", transform: "scale(1) rotate(3deg)", opacity: "1" } as CSSProperties} data-site-import-responsive="54">
                  <h3>Signature Journeys</h3>
                  <p>Proven routes across the four states, join, or make them your own.</p>
                </div>
                <span className="fmt-link up self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "3300ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
                  <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 60 C 30 60 30 40 60 40" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:60%]" />
                  <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:40%]" />
                </span>
                <div className="fmt flex-1 [border:1px_solid_var(--line)] [border-radius:var(--radius)] [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "3900ms", transform: "scale(1.15) rotate(-3deg)", opacity: "4.15166e-15" } as CSSProperties} data-site-import-responsive="62">
                  <h3>Private Journeys</h3>
                  <p>Interest-led travel designed entirely around your pace and comfort.</p>
                </div>
                <span className="fmt-edge exit absolute w-[60vw] [height:100%] [left:100%] [overflow:visible] [top:0px] [z-index:2]" style={{ animationDelay: "4400ms", clipPath: "inset(0px -2.84217e-14% 0px 0px)", opacity: "1" } as CSSProperties} aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 40 C 30 40 60 60 100 60" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <ImportedSectionArunachalItinerary state={state} selectedTrips={selectedTrips} onToggleTrip={toggleTrip} />
          <div className="page-destinations">
            <div className="jump [background:var(--green-800)] [border-bottom:1px_solid_rgba(230,221,201,0.12)] [color:var(--cream-light)]">
              <div className="wrap items-center gap-[0.6rem]">
                <span className="lbl uppercase [font-size:0.72rem] [letter-spacing:0.14em]">Jump to</span>
                <a href="#assam">Assam</a>
                <a href="#meghalaya">Meghalaya</a>
                <a href="#nagaland">Nagaland</a>
                <a href="#arunachal">Arunachal Pradesh</a>
                <a href="#when">When to go</a>
                <a href="#permits">Permits</a>
              </div>
            </div>
            <ImportedSectionAssam />
            <ImportedSectionMeghalaya />
            <ImportedSectionNagaland />
            <ImportedSectionArunachalPradesh />
            <ImportedSectionWhenToGoAt />
            <ImportedSectionThePracticalQuestionsAnswered />
          </div>
          <ImportedSectionDestinationsADayDone />
          <section className="bespoke [background:var(--paper)] [color:var(--ink)]" id="bespoke">
            <div className="wrap items-center gap-[clamp(24px,4vw,54px)]">
              <div>
                <span className="eyebrow items-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Nothing quite right?</span>
                <h2>We'll build the journey <span className="serif-i">that fits you.</span></h2>
                <p>Take any of these as a starting point, or start from a blank page. Tell us the kind of days you're after, pace, interests, comfort, dates, and we'll come back with a costed preview. No obligation.</p>
              </div>
              <div className="right">
                <div className="bespoke-ctas flex-wrap gap-[0.8rem]">
                  <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan">Plan a custom trip</a>
                  <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank">Message on WhatsApp</a>
                </div>
              </div>
            </div>
          </section>
          <div className="safety [background:var(--paper)]">
            <div className="wrap">
              <ImportedSectionBeforeYouChoose />
            </div>
          </div>
        </main>
        <div className="footer-transition h-[clamp(220px,26vw,380px)]" aria-hidden="true" />
        <ImportedFooterExplore />
      </div>
      <a className="wa-float h-[58px] place-items-center w-[58px] [background:rgb(37,211,102)] [box-shadow:rgba(0,0,0,0.35)_0px_10px_28px_-8px] [transition:transform_0.2s] [z-index:80]" aria-label="Message Northnest on WhatsApp" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
      <nav className="contact-bar [@media(max-width:640px)]:gap-[8px] [@media(max-width:640px)]:fixed [@media(max-width:640px)]:[background:var(--cream)] [@media(max-width:640px)]:[border-top:1px_solid_var(--line-strong)] [@media(max-width:640px)]:[box-shadow:rgba(0,0,0,0.25)_0px_-8px_24px_-12px] [@media(max-width:640px)]:[inset:auto_0px_0px] [@media(max-width:640px)]:[z-index:80]" aria-label="Contact Northnest">
        <a className="contact-bar-wa [@media(max-width:640px)]:items-center [@media(max-width:640px)]:justify-center [@media(max-width:640px)]:min-h-[46px] [@media(max-width:640px)]:[background:rgb(14,122,62)] [@media(max-width:640px)]:[font-size:0.95rem] [@media(max-width:640px)]:[font-weight:600] [@media(max-width:640px)]:[gap:0.5rem]" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>WhatsApp us</a>
        <a className="contact-bar-call [@media(max-width:640px)]:items-center [@media(max-width:640px)]:justify-center [@media(max-width:640px)]:min-h-[46px] [@media(max-width:640px)]:[background:var(--green-deep)] [@media(max-width:640px)]:[font-size:0.95rem] [@media(max-width:640px)]:[font-weight:600] [@media(max-width:640px)]:[gap:0.5rem]" href="tel:+919954065459"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" /></svg>Call</a>
      </nav>
    </>
  );
}

function ImportedAsideMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <aside className={"nav-drawer " + (isOpen ? "show " : "") + "[@media(max-width:949px)]:flex-col [@media(max-width:949px)]:fixed [@media(max-width:949px)]:w-[min(82vw,330px)] [@media(max-width:949px)]:[background:var(--paper)] [@media(max-width:949px)]:[border-left:1px_solid_var(--line)] [@media(max-width:949px)]:[bottom:0px] [@media(max-width:949px)]:[box-shadow:rgba(44,74,46,0.5)_-18px_0px_50px_-28px] [@media(max-width:949px)]:[overflow-y:auto] [@media(max-width:949px)]:[overscroll-behavior:contain] [@media(max-width:949px)]:[right:0px] [@media(max-width:949px)]:[top:0px] [@media(max-width:949px)]:[z-index:91]"} id="navDrawer" aria-label="Menu" aria-hidden={!isOpen} inert={!isOpen}>
      <div className="nav-drawer-head [@media(max-width:949px)]:items-center [@media(max-width:949px)]:flex-none [@media(max-width:949px)]:h-[74px] [@media(max-width:949px)]:justify-between [@media(max-width:949px)]:[border-bottom:1px_solid_var(--line)] [@media(max-width:949px)]:[gap:1rem]">
        <span className="nav-drawer-title [@media(max-width:949px)]:uppercase [@media(max-width:949px)]:[font-size:0.74rem] [@media(max-width:949px)]:[letter-spacing:0.14em]">Menu</span>
        <button className="nav-drawer-close [@media(max-width:949px)]:rounded-[10px] [@media(max-width:949px)]:flex-none [@media(max-width:949px)]:h-[38px] [@media(max-width:949px)]:place-items-center [@media(max-width:949px)]:w-[38px] [@media(max-width:949px)]:[background:0px_0px] [@media(max-width:949px)]:[border-color:currentcolor] [@media(max-width:949px)]:[border-image:none] [@media(max-width:949px)]:[border-style:none] [@media(max-width:949px)]:[border-width:medium] [@media(max-width:949px)]:[color:var(--green)] [@media(max-width:949px)]:[cursor:pointer]" type="button" aria-label="Close menu" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav className="nav-drawer-links [@media(max-width:949px)]:flex-col" aria-label="Mobile" onClick={onClose}>
        <a href="/">Home</a>
        <a className="active" aria-current="page" href="#">Journeys</a>
        <a href="/plan">Plan Your Trip</a>
        <a href="/destinations">Destinations</a>
        <a href="/how-it-works">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:[width:100%]" href="/plan">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedSectionArunachalItinerary({ state, selectedTrips, onToggleTrip }: { state?: string; selectedTrips: string[]; onToggleTrip: (title: string) => void }) {
  return (
    <section className="catalogue" style={{ paddingTop: "clamp(28px, 4vw, 44px)" }} id="catalogue">
      <div className="wrap">
        <div className={"\x66ilter-row items-center [gap:0.5rem]"} role="group" aria-label="Filter journeys by state">
          <span className="lbl min-w-[52px] uppercase [font-size:0.7rem] [letter-spacing:0.12em]">State</span>
          <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (!state ? " active" : "")} to="/journeys" search={{}}>All</Link>
          <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "assam" ? " active" : "")} to="/journeys" search={{ state: "assam" }}>Assam</Link>
          <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "meghalaya" ? " active" : "")} to="/journeys" search={{ state: "meghalaya" }}>Meghalaya</Link>
          <Link className={"chip [box-shadow:var(--shadow-soft)] [cursor:pointer] [font-family:inherit] [font-size:0.85rem] [font-weight:600] [transition:0.2s]" + (state === "arunachal" ? " active" : "")} to="/journeys" search={{ state: "arunachal" }}>Arunachal Pradesh</Link>
        </div>
        {selectedTrips.length > 0 && <div className="trip-selection-summary" aria-live="polite"><div><strong>{selectedTrips.length} {selectedTrips.length === 1 ? "journey" : "journeys"} added to your trip</strong><p>{selectedTrips.join(" · ")}</p></div><Link className="btn btn-primary" to="/plan" search={{ selected: selectedTrips.join("||") }}>Plan this trip</Link><button type="button" onClick={() => selectedTrips.forEach(onToggleTrip)}>Clear</button></div>}
        {state && <p className="filter-result-note" aria-live="polite">Showing {state === "assam" ? "journeys that include Assam" : state === "meghalaya" ? "journeys that include Meghalaya" : "journeys that include Arunachal Pradesh"}.</p>}
        <p className="count [font-size:0.86rem] [font-weight:600]"><strong>{state === "assam" ? 4 : state === "meghalaya" ? 1 : state === "arunachal" ? 3 : 4}</strong> journeys</p>
        <div className="trip-grid gap-[1.4rem]">
          {(!state || state === "arunachal" || state === "assam") && (
<article className="trip-card flex-col [background:var(--mist)] [overflow:hidden] [transition:0.3s]">
            <div className="trip-media tm-mix items-end aspect-[16/10]">
              <img style={{ position: "absolute", inset: "0px", width: "100%", height: "100%", objectFit: "cover", zIndex: "0" }} src="/site-assets/992b65b44b80a459.jpg" alt="Arunachal Itinerary" loading="lazy" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [font-size:0.72rem] [z-index:2]">9 days / 8 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [font-size:0.8rem] [letter-spacing:0.06em]">Arunachal Pradesh · Assam</span>
              <h2>
                <a href="/journeys/arunachal-itinerary">Arunachal Itinerary</a>
              </h2>
              <p>Guwahati – Shergaon – Dirang – Tawang – Guwahati</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [font-size:0.92rem]">9D / 8N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Season</span>
                  <span className="v [font-size:0.92rem]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [font-size:0.92rem]">Guwahati</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [font-size:0.92rem]">Guwahati Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <div className="price">
                  <span className="from [font-size:0.72rem]">Pricing</span>
                  <span className="amt [letter-spacing:-0.02em]" style={{ fontSize: "1rem" }}>On request</span>
                </div>
                <div className="trip-actions [gap:0.5rem]">
                  <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Arunachal Itinerary")} onClick={() => onToggleTrip("Arunachal Itinerary")}>{selectedTrips.includes("Arunachal Itinerary") ? "Added to trip" : "Add to trip"}</button>
                  <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/arunachal-itinerary">View journey</a>
                </div>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam") && (
<article className="trip-card flex-col [background:var(--mist)] [overflow:hidden] [transition:0.3s]">
            <div className="trip-media tm-assam items-end aspect-[16/10]">
              <img style={{ position: "absolute", inset: "0px", width: "100%", height: "100%", objectFit: "cover", zIndex: "0" }} src="/site-assets/b700371447425bb6.webp" alt="Assam Itinerary" loading="lazy" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [font-size:0.72rem] [z-index:2]">10 days / 9 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [font-size:0.8rem] [letter-spacing:0.06em]">Assam</span>
              <h2>
                <a href="/journeys/assam-itinerary">Assam Itinerary</a>
              </h2>
              <p>Guwahati – Pobitora – Nameri – Kaziranga – Majuli – Sivasagar</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [font-size:0.92rem]">10D / 9N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Season</span>
                  <span className="v [font-size:0.92rem]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [font-size:0.92rem]">Guwahati</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [font-size:0.92rem]">Jorhat / Dibrugarh Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <div className="price">
                  <span className="from [font-size:0.72rem]">Pricing</span>
                  <span className="amt [letter-spacing:-0.02em]" style={{ fontSize: "1rem" }}>On request</span>
                </div>
                <div className="trip-actions [gap:0.5rem]">
                  <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Assam Itinerary")} onClick={() => onToggleTrip("Assam Itinerary")}>{selectedTrips.includes("Assam Itinerary") ? "Added to trip" : "Add to trip"}</button>
                  <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/assam-itinerary">View journey</a>
                </div>
              </div>
            </div>
          </article>
)}
          {(!state || state === "assam" || state === "meghalaya") && (
<article className="trip-card flex-col [background:var(--mist)] [overflow:hidden] [transition:0.3s]">
            <div className="trip-media tm-mix items-end aspect-[16/10]">
              <img style={{ position: "absolute", inset: "0px", width: "100%", height: "100%", objectFit: "cover", zIndex: "0" }} src="/site-assets/d486d74a315252c5.jpg" alt="Meghalaya – Assam Itinerary" loading="lazy" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [font-size:0.72rem] [z-index:2]">9 days / 8 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [font-size:0.8rem] [letter-spacing:0.06em]">Meghalaya · Assam</span>
              <h2>
                <a href="/journeys/meghalaya-assam-itinerary">Meghalaya – Assam Itinerary</a>
              </h2>
              <p>Guwahati – Shillong – Sohra – Nohwet – Kaziranga – Guwahati</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [font-size:0.92rem]">9D / 8N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Season</span>
                  <span className="v [font-size:0.92rem]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [font-size:0.92rem]">Guwahati Airport</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [font-size:0.92rem]">Guwahati Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <div className="price">
                  <span className="from [font-size:0.72rem]">Pricing</span>
                  <span className="amt [letter-spacing:-0.02em]" style={{ fontSize: "1rem" }}>On request</span>
                </div>
                <div className="trip-actions [gap:0.5rem]">
                  <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Meghalaya – Assam Itinerary")} onClick={() => onToggleTrip("Meghalaya – Assam Itinerary")}>{selectedTrips.includes("Meghalaya – Assam Itinerary") ? "Added to trip" : "Add to trip"}</button>
                  <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/meghalaya-assam-itinerary">View journey</a>
                </div>
              </div>
            </div>
          </article>
)}
          {(!state || state === "arunachal" || state === "assam") && (
<article className="trip-card flex-col [background:var(--mist)] [overflow:hidden] [transition:0.3s]">
            <div className="trip-media tm-mix items-end aspect-[16/10]">
              <img style={{ position: "absolute", inset: "0px", width: "100%", height: "100%", objectFit: "cover", zIndex: "0" }} src="/site-assets/be999784708ea33f.webp" alt="Arunachal – Assam Itinerary" loading="lazy" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [font-size:0.72rem] [z-index:2]">9 days / 8 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [font-size:0.8rem] [letter-spacing:0.06em]">Arunachal Pradesh · Assam</span>
              <h2>
                <a href="/journeys/arunachal-assam-itinerary">Arunachal – Assam Itinerary</a>
              </h2>
              <p>Guwahati – Shergaon – Dirang – Tawang – Kaziranga – Guwahati</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [font-size:0.92rem]">9D / 8N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Season</span>
                  <span className="v [font-size:0.92rem]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [font-size:0.92rem]">Guwahati Airport</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [font-size:0.92rem]">Guwahati Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <div className="price">
                  <span className="from [font-size:0.72rem]">Pricing</span>
                  <span className="amt [letter-spacing:-0.02em]" style={{ fontSize: "1rem" }}>On request</span>
                </div>
                <div className="trip-actions [gap:0.5rem]">
                  <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Arunachal – Assam Itinerary")} onClick={() => onToggleTrip("Arunachal – Assam Itinerary")}>{selectedTrips.includes("Arunachal – Assam Itinerary") ? "Added to trip" : "Add to trip"}</button>
                  <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/arunachal-assam-itinerary">View journey</a>
                </div>
              </div>
            </div>
          </article>
)}
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAssam() {
  return (
    <section className="state [border-top:1px_solid_var(--line)] [border-top-color:currentcolor] [border-top-style:none] [border-top-width:medium]" id="assam">
      <div className="wrap">
        <div className={"\x67rid items-center gap-[clamp(28px,5vw,64px)]"}>
          <div className="panel pa items-end [border-radius:var(--radius-lg)] [box-shadow:var(--shadow)] [color:var(--cream-light)] [overflow:hidden] [@media(max-width:960px)]:max-w-[560px]" style={{ backgroundImage: "url(\"/site-assets/e7c6249e8181ba08.webp\")" }}>
            <span className="tag relative [font-family:var(--f-body),system-ui,sans-serif] [font-size:1rem] [z-index:2]">The river that made a region</span>
          </div>
          <div className="content">
            <h2>Assam</h2>
            <span className="eyebrow items-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Gateway state</span>
            <p className="lede [font-size:1.05rem]">The Brahmaputra runs through everything here, rhino grassland, tea country, river islands and gibbon forest. It's where most journeys begin, and a reward in its own right.</p>
            <div className="state-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.9rem_1.4rem]">
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Best time</span>
                <span className="v [font-size:0.94rem]">Nov – Apr (Kaziranga open)</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Permit</span>
                <span className="v [font-size:0.94rem]">No special permit</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Gateway</span>
                <span className="v [font-size:0.94rem]">Guwahati (GAU) · Jorhat</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Good for</span>
                <span className="v [font-size:0.94rem]">Wildlife · birding · slow travel</span>
              </div>
            </div>
            <div className="hl-title uppercase [color:var(--gold-text)] [font-size:0.72rem] [font-weight:600] [letter-spacing:0.1em]">Where you'll go</div>
            <div className="chips items-baseline flex-wrap [gap:0.25rem_0.55rem]" title="Kaziranga National Park · Majuli river island · Jorhat tea country · Hoollongapar gibbons · Brahmaputra cruises · Manas">
              <span>Kaziranga National Park</span>
              <span>Majuli river island</span>
              <span className="more">+4 more</span>
            </div>
            <div className="state-ctas flex-wrap gap-[0.7rem]">
              <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="?state=assam#catalogue">View Assam journeys</a>
              <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#bespoke">Ask a question</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMeghalaya() {
  return (
    <section className="state [border-top:1px_solid_var(--line)]" id="meghalaya">
      <div className="wrap">
        <div className={"\x67rid items-center gap-[clamp(28px,5vw,64px)]"}>
          <div className="panel pm items-end [border-radius:var(--radius-lg)] [box-shadow:var(--shadow)] [color:var(--cream-light)] [overflow:hidden] [@media(max-width:960px)]:max-w-[560px]" style={{ backgroundImage: "url(\"/site-assets/1514229a73a08eba.webp\")" }}>
            <span className="tag relative [font-family:var(--f-body),system-ui,sans-serif] [font-size:1rem] [z-index:2]">Where the rain builds bridges</span>
          </div>
          <div className="content">
            <h2>Meghalaya</h2>
            <span className="eyebrow items-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">The green hills</span>
            <p className="lede [font-size:1.05rem]">The wettest, greenest hills in India, and the easiest first step into the Northeast, living root bridges, Khasi kitchens, clear rivers and caves, all within short, human-paced drives.</p>
            <div className="state-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.9rem_1.4rem]">
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Best time</span>
                <span className="v [font-size:0.94rem]">Oct – Apr · green season Jun – Sep</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Permit</span>
                <span className="v [font-size:0.94rem]">No special permit</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Gateway</span>
                <span className="v [font-size:0.94rem]">Shillong (via Guwahati ~3h)</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Good for</span>
                <span className="v [font-size:0.94rem]">First-timers · trekking · food</span>
              </div>
            </div>
            <div className="hl-title uppercase [color:var(--gold-text)] [font-size:0.72rem] [font-weight:600] [letter-spacing:0.1em]">Where you'll go</div>
            <div className="chips items-baseline flex-wrap [gap:0.25rem_0.55rem]" title={"Nongriat root bridges · Cherrapunji & Mawsmai · Dawki & Shnongpdeng · Mawlynnong · Laitlum canyons · Shillong"}>
              <span>Nongriat root bridges</span>
              <span>Cherrapunji &amp; Mawsmai</span>
              <span className="more">+4 more</span>
            </div>
            <div className="state-ctas flex-wrap gap-[0.7rem]">
              <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="?state=meghalaya#catalogue">View Meghalaya journeys</a>
              <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#bespoke">Ask a question</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNagaland() {
  return (
    <section className="state [border-top:1px_solid_var(--line)]" id="nagaland">
      <div className="wrap">
        <div className={"\x67rid items-center gap-[clamp(28px,5vw,64px)]"}>
          <div className="panel pn items-end [border-radius:var(--radius-lg)] [box-shadow:var(--shadow)] [color:var(--cream-light)] [overflow:hidden] [@media(max-width:960px)]:max-w-[560px]" style={{ backgroundImage: "url(\"/site-assets/bc81e350385d7d2d.webp\")" }}>
            <span className="tag relative [font-family:var(--f-body),system-ui,sans-serif] [font-size:1rem] [z-index:2]">Heritage, sung and shared</span>
          </div>
          <div className="content">
            <h2>Nagaland</h2>
            <span className="eyebrow items-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Living heritage</span>
            <p className="lede [font-size:1.05rem]">Hill villages, remembered history and genuine welcome. We travel here with consent at the centre, including Hornbill Festival editions run only where participation is truly invited.</p>
            <div className="state-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.9rem_1.4rem]">
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Best time</span>
                <span className="v [font-size:0.94rem]">Oct – Apr · Hornbill 1–10 Dec</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Permit</span>
                <span className="v [font-size:0.94rem]">Inner Line Permit (we arrange)</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Gateway</span>
                <span className="v [font-size:0.94rem]">Dimapur (DMU) · Kohima</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Good for</span>
                <span className="v [font-size:0.94rem]">Heritage · culture · festivals</span>
              </div>
            </div>
            <div className="hl-title uppercase [color:var(--gold-text)] [font-size:0.72rem] [font-weight:600] [letter-spacing:0.1em]">Where you'll go</div>
            <div className="chips items-baseline flex-wrap [gap:0.25rem_0.55rem]" title={"Kohima & the war cemetery · Khonoma green village · Dzukou Valley · Hornbill Festival · Touphema"}>
              <span>Kohima &amp; the war cemetery</span>
              <span>Khonoma green village</span>
              <span className="more">+3 more</span>
            </div>
            <div className="state-ctas flex-wrap gap-[0.7rem]">
              <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="?state=nagaland#catalogue">View Nagaland journeys</a>
              <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#bespoke">Ask a question</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionArunachalPradesh() {
  return (
    <section className="state [border-top:1px_solid_var(--line)]" id="arunachal">
      <div className="wrap">
        <div className={"\x67rid items-center gap-[clamp(28px,5vw,64px)]"}>
          <div className="panel par items-end [border-radius:var(--radius-lg)] [box-shadow:var(--shadow)] [color:var(--cream-light)] [overflow:hidden] [@media(max-width:960px)]:max-w-[560px]" style={{ backgroundImage: "url(\"/site-assets/9851ba9515877c9e.webp\")" }}>
            <span className="tag relative [font-family:var(--f-body),system-ui,sans-serif] [font-size:1rem] [z-index:2]">Distance, quiet, altitude</span>
          </div>
          <div className="content">
            <h2>Arunachal Pradesh</h2>
            <span className="eyebrow items-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">The high frontier</span>
            <p className="lede [font-size:1.05rem]">The largest, least-travelled of the four, high valleys, deep forest and long, slow roads. For travellers who want space and are happy to earn it over a few unhurried days.</p>
            <div className="state-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.9rem_1.4rem]">
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Best time</span>
                <span className="v [font-size:0.94rem]">Oct – Apr (lower valleys)</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Permit</span>
                <span className="v [font-size:0.94rem]">ILP / PAP (we arrange)</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Gateway</span>
                <span className="v [font-size:0.94rem]">Via Assam · Itanagar · Pasighat</span>
              </div>
              <div>
                <span className="k uppercase [font-size:0.68rem] [letter-spacing:0.08em]">Good for</span>
                <span className="v [font-size:0.94rem]">Naturalists · adventure · quiet</span>
              </div>
            </div>
            <div className="hl-title uppercase [color:var(--gold-text)] [font-size:0.72rem] [font-weight:600] [letter-spacing:0.1em]">Where you'll go</div>
            <div className="chips items-baseline flex-wrap [gap:0.25rem_0.55rem]" title={"Ziro Valley · Tawang & Sela · Dirang · Mechuka · Namdapha · Pasighat"}>
              <span>Ziro Valley</span>
              <span>Tawang &amp; Sela</span>
              <span className="more">+4 more</span>
            </div>
            <div className="state-ctas flex-wrap gap-[0.7rem]">
              <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="?state=arunachal#catalogue">View Arunachal journeys</a>
              <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#bespoke">Ask a question</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhenToGoAt() {
  return (
    <section className="[background:var(--cream-light)]" id="when">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>When to go, at a glance.</h2>
          <span className="eyebrow items-center justify-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Plan around the weather</span>
          <p>A quick read on the season across the four states. We'll confirm the exact window for your route, some parks and passes open and close on their own calendar.</p>
        </div>
        <div className="[@media(max-width:640px)]:[overflow-x:auto]">
          <table className="season-table border-separate [background:var(--paper)] [border:1px_solid_var(--line)] [border-radius:var(--radius)] [border-spacing:0px] [overflow:hidden] [width:100%] [@media(max-width:640px)]:min-w-[640px]">
            <thead>
              <tr>
                <th scope="col">State</th>
                <th scope="col">Jan</th>
                <th scope="col">Feb</th>
                <th scope="col">Mar</th>
                <th scope="col">Apr</th>
                <th scope="col">May</th>
                <th scope="col">Jun</th>
                <th scope="col">Jul</th>
                <th scope="col">Aug</th>
                <th scope="col">Sep</th>
                <th scope="col">Oct</th>
                <th scope="col">Nov</th>
                <th scope="col">Dec</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Assam</td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
              </tr>
              <tr>
                <td>Meghalaya</td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell green rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell green rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell green rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell green rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell green rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
              </tr>
              <tr>
                <td>Nagaland</td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
              </tr>
              <tr>
                <td>Arunachal</td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell low rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell peak rounded-[5px] h-[20px]" />
                </td>
                <td>
                  <span className="cell shoulder rounded-[5px] h-[20px]" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="legend flex-wrap gap-[1.2rem] [color:var(--ink-soft)] [font-size:0.82rem]">
          <span><i className="peak rounded-[4px] h-[15px] w-[15px]" style={{ background: "var(--green)" }} />{" "}Peak, clear &amp; dry</span>
          <span><i className="shoulder rounded-[4px] h-[15px] w-[15px]" style={{ background: "var(--gold-soft)" }} />{" "}Shoulder, variable</span>
          <span><i className="green rounded-[4px] h-[15px] w-[15px]" style={{ background: "rgb(159, 191, 140)" }} />{" "}Green season, lush, rainy</span>
          <span><i className="low rounded-[4px] h-[15px] w-[15px]" style={{ background: "rgba(63, 95, 58, 0.18)" }} />{" "}Off-window</span>
        </div>
        <p className="season-note max-w-[70ch] [font-size:0.82rem]">Indicative only. Monsoon timing shifts year to year, high passes in Arunachal can close on short notice, and Kaziranga's core opens roughly November–April. Your Route Safety File carries the live picture.</p>
      </div>
    </section>
  );
}

function ImportedSectionThePracticalQuestionsAnswered() {
  return (
    <section className="safety [background:var(--paper)]" id="permits">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>The practical questions, answered.</h2>
          <span className="eyebrow items-center justify-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Access &amp; permits</span>
          <p>Permits, timing and which state to start with, in plain language, before you commit to anything.</p>
        </div>
        <div className="faq-grid [gap:1rem_2.4rem]">
          <div>
            <div className="faq-item open [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">What's the best time to visit Northeast India?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">October to April is the main dry-season window across most of the region, clear skies, comfortable days. Meghalaya's green season (June–September) is dramatic and lush if you don't mind rain. Kaziranga opens roughly November–April, and Nagaland's Hornbill Festival falls in the first week of December.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Which state should I visit first?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Meghalaya is the easiest first step, short drives, no special permit, iconic landscapes. It pairs naturally with Assam for wildlife and the river. Nagaland and Arunachal reward travellers who want more depth, distance and a slower pace.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Can I combine two or more states?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Yes, most of our longer journeys do. Assam pairs cleanly with any neighbour because Guwahati is the shared gateway. We plan realistic drive times and build in a buffer day so a combined route never feels like a race.</div>
            </div>
          </div>
          <div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Do I need a permit?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">It depends on the state and your nationality. Assam and Meghalaya generally need no special permit. Nagaland and Arunachal require an Inner Line Permit for Indian citizens, with additional registration or a Protected Area Permit for foreign nationals. Rules change, our permits desk handles it and confirms in writing before you travel.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">How do I get here?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Most journeys begin at Guwahati (GAU), well connected to Delhi, Kolkata and Mumbai. Dimapur, Jorhat, Dibrugarh and the Arunachal airports serve specific routes. We arrange every transfer and internal leg from your arrival point.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Is it safe, and is solo travel welcome?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Yes on both. The states we operate in are welcoming, and small groups, vetted hosts and a 24×7 duty line make our journeys well suited to solo and solo-female travellers. We're glad to connect you with past guests first.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDestinationsADayDone() {
  return (
    <section className="[background:var(--paper)]" id="escapes">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Destinations, a day, done well.</h2>
          <span className="eyebrow items-center justify-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Already in the region?</span>
          <p>Half-day and full-day experiences for travellers already on the ground, each with a local host at the centre.</p>
        </div>
        <div className="esc-grid gap-[1.1rem]">
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/e7a6baffd0f6fba6.webp" srcSet="/site-assets/c4ad4d9dcd28b137.jpg 400w, /site-assets/95ca8afe57cd4836.jpg 500w, /site-assets/8718f95d648db552.jpg 600w, /site-assets/83e09f7c259c0033.jpg 700w, /site-assets/e7a6baffd0f6fba6.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="A Day at Tawang" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-size:0.7rem] [font-weight:600] [letter-spacing:0.08em]">Arunachal Pradesh · Half day</div>
            <h3>
              <a href="/journeys/855577ff-8eee-49ec-a63c-87339f433d37">A Day at Tawang</a>
            </h3>
            <span className="where [font-size:0.78rem]">Tawang</span>
            <p>Tawang Monastery Buddha Park War memorial Army Light show</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Cultural Immersion</span>
              <span>Heritage &amp; History</span>
              <span>Food &amp; Culinary</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [font-size:0.85rem]" aria-hidden="true">View details →</span>
            </div>
          </article>
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/29893fb7ce39ed9b.webp" srcSet="/site-assets/7a0b36cfe3c6870f.webp 400w, /site-assets/847af909c475fa73.webp 500w, /site-assets/db978bb5f7ab6d09.webp 600w, /site-assets/dffce134fe196f24.webp 700w, /site-assets/29893fb7ce39ed9b.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Cultural Arts of Majuli" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-size:0.7rem] [font-weight:600] [letter-spacing:0.08em]">Assam · Half day</div>
            <h3>
              <a href="/journeys/ad5e1ae7-69e5-4059-bd1d-a80e164fc42f">Cultural Arts of Majuli</a>
            </h3>
            <span className="where [font-size:0.78rem]">Majuli</span>
            <p>Cultural arts</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Cultural</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [font-size:0.85rem]" aria-hidden="true">View details →</span>
            </div>
          </article>
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/7255138024db0ffb.webp" srcSet="/site-assets/d4a5da2f984c970f.jpg 400w, /site-assets/4109472e45751760.webp 500w, /site-assets/60a632252edd024c.webp 600w, /site-assets/21a8b19462149d31.webp 700w, /site-assets/7255138024db0ffb.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Arwah Caves" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-size:0.7rem] [font-weight:600] [letter-spacing:0.08em]">Meghalaya · Half day</div>
            <h3>
              <a href="/journeys/87cac0d8-48da-4283-be0b-c38370f5dadb">Arwah Caves</a>
            </h3>
            <span className="where [font-size:0.78rem]">East Khasi Hills</span>
            <p>Sohra waterfall and picnic</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Caving experience</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [font-size:0.85rem]" aria-hidden="true">View details →</span>
            </div>
          </article>
        </div>
        <div style={{ textAlign: "center", marginTop: "2.2rem" }}>
          <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/destinations">Browse all destinations  →</a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBeforeYouChoose() {
  return (
    <section>
      <div className="section-head eyebrow-below max-w-[60ch] text-center">
        <h2>Before you choose.</h2>
        <span className="eyebrow items-center justify-center uppercase [font-size:0.74rem] [gap:0.5rem] [letter-spacing:0.18em]">Good to know</span>
      </div>
      <div className="faq-grid [gap:1rem_2.4rem]">
        <div>
          <div className="faq-item open [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
            <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Private or small-group?<span className="ind flex-none" /></div>
            <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Both. Set departures run as small themed groups of no more than 10 (occasionally 12 for festival editions). Any signature route can also be run privately, and custom journeys are designed just for you, same standards of consent, comfort and safety throughout.</div>
          </div>
          <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
            <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">What's included in the price?<span className="ind flex-none" /></div>
            <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Prices are per person and all-inclusive of accommodation, internal transport, permits, a naturalist or cultural lead where relevant, and most meals. Flights to the gateway aren't included. Every journey shows its from-price in USD and INR up front.</div>
          </div>
        </div>
        <div>
          <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
            <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Can you customise or combine states?<span className="ind flex-none" /></div>
            <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Yes. Use any signature journey as a starting point and we'll adapt pace, comfort and route, including combining two or more states around the shared Guwahati gateway. You'll see a costed preview before committing.</div>
          </div>
          <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
            <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">How do deposits and permits work?<span className="ind flex-none" /></div>
            <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">You reserve with a deposit, never a full prepayment. Our permits desk arranges any Inner Line or Protected Area Permit and confirms your position in writing before you travel.</div>
          </div>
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
            <a href="/destinations">Destinations</a>
            <a href="#">Journeys</a>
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
            <a href="#permits">Permits &amp; safety</a>
            <a href="#when">Best time to visit</a>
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
