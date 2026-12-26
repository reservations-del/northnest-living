import { useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useTravelEnquiry } from "../lib/use-travel-enquiry";
import { travelEnquirySchema } from "../lib/travel-enquiry";
import type { TripAnswers } from "../lib/travel-enquiry";
import { useSiteMenu } from "../lib/use-site-menu";
import capturedCSS from "../styles/pages/plan.css?raw";

function toggleFaq(event: ReactMouseEvent<HTMLButtonElement>) {
  const item = event.currentTarget.closest(".faq-item");
  if (!item) return;
  const isOpen = item.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  item.querySelector(".faq-a")?.setAttribute("aria-hidden", String(!isOpen));
}

export const Route = createFileRoute("/plan")({
  head: () => ({ meta: [
    { title: "Plan Your Trip | Start a Northeast India Journey, Northnest" },
    { name: "description", content: "Tell Northnest what kind of Northeast India journey you have in mind and build a trip plan at your own pace." },
    { property: "og:title", content: "Plan Your Trip | Start a Northeast India Journey, Northnest" },
    { property: "og:description", content: "Tell Northnest what kind of Northeast India journey you have in mind and build a trip plan at your own pace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  validateSearch: z.object({ selected: z.string().optional() }),
  staticData: { importedDocument: { html: { "className": "lora_22b62962-module__uMQZXq__variable manrope_59df1c12-module__oxVZlW__variable", "lang": "en" }, body: { "style": { "--img-footer-scenery": "url(\"/site-assets/e980c663bf389997.webp\")" } as import("react").CSSProperties } } },
  component: Index,
});

function Index() {
  const mobileMenu = useSiteMenu();
  const { selected } = Route.useSearch();
  const selectedJourneys = selected ? selected.split("||").filter(Boolean).slice(0, 42) : [];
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
      <div className="page-plan">
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a href="/journeys">Journeys</a>
              <a className="active" aria-current="page" href="#">Plan Your Trip</a>
              <a href="/destinations">Destinations</a>
              <div className="nav-dd relative">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="224">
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
              <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#form">Plan my trip</a>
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
            <img className="object-cover [max-width:100%] [z-index:0]" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="Aerial view of fields, villages and a river winding across the plains" fetchPriority="high" decoding="async" sizes="100vw" srcSet="/site-assets/16cced5c48514d4f.avif 640w, /site-assets/2acdb3864259effd.avif 750w, /site-assets/b9244be09bdacb8e.avif 828w, /site-assets/344d7549eeab2c46.avif 1080w, /site-assets/ec0a77583655ab77.avif 1200w, /site-assets/321a667c0d4a2474.avif 1920w, /site-assets/0117d884a0299e54.avif 2048w, /site-assets/109b40d98b7d9d51.avif 3840w" src="/site-assets/109b40d98b7d9d51.avif" />
            <div className="wrap hero-inner relative [z-index:2] [@media(max-width:640px)]:text-center">
              <h1>Start with a conversation, <span className="serif-i [color:rgb(221,178,87)]">not a commitment.</span></h1>
              <p>Tell us roughly what you're imagining, the states, the pace, the dates, the kind of days. We reply on WhatsApp within the hour, 9am to 9pm, then come back with ideas, honest pricing, and a preview of what it could look like.</p>
              <div className="hero-trust items-center flex-wrap [color:rgba(230,221,201,0.9)] [font-size:0.84rem] [gap:1rem] [text-shadow:rgba(0,0,0,0.55)_0px_1px_8px]">
                <span>Sustainable</span>
                <span className="dot rounded-[50%] h-[5px] w-[5px] [background:var(--gold)]" />
                <span>Responsible travel</span>
                <span className="dot rounded-[50%] h-[5px] w-[5px] [background:var(--gold)]" />
                <span>Local experiences</span>
              </div>
            </div>
          </section>
          <ImportedSectionTellUsAboutYour selectedJourneys={selectedJourneys} />
          <ImportedSectionQuickAnswers />
          <span id="contact" /><section className="magnet-band scenic-outro [color:var(--ink)]" id="guide">
            <div className="wrap">
              <div className={"\x67rid items-center gap-[clamp(24px,4vw,54px)]"}>
                <div>
                  <span className="eyebrow items-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Not ready to enquire?</span>
                  <h2>Take the <span className="serif-i [color:var(--gold-text)]">planning guide</span> instead.</h2>
                  <p>Save a request for the trip-planning guide. Northnest can follow up when it is available.</p>
                </div>
                <div>
                  <ImportedGuideRequest showName={false} />
                </div>
              </div>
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
        <a className="active" aria-current="page" href="#">Plan Your Trip</a>
        <a href="/destinations">Destinations</a>
        <a href="/how-it-works">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:justify-center [@media(max-width:949px)]:[width:100%]" href="#form">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedGuideRequest({ showName }: { showName: boolean }) {
  const request = useTravelEnquiry();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const payload = {
      requestType: "planning_guide" as const,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: "",
      answers: {},
      selectedJourneys: [],
      website: String(formData.get("website") ?? ""),
    };
    const validated = travelEnquirySchema.safeParse(payload);
    if (!validated.success) {
      setError(validated.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }
    const result = await request.mutateAsync({ data: validated.data });
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setMessage("Your guide request has been saved. Northnest can follow up when the guide is available.");
  }

  return (
    <>
      <form className={showName ? "" : "mini-form flex-wrap gap-[0.6rem]"} noValidate onSubmit={handleSubmit}>
        {showName && <input type="text" name="name" placeholder="First name" aria-label="First name" autoComplete="given-name" maxLength={100} />}
        <input type="email" name="email" placeholder="Email address" aria-label="Email address" autoComplete="email" required maxLength={254} />
        <div className="absolute left-[-10000px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="plan-guide-website">Leave this empty</label><input id="plan-guide-website" type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
        <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="submit" disabled={request.isPending}>{request.isPending ? "Saving…" : "Send me the guide"}</button>
        {showName && <span className="note [color:var(--ink-soft)]">Your request is saved privately.</span>}
      </form>
      {error && <p className="pw-error" role="alert">{error}</p>}
      {message && <p className="pw-submission-success" role="status">{message}</p>}
    </>
  );
}

function ImportedSectionTellUsAboutYour({ selectedJourneys }: { selectedJourneys: string[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<TripAnswers>({ states: [], interests: [], country: "", message: "" });
  const [selectedTrips, setSelectedTrips] = useState(selectedJourneys);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const request = useTravelEnquiry();

  const stepNames = ["Trip", "Where", "Who", "When", "Days", "You"];
  const tripTypes = [
    "Custom private journey",
    "Join a small-group set departure",
    "Destination day trip (a day or two)",
    "B2B / travel-agent partnership",
    "I'm not sure yet",
  ] as const;
  const states = ["Assam", "Meghalaya", "Nagaland", "Arunachal"] as const;
  const interests = ["Wildlife & birding", "Culture & heritage", "Trekking & outdoors", "Food", "Slow & restorative", "Festivals"] as const;
  const budgets = [
    "Under $1,500 / ₹1.25L",
    "$1,500–2,500 / ₹1.25–2L",
    "$2,500–4,000 / ₹2–3.3L",
    "$4,000+ / ₹3.3L+",
    "Prefer not to say",
  ] as const;

  function updateAnswer<K extends keyof TripAnswers>(key: K, value: TripAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
    setFormError("");
  }

  function updateDates(dates: NonNullable<TripAnswers["dates"]>) {
    updateAnswer("dates", dates);
  }

  function toggleState(value: (typeof states)[number] | "Not sure, guide me") {
    if (value === "Not sure, guide me") {
      updateAnswer("states", answers.states.includes(value) ? [] : [value]);
      return;
    }
    const current = answers.states.filter((state) => state !== "Not sure, guide me");
    updateAnswer("states", current.includes(value) ? current.filter((state) => state !== value) : [...current, value]);
  }

  function toggleInterest(value: (typeof interests)[number]) {
    const current = answers.interests ?? [];
    updateAnswer("interests", current.includes(value) ? current.filter((interest) => interest !== value) : [...current, value]);
  }

  function moveStep(skip = false) {
    setFormError("");
    if (!skip && step === 0 && !answers.tripType) {
      setFormError("Choose a trip type, or skip this question.");
      return;
    }
    if (!skip && step === 2 && !answers.partySize) {
      setFormError("Pick a group size to continue.");
      return;
    }
    if (!skip && step === 3 && !answers.dates?.flexible && !(answers.dates?.startDate && answers.dates?.endDate)) {
      setFormError("Choose a first and last day, or let us know your dates are flexible.");
      return;
    }
    setStep((current) => Math.min(current + 1, 5));
  }

  function selectCalendarDate(date: Date) {
    const selected = answers.dates;
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    if (!selected?.startDate || selected.endDate || value < selected.startDate) {
      updateDates({ startDate: value, flexible: false });
    } else {
      updateDates({ startDate: selected.startDate, endDate: value, flexible: false });
    }
  }

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setFormSuccess("");
    const submitted = new FormData(event.currentTarget);
    const website = String(submitted.get("website") ?? "");
    const payload = {
      requestType: "trip_planning" as const,
      name: String(submitted.get("name") ?? ""),
      email: String(submitted.get("email") ?? ""),
      phone: String(submitted.get("phone") ?? ""),
      answers,
      selectedJourneys: selectedTrips,
      contactConsent: submitted.get("contactConsent") === "on",
      website,
    };
    const validated = z.object({
      name: z.string().trim().min(1, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
      email: z.string().trim().email("Enter a valid email address.").max(254),
      phone: z.string().trim().max(40, "Phone numbers must be 40 characters or fewer.").regex(/^[0-9+(). -]*$/, "Use numbers and standard phone punctuation only."),
    }).safeParse(payload);
    if (!validated.success) {
      setFormError(validated.error.issues[0]?.message ?? "Check your name, email, and phone number.");
      return;
    }
    if (!payload.contactConsent) {
      setFormError("Please confirm you would like Northnest to contact you.");
      return;
    }
    const result = await request.mutateAsync({ data: payload });
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setFormSuccess(website ? "Thank you." : "Your trip enquiry has been saved. Northnest can follow up using the contact details you provided.");
  }

  const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startLabel = answers.dates?.startDate ?? "";
  const endLabel = answers.dates?.endDate ?? "";

  return (
    <section className="plan-layout" id="form">
      <div className="wrap">
        <div className={"grid items-start gap-[clamp(28px,4vw,56px)]"}>
          <div className="form-card [background:var(--mist)] [border-radius:var(--radius-lg)] [box-shadow:var(--shadow-soft)]">
            {formSuccess ? (
              <div role="status" className="pw-submission-success">
                <h2>Thank you.</h2>
                <p>{formSuccess}</p>
                {selectedTrips.length > 0 && <p>Your selected journeys: {selectedTrips.join(", ")}</p>}
              </div>
            ) : (
              <form noValidate onSubmit={submitEnquiry}>
                <h2>Tell us about your trip</h2>
                <p className="sub">Six quick questions, one at a time. The more you share, the sharper our first ideas.</p>
                {selectedTrips.length > 0 && (
                  <div className="pw-selected-trips">
                    <h3>Journeys in your trip</h3>
                    <ul>
                      {selectedTrips.map((title) => (
                        <li key={title}>
                          {title}
                          <button type="button" aria-label={`Remove ${title} from your trip`} onClick={() => setSelectedTrips((current) => current.filter((item) => item !== title))}>×</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="pw-progress">
                  <p className="pw-count uppercase font-semibold tracking-[0.12em]">Step {step + 1} of 6</p>
                  <div className="pw-bar rounded-full h-[6px] bg-[rgba(63,95,58,0.1)] overflow-hidden" aria-hidden="true">
                    <span style={{ width: `${((step + 1) / 6) * 100}%` }} />
                  </div>
                  <ol className="pw-steps list-none">
                    {stepNames.map((name, index) => (
                      <li key={name}>
                        <button type="button" className={index < step ? "is-done" : ""} aria-current={index === step ? "step" : undefined} disabled={index > step} onClick={() => setStep(index)}>
                          <span className="pw-dot rounded-full h-[26px] place-items-center w-[26px]">{index < step ? "✓" : index + 1}</span>
                          <span className="pw-label">{name}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pw-step min-h-[180px]" key={step}>
                  {step === 0 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>What kind of trip are you after?</h3>
                      <div className="pw-options gap-[0.6rem]">
                        {tripTypes.map((choice) => (
                          <button key={choice} className={`pw-option text-left${answers.tripType === choice ? " is-on" : ""}`} type="button" aria-pressed={answers.tripType === choice} onClick={() => updateAnswer("tripType", choice)}>{choice}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>Which states are calling you?</h3>
                      <p className="pw-hint">(pick any)</p>
                      <div className="pw-options gap-[0.6rem]">
                        {([...states, "Not sure, guide me"] as const).map((state) => (
                          <button key={state} className={`pw-option text-left${answers.states.includes(state) ? " is-on" : ""}`} type="button" aria-pressed={answers.states.includes(state)} onClick={() => toggleState(state)}>{state}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>How many of you are travelling?</h3>
                      <p className="pw-hint">Count everyone, including you.</p>
                      <div className="pw-sizes">
                        {[1, 2, 3, 4, 5, 6, 7].map((size) => (
                          <button key={size} className={`pw-size${answers.partySize === size ? " is-on" : ""}`} type="button" aria-pressed={answers.partySize === size} onClick={() => updateAnswer("partySize", size)}>{size}</button>
                        ))}
                        <button className={`pw-size pw-size-custom${answers.partySize !== undefined && answers.partySize > 7 ? " is-on" : ""}`} type="button" aria-pressed={answers.partySize !== undefined && answers.partySize > 7} onClick={() => updateAnswer("partySize", 8)}>More</button>
                      </div>
                      {answers.partySize !== undefined && answers.partySize > 7 && (
                        <label className="pw-custom block">
                          Group size
                          <input aria-label="Group size" type="number" min="8" max="100" value={answers.partySize} onChange={(event) => updateAnswer("partySize", Number(event.currentTarget.value))} />
                        </label>
                      )}
                    </div>
                  )}

                  {step === 3 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>When would you like to go?</h3>
                      <p className="pw-hint">Tap your first day, then your last. We'll confirm availability when we reply.</p>
                      <div className="cal">
                        <button className="cal-nav cal-prev" type="button" aria-label="Previous month" disabled={calendarMonth.getFullYear() === today.getFullYear() && calendarMonth.getMonth() <= today.getMonth()} onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button>
                        <button className="cal-nav cal-next" type="button" aria-label="Next month" onClick={() => setCalendarMonth((month) => new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button>
                        <div className="cal-months">
                          <div className="cal-month">
                            <p className="cal-title">{calendarMonth.toLocaleDateString("en", { month: "long", year: "numeric" })}</p>
                            <div className="cal-grid">
                              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => <span className="cal-wd" key={day}>{day}</span>)}
                              {Array.from({ length: offset }, (_, index) => <span className="cal-empty" key={`empty-${index}`} />)}
                              {Array.from({ length: daysInMonth }, (_, index) => {
                                const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), index + 1);
                                const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
                                const isOff = date < today;
                                const isStart = value === startLabel;
                                const isEnd = value === endLabel;
                                const inRange = Boolean(startLabel && endLabel && value > startLabel && value < endLabel);
                                return <button key={value} className={`cal-day${isOff ? " is-off" : ""}${isStart ? " is-start" : ""}${isEnd ? " is-end" : ""}${inRange ? " in-range" : ""}`} type="button" aria-label={date.toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })} aria-pressed={isStart || isEnd} disabled={isOff} onClick={() => selectCalendarDate(date)}>{index + 1}</button>;
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="pw-picked">{startLabel ? <>{startLabel}{endLabel ? ` – ${endLabel}` : " — choose your last day"}</> : "Select dates to begin"}</p>
                      <button className={`pw-flex${answers.dates?.flexible ? " is-on" : ""}`} type="button" aria-pressed={answers.dates?.flexible ?? false} onClick={() => updateDates({ flexible: !answers.dates?.flexible })}>My dates are flexible</button>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>What should the days be full of?</h3>
                      <p className="pw-hint">(pick any)</p>
                      <div className="pw-options gap-[0.6rem]">
                        {interests.map((interest) => (
                          <button key={interest} className={`pw-option text-left${answers.interests?.includes(interest) ? " is-on" : ""}`} type="button" aria-pressed={answers.interests?.includes(interest) ?? false} onClick={() => toggleInterest(interest)}>{interest}</button>
                        ))}
                      </div>
                      <p className="pw-sublabel">Budget guide, per person (optional)</p>
                      <div className="pw-options gap-[0.6rem]">
                        {budgets.map((budget) => (
                          <button key={budget} className={`pw-option text-left${answers.budget === budget ? " is-on" : ""}`} type="button" aria-pressed={answers.budget === budget} onClick={() => updateAnswer("budget", budget)}>{budget}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="pw-q">
                      <h3 tabIndex={-1}>Last step: where should we send ideas?</h3>
                      <div className="pw-recap">
                        <p>Your trip so far</p>
                        <ul>
                          {answers.tripType && <li><span>Trip</span> {answers.tripType}</li>}
                          {answers.states.length > 0 && <li><span>States</span> {answers.states.join(", ")}</li>}
                          {answers.partySize && <li><span>Who</span> {answers.partySize} travellers</li>}
                          {answers.dates?.flexible && <li><span>When</span> Flexible</li>}
                          {startLabel && endLabel && <li><span>When</span> {startLabel} – {endLabel}</li>}
                          {answers.interests?.length ? <li><span>Days</span> {answers.interests.join(", ")}</li> : null}
                          {answers.budget && <li><span>Budget</span> {answers.budget}</li>}
                        </ul>
                      </div>
                      <label className="block" htmlFor="trip-name">Your name *</label>
                      <input id="trip-name" name="name" type="text" placeholder="First and last" autoComplete="name" required maxLength={100} />
                      <label className="block" htmlFor="trip-email">Email *</label>
                      <input id="trip-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" required maxLength={254} />
                      <label className="block" htmlFor="trip-phone">Phone / WhatsApp (optional, with country code)</label>
                      <input id="trip-phone" name="phone" type="tel" placeholder="e.g. +91 98765 43210" autoComplete="tel" maxLength={40} />
                      <label className="block" htmlFor="trip-country">Where you're based (helps us quote in your currency)</label>
                      <input id="trip-country" type="text" value={answers.country ?? ""} placeholder="e.g. United Kingdom / India" autoComplete="country-name" maxLength={100} onChange={(event) => updateAnswer("country", event.currentTarget.value)} />
                      <label className="block" htmlFor="trip-message">Anything else we should know?</label>
                      <textarea id="trip-message" value={answers.message ?? ""} placeholder="Access needs, a special occasion, must-sees, who's travelling…" maxLength={2000} onChange={(event) => updateAnswer("message", event.currentTarget.value)} />
                      <label className="pw-consent">
                        <input type="checkbox" name="contactConsent" required />
                        <span>I'd like Northnest to contact me about planning this trip. * We never sell your details.</span>
                      </label>
                      {selectedTrips.length > 0 && <p>Selected journeys: {selectedTrips.join(", ")}</p>}
                      <p className="pw-hint">Or message us on WhatsApp for near-term dates.</p>
                    </div>
                  )}
                </div>

                <div className="absolute left-[-10000px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this empty</label>
                  <input id="website" type="text" tabIndex={-1} autoComplete="off" name="website" />
                </div>
                {formError && <p className="pw-error" role="alert">{formError}</p>}
                <div className="form-foot pw-nav is-sticky items-center flex-wrap gap-[0.8rem] border-t border-[var(--line)]">
                  {step > 0 && <button className="btn btn-back" type="button" onClick={() => { setStep((current) => Math.max(current - 1, 0)); setFormError(""); }}>Back</button>}
                  {step < 5 ? (
                    <>
                      <button className="btn btn-primary" type="button" onClick={() => moveStep(false)}>Continue</button>
                      {step !== 2 && <button className="pw-skip underline" type="button" onClick={() => moveStep(true)}>Skip for now</button>}
                    </>
                  ) : (
                    <button className="btn btn-primary" type="submit" disabled={request.isPending}>{request.isPending ? "Sending…" : "Send my enquiry"}</button>
                  )}
                </div>
              </form>
            )}
          </div>
          <aside className="aside gap-[1.1rem] top-[94px]">
            <div className="card [background:var(--mist)] [border-radius:var(--radius)] [box-shadow:var(--shadow-soft)] [@media(max-width:960px)]:flex-1">
              <h3>What happens next</h3>
              <ul className="next-list flex-col gap-[0.9rem] list-none">
                <li><span className="n rounded-full flex-none h-[28px] place-items-center w-[28px]">1</span><span className="t"><b>We read it properly</b>A person who knows the ground, not a bot.</span></li>
                <li><span className="n rounded-full flex-none h-[28px] place-items-center w-[28px]">2</span><span className="t"><b>We reply within the hour</b>On WhatsApp, 9am to 9pm. First ideas, then a costed preview in your currency.</span></li>
                <li><span className="n rounded-full flex-none h-[28px] place-items-center w-[28px]">3</span><span className="t"><b>You shape it</b>Adjust freely; reserve only when it's right.</span></li>
              </ul>
            </div>
            <div className="card [background:var(--mist)] [border-radius:var(--radius)] [box-shadow:var(--shadow-soft)] [@media(max-width:960px)]:flex-1">
              <h3>Prefer to talk?</h3>
              <p>Choose the conversation that suits you best.</p>
              <a href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." target="_blank" rel="noreferrer">Message us on WhatsApp</a>
              <a href="mailto:info@northnest.in">info@northnest.in</a>
              <a href="mailto:trade@northnest.in">Travel agents & B2B</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
function ImportedSectionQuickAnswers() {
  return (
    <section className="safety [background:var(--paper)]" id="faq">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Quick answers.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Before you send</span>
        </div>
        <div className="faq-grid [gap:1rem_2.4rem]">
          <div>
            <div className="faq-item open [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="true" onClick={toggleFaq}>How soon will I hear back?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]" aria-hidden="false">A real person replies on WhatsApp within the hour, 9am to 9pm, then follows up with first ideas or a costed preview. Messages after 9pm are answered first thing the next morning.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>Does enquiring commit me to anything?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]" aria-hidden="true">Not at all. The first conversation and the costed preview are free and carry no obligation. You only reserve, with a deposit, never a full prepayment, once you're happy with the plan.</div>
            </div>
          </div>
          <div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>Can you help with permits and flights?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]" aria-hidden="true">We arrange all Inner Line and Protected Area Permits and confirm them in writing before you travel. We advise on flights to the gateway (usually Guwahati) but don't sell them, you book those directly for the best fare.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>I'm a travel agent, can we work together?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]" aria-hidden="true">Yes. We work with international specialist operators and agents on a B2B basis. Choose “B2B / travel-agent partnership” in the form, or write to trade@northnest.in, and we'll share rates and terms.</div>
            </div>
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
            <a href="/journeys">Journeys</a>
            <a href="/how-it-works">How it works</a>
            <a href="#">Plan your trip</a>
          </div>
          <div className="foot-col">
            <h2>Company</h2>
            <a href="/about">About us</a>
            <a href="#contact">Contact</a>
            <a href="mailto:trade@northnest.in">Travel-agent partnerships</a>
          </div>
          <div className="foot-col">
            <h2>Good to know</h2>
            <a href="/journeys#permits">Permits &amp; safety</a>
            <a href="/journeys#when">Best time to visit</a>
            <a href="/how-it-works#pricing">Pricing</a>
            <a href="#guide">Free planning guide</a>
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
