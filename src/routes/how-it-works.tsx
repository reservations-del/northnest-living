import { useState, type MouseEvent as ReactMouseEvent } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSiteMenu } from "../lib/use-site-menu";
import capturedCSS from "../styles/pages/how-it-works.css?raw";

function toggleAccordionItem(event: ReactMouseEvent<HTMLButtonElement>) {
  const item = event.currentTarget.closest(".accordion-item");
  if (!item) return;
  const isOpen = item.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  item.querySelector(".accordion-desc")?.setAttribute("aria-hidden", String(!isOpen));
}

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [
    { title: "How It Works | Planning a Northeast India Trip with Northnest" },
    { name: "description", content: "See how Northnest plans, prices, and supports a thoughtful journey through Northeast India." },
    { property: "og:title", content: "How It Works | Planning a Northeast India Trip with Northnest" },
    { property: "og:description", content: "See how Northnest plans, prices, and supports a thoughtful journey through Northeast India." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "className": "lora_22b62962-module__uMQZXq__variable manrope_59df1c12-module__oxVZlW__variable", "lang": "en" }, body: { "style": { "--img-footer-scenery": "url(\"/site-assets/e980c663bf389997.webp\")" } as import("react").CSSProperties } } },
  component: Index,
});

function Index() {
  const mobileMenu = useSiteMenu();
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
      <div className="page-how">
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a href="/journeys">Journeys</a>
              <a href="/plan">Plan Your Trip</a>
              <a href="/destinations">Destinations</a>
              <div className="nav-dd active">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="309">
                  <a className="active" aria-current="page" href="#" role="menuitem">How It Works<span className="dd-sub">How a journey comes together</span></a>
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
              <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan">Plan my trip</a>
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
            <img className="object-cover [max-width:100%] [z-index:0]" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="Rows of tea bushes under tall shade trees in an Assam tea garden" fetchPriority="high" decoding="async" sizes="100vw" srcSet="/site-assets/51d5bda4ad080742.avif 640w, /site-assets/6d6b0cf30688a763.avif 750w, /site-assets/09498b4eb0987a31.avif 828w, /site-assets/7215d6ba401993a5.avif 1080w, /site-assets/14c0a4ab6d526df7.avif 1200w, /site-assets/ee3173b2738bf2ca.avif 1920w, /site-assets/bcc12e00467c4c1c.avif 2048w, /site-assets/4bddd6f0e713532b.avif 3840w" src="/site-assets/4bddd6f0e713532b.avif" />
            <div className="wrap hero-inner relative [z-index:2] [@media(max-width:640px)]:text-center">
              <h1>You bring the curiosity. <span className="serif-i [color:rgb(221,178,87)]">We carry the rest.</span></h1>
              <p>Planning the Northeast from afar is hard, permits, roads, seasons, who to trust. Here's exactly how we take that weight off you, from the first conversation to the day you come home.</p>
              <div className="hero-ctas flex-wrap gap-[0.85rem]">
                <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#steps">See the six steps</a>
                <a className="btn btn-ghost-light items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="#pricing">How pricing works</a>
              </div>
            </div>
          </section>
          <ImportedSectionSixStepsAndThe />
          <ImportedSectionWhatWellHeldActually />
          <ImportedSectionFivePrinciplesWeDon />
          <ImportedSectionNoBlackBoxesAnd />
          <ImportedSectionBeforeYouBegin />
          <section className="cta-band scenic-outro [color:var(--ink)]" id="plan">
            <div className="wrap eyebrow-below text-center">
              <h2>Start with a conversation, <span className="serif-i [color:var(--gold-text)]">not a commitment.</span></h2>
              <span className="eyebrow center items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Ready when you are</span>
              <p>Tell us the kind of days you're after and we'll take it from there, a costed preview, honest advice, and no pressure to book.</p>
              <div className="cta-ctas flex-wrap gap-[0.8rem] justify-center">
                <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan">Plan a custom trip</a>
                <a className="btn btn-ghost-light items-center rounded-[999px] justify-center [border:1px_solid_var(--line-strong)] [border-image:none] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys">Browse journeys first</a>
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
        <a href="/plan">Plan Your Trip</a>
        <a href="/destinations">Destinations</a>
        <a className="active" aria-current="page" href="#">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:justify-center [@media(max-width:949px)]:[width:100%]" href="/plan">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedSectionSixStepsAndThe() {
  return (
    <section id="steps">
      <div className="wrap">
        <div className="section-head center eyebrow-below max-w-[60ch] text-center">
          <h2>Six steps, and the hard parts are ours.</h2>
          <span className="eyebrow center items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">The process</span>
          <p>No black box, no pressure. You see each stage, and you approve everything before it's confirmed.</p>
        </div>
        <div className="timeline is-armed max-w-[800px] relative">
          <div className={"tl-step in \x6cine-lit relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]"} id="step-1">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--green)] [box-shadow:var(--shadow-soft)] [color:var(--cream-light)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">1</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>Tell us what you're after</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">Day 1 · a conversation</span>
              <p>Share the shape of the trip, pace, interests, dates, comfort level and a rough budget. A real conversation with someone who knows the ground, not a template form. If you're not sure yet, that's fine; that's what we're for.</p>
            </div>
          </div>
          <div className={"tl-step in \x6cine-lit relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]"} id="step-2">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--gold)] [box-shadow:var(--shadow-soft)] [color:var(--green-800)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">2</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>We design it, with hosts</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">Behind the scenes</span>
              <p>We co-design your route with consenting local hosts and makers, checking who can genuinely welcome you, what's in season, and which permits apply. Every element is costed transparently, and communities are asked before they're offered.</p>
            </div>
          </div>
          <div className={"tl-step in \x6cine-lit relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]"} id="step-3">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--green)] [box-shadow:var(--shadow-soft)] [color:var(--cream-light)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">3</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>You approve a costed preview</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">Usually within 2–3 days</span>
              <p>You receive a clear day-by-day, honest pricing in your currency, and exactly what is and isn't included. Change the pace, swap a stay, add a day, adjust freely until it's right. Nothing is booked until you say so.</p>
            </div>
          </div>
          <div className={"tl-step in \x6cine-lit relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]"} id="step-4">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--gold)] [box-shadow:var(--shadow-soft)] [color:var(--green-800)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">4</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>Reserve with a deposit, permits handled</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">You're in control</span>
              <p>Reserve with a deposit, never a full prepayment to a stranger. We lock your dates, rooms and transport, and our permits desk arranges any Inner Line or Protected Area Permit and confirms your position in writing.</p>
            </div>
          </div>
          <div className={"tl-step in \x6cine-lit relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]"} id="step-5">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--green)] [box-shadow:var(--shadow-soft)] [color:var(--cream-light)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">5</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>You travel, well held</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">On the ground</span>
              <p>A local lead, a considered pace, a Route Safety File for your route and a 24×7 duty line for your dates. Vetted drivers, no night driving on mountain roads, a buffer day built into the hills. You arrive, and the Northeast does the rest.</p>
            </div>
          </div>
          <div className="tl-step in relative [transition:opacity_0.7s,transform_0.7s_cubic-bezier(0.22,0.61,0.36,1)]" id="step-6">
            <div className="tl-rail items-center flex-col relative">
              <div className="tl-num rounded-[50%] flex-none place-items-center [background:var(--gold)] [box-shadow:var(--shadow-soft)] [color:var(--green-800)] [font-family:var(--f-display),Georgia,serif] [font-weight:400] [z-index:2]">6</div>
              <div className="tl-line bottom-[-2.4rem] absolute w-[2px] [background:var(--line-strong)] [transition:transform_0.6s] [z-index:1]" />
            </div>
            <div className="tl-body">
              <h3>We close the loop</h3>
              <span className="tl-tag [color:var(--green)] [font-size:0.82rem] [font-weight:600] [letter-spacing:0.005em]">After you're home</span>
              <p>A short reflection, a verified review, and an impact record for the communities you visited, what reached them, in numbers. Responsibility measured, not vaguely claimed. It's how we keep earning the trust of the region.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhatWellHeldActually() {
  return (
    <section className="[background:var(--paper)]" id="included">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>What "well held" actually means.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">On every journey</span>
          <p>The same standards hold whether you join a set departure or design a private trip they're not upsells.</p>
        </div>
        <div className="inc-grid accordion-grid [@media(max-width:640px)]:[border-top:1px_solid_var(--line)]">
          <div className="inc-item accordion-item is-open [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="true">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" />
                </svg>
              </span>
              <h3>Permits handled</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="false">
              <p>Inner Line and Protected Area Permits arranged and confirmed in writing before you travel.</p>
            </div>
          </div>
          <div className="inc-item accordion-item [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <h3>A Route Safety File</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="true">
              <p>Nearest hospital, evacuation route, network dead zones and landslide-prone stretches, mapped for your route.</p>
            </div>
          </div>
          <div className="inc-item accordion-item [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <h3>A 24×7 duty line</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="true">
              <p>A real person on call for the length of your trip, not a chatbot, not a queue.</p>
            </div>
          </div>
          <div className="inc-item accordion-item [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                </svg>
              </span>
              <h3>Local hosts &amp; guides</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="true">
              <p>Named, consenting hosts and makers, paid fairly and credited for the knowledge they hold.</p>
            </div>
          </div>
          <div className="inc-item accordion-item [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h3>Transparent pricing</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="true">
              <p>USD and INR shown openly, all-inclusive quotes, deposit not prepayment, clear cancellation terms.</p>
            </div>
          </div>
          <div className="inc-item accordion-item [@media(max-width:640px)]:max-w-none [@media(max-width:640px)]:[border-bottom:1px_solid_var(--line)]">
            <button className={"inc-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)]">
                <svg viewBox="0 0 24 24">
                  <path d="M3 3v18h18" />
                  <path d="M18 9l-5 5-2-2-4 4" />
                </svg>
              </span>
              <h3>An impact record</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="inc-desc accordion-desc" aria-hidden="true">
              <p>What your trip returned to the communities you visited, measured, and shared with you.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFivePrinciplesWeDon() {
  return (
    <section className="principles [background:var(--paper)] [color:var(--ink)]" id="principles">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Five principles we don't bend.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">What guides every decision</span>
          <p>They shape who we work with, how we price, and what we'll politely decline to do.</p>
        </div>
        <div className="prin-grid [gap:1rem]">
          <div className="prin items-start gap-[0.9rem]">
            <div className="n rounded-[12px] h-[46px] place-items-center w-[46px] [background:rgba(199,154,59,0.12)] [color:var(--gold-text)] [font-family:var(--f-display),Georgia,serif] [font-size:1.25rem] [font-weight:500] [line-height:1]">01</div>
            <h3>Respectful Access</h3>
            <p>Communities decide what can be shared. Culture is never treated as a spectacle.</p>
          </div>
          <div className="prin items-start gap-[0.9rem]">
            <div className="n rounded-[12px] h-[46px] place-items-center w-[46px] [background:rgba(199,154,59,0.12)] [color:var(--gold-text)] [font-family:var(--f-display),Georgia,serif] [font-size:1.25rem] [font-weight:500] [line-height:1]">02</div>
            <h3>Local Authority</h3>
            <p>Hosts, guides and makers are primary partners in designing every journey.</p>
          </div>
          <div className="prin items-start gap-[0.9rem]">
            <div className="n rounded-[12px] h-[46px] place-items-center w-[46px] [background:rgba(199,154,59,0.12)] [color:var(--gold-text)] [font-family:var(--f-display),Georgia,serif] [font-size:1.25rem] [font-weight:500] [line-height:1]">03</div>
            <h3>Slow by Design</h3>
            <p>Fewer places, longer stays, less rushing. The pace is the point.</p>
          </div>
          <div className="prin items-start gap-[0.9rem]">
            <div className="n rounded-[12px] h-[46px] place-items-center w-[46px] [background:rgba(199,154,59,0.12)] [color:var(--gold-text)] [font-family:var(--f-display),Georgia,serif] [font-size:1.25rem] [font-weight:500] [line-height:1]">04</div>
            <h3>Comfort with Context</h3>
            <p>Dependable transport, stays, hygiene and safety, without losing authenticity.</p>
          </div>
          <div className="prin items-start gap-[0.9rem]">
            <div className="n rounded-[12px] h-[46px] place-items-center w-[46px] [background:rgba(199,154,59,0.12)] [color:var(--gold-text)] [font-family:var(--f-display),Georgia,serif] [font-size:1.25rem] [font-weight:500] [line-height:1]">05</div>
            <h3>Observable Responsibility</h3>
            <p>Impact and local benefit are measured, not vaguely claimed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoBlackBoxesAnd() {
  return (
    <section className="pricing" id="pricing">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>No black boxes, and no discounting.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">How pricing works</span>
          <p>We protect price by adding value and certainty, not by cutting corners or racing competitors to the bottom.</p>
        </div>
        <div className={"\x67rid items-center gap-[clamp(28px,5vw,60px)]"}>
          <ul className="price-list flex-col list-none [gap:1rem]">
            <li>
              <span className={"\x70l-ic rounded-[50%] flex-none h-[40px] place-items-center w-[40px] [background:rgba(63,95,58,0.1)]"}>
                <svg viewBox="0 0 24 24">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h3>Shown up front</h3>
              <p>Every journey carries a from-price in USD and INR before you ever write to us.</p>
            </li>
            <li>
              <span className={"\x70l-ic rounded-[50%] flex-none h-[40px] place-items-center w-[40px] [background:rgba(63,95,58,0.1)]"}>
                <svg viewBox="0 0 24 24">
                  <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                  <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                  <path d="M12 22.08V12" />
                </svg>
              </span>
              <h3>All-inclusive quotes</h3>
              <p>Accommodation, internal transport, permits, a naturalist or cultural lead where relevant, and most meals.</p>
            </li>
            <li>
              <span className={"\x70l-ic rounded-[50%] flex-none h-[40px] place-items-center w-[40px] [background:rgba(63,95,58,0.1)]"}>
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </span>
              <h3>Deposit, not prepayment</h3>
              <p>Reserve with a deposit and pay the balance on a clear schedule before travel.</p>
            </li>
            <li>
              <span className={"\x70l-ic rounded-[50%] flex-none h-[40px] place-items-center w-[40px] [background:rgba(63,95,58,0.1)]"}>
                <svg viewBox="0 0 24 24">
                  <path d="M12 3v18" />
                  <path d="M8 21h8" />
                  <path d="M3 7h18" />
                  <path d="M6 7l-3 6h6z" />
                  <path d="M18 7l-3 6h6z" />
                </svg>
              </span>
              <h3>Fair to the ground</h3>
              <p>Hosts and makers are paid fairly and transparently, a share you can see in the quote.</p>
            </li>
          </ul>
          <div className="price-panel [background:var(--mist)] [border:1px_solid_var(--line)] [border-radius:var(--radius-lg)] [box-shadow:var(--shadow-soft)] [color:var(--ink)]">
            <span className="eyebrow items-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Indicative from-pricing</span>
            <h3>What a journey tends to cost</h3>
            <div className="row justify-between [border-bottom:1px_solid_var(--line)] [font-size:0.92rem] [gap:1rem]">
              <span>Destinations (day)</span>
              <span>from ₹2,500</span>
            </div>
            <div className="row justify-between [border-bottom:1px_solid_var(--line)] [font-size:0.92rem] [gap:1rem]">
              <span>Custom, domestic</span>
              <span>₹9k–18k pp / night</span>
            </div>
            <div className="row justify-between [border-bottom:1px_solid_var(--line)] [font-size:0.92rem] [gap:1rem]">
              <span>Custom, international</span>
              <span>$180–350 pp / night</span>
            </div>
            <div className="row justify-between [border-bottom:1px_solid_var(--line)] [font-size:0.92rem] [gap:1rem]">
              <span>Deposit to reserve</span>
              <span>Part-payment</span>
            </div>
            <div className="row justify-between [border-bottom:1px_solid_var(--line)] [border-bottom-color:currentcolor] [border-bottom-style:none] [border-bottom-width:medium] [font-size:0.92rem] [gap:1rem]">
              <span>Balance</span>
              <span>Before travel</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBeforeYouBegin() {
  return (
    <section className="safety [background:var(--paper)]" id="faq">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Before you begin.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-size:0.74rem] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">The practical questions</span>
        </div>
        <div className="faq-grid [gap:1rem_2.4rem]">
          <div>
            <div className="faq-item open [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">How long does planning take?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">A first costed preview usually reaches you within two to three working days. Custom or multi-state journeys can take a little longer while we confirm hosts and permits. Start four to eight weeks ahead where you can, longer for peak dates like the Hornbill Festival.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Do I pay the full amount up front?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">No. You reserve with a deposit and pay the balance on a clear schedule before travel, never a full prepayment. We quote in your currency and give you a named person to reach at every stage.</div>
            </div>
          </div>
          <div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Can I change things after booking?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">Within reason, yes. Small adjustments are usually fine; larger changes may affect price or availability, and we'll always tell you honestly before anything is confirmed. Cancellation and change terms are shared in writing up front.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <div className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem]">Who handles the permits?<span className="ind flex-none" /></div>
              <div className="faq-a [color:var(--ink-soft)] [font-size:0.92rem] [overflow:hidden] [transition:max-height_0.35s]">We do. Our permits desk arranges any Inner Line Permit or Protected Area Permit for the states that require them and confirms your position in writing before you travel, whatever your nationality.</div>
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
            <a href="#">How it works</a>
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
            <a href="#pricing">Pricing</a>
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
