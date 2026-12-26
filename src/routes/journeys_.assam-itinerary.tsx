import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSiteMenu } from "../lib/use-site-menu";
import capturedCSS from "../styles/pages/journeys.assam-itinerary.css?raw";

export const Route = createFileRoute("/journeys_/assam-itinerary")({
  head: () => ({ meta: [
    { title: "Assam Itinerary, 10 days | Northnest" },
    { name: "description", content: "Explore a ten-day Assam journey from Guwahati through Pobitora, Nameri, Kaziranga, Majuli and Sivasagar." },
    { property: "og:title", content: "Assam Itinerary, 10 days | Northnest" },
    { property: "og:description", content: "Explore a ten-day Assam journey from Guwahati through Pobitora, Nameri, Kaziranga, Majuli and Sivasagar." },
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
      <div className="page-experience page-journey">
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem] [max-width:var(--maxw)]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a href="/journeys">Journeys</a>
              <a href="/plan">Plan Your Trip</a>
              <a href="/destinations">Destinations</a>
              <div className="nav-dd relative">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [background:0px_0px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="437">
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
              <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/plan?selected=Assam%20Itinerary#form">Plan my trip</a>
              <button className="menu-toggle [background:0px_0px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer]" id="menuToggle" aria-label={mobileMenu.isOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenu.isOpen} aria-controls="navDrawer" ref={mobileMenu.triggerRef} onClick={mobileMenu.toggle}>
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>
        <div className={"nav-scrim [@media(max-width:949px)]:fixed [@media(max-width:949px)]:invisible [@media(max-width:949px)]:[background:rgba(43,46,38,0.45)] [@media(max-width:949px)]:[inset:0px] [@media(max-width:949px)]:[z-index:90]" + (mobileMenu.isOpen ? " show" : "")} aria-hidden="true" onClick={mobileMenu.close} />
        <ImportedAsideMenu isOpen={mobileMenu.isOpen} onClose={mobileMenu.close} />
        <main id="top">
          <section className="detail-hero items-end min-h-[clamp(300px,38vw,440px)] [color:var(--cream-light)] [overflow:hidden]" style={{ backgroundImage: "url(\"/site-assets/878513ae41aee4a8.jpg\")" }}>
            <div className="wrap relative [max-width:var(--maxw)] [z-index:2]">
              <p className="crumbs [font-size:0.8rem]"><a href="/journeys">Journeys</a> / Assam Itinerary</p>
              <div className="d-badges flex-wrap [gap:0.5rem]">
                <span>10 days / 9 nights</span>
                <span>Assam</span>
              </div>
              <h1>Assam Itinerary</h1>
              <p className="d-region items-center [font-size:1rem] [font-weight:400] [gap:0.5rem]">Guwahati – Pobitora – Nameri – Kaziranga – Majuli – Sivasagar</p>
            </div>
          </section>
          <ImportedSectionDayByDay journeyTitle="Assam Itinerary" />
        </main>
        <div className="footer-transition h-[clamp(220px,26vw,380px)]" aria-hidden="true" />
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
    <aside className={"nav-drawer " + (isOpen ? "show " : "") + "[@media(max-width:949px)]:flex-col [@media(max-width:949px)]:fixed [@media(max-width:949px)]:invisible [@media(max-width:949px)]:w-[min(82vw,330px)] [@media(max-width:949px)]:[background:var(--paper)] [@media(max-width:949px)]:[border-left:1px_solid_var(--line)] [@media(max-width:949px)]:[bottom:0px] [@media(max-width:949px)]:[box-shadow:rgba(44,74,46,0.5)_-18px_0px_50px_-28px] [@media(max-width:949px)]:[overflow-y:auto] [@media(max-width:949px)]:[overscroll-behavior:contain] [@media(max-width:949px)]:[right:0px] [@media(max-width:949px)]:[top:0px] [@media(max-width:949px)]:[z-index:91]}" id="navDrawer" aria-label="Menu" aria-hidden={!isOpen} inert={!isOpen}>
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
        <a href="/how-it-works">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:justify-center [@media(max-width:949px)]:[width:100%]" href="/plan?selected=Assam%20Itinerary#form">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedSectionDayByDay({ journeyTitle }: { journeyTitle: string }) {
  const [isAdded, setIsAdded] = useState(false);
  return (
    <section className="detail-body">
      <div className="wrap max-w-[1040px]">
        <div className="detail-grid items-start gap-[clamp(24px,3vw,40px)]">
          <div className="detail-main">
            <section>
              <p className="detail-lead max-w-[60ch] [font-size:1.12rem] [font-weight:400] [line-height:1.7]">10 days through Assam, from Guwahati to Jorhat / Dibrugarh Airport.</p>
            </section>
            <section className="detail-panel [background:0px_0px] [box-shadow:none]">
              <h2 className="detail-h normal-case [font-size:clamp(1.22rem,1.7vw,1.4rem)]">Day by day</h2>
              <ol className="jd-days flex-col list-none">
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">1</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 1</span>
                    <h3>Guwahati → Sualkuchi (return to Guwahati)</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Guwahati</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Sualkuchi</span>
                      </li>
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Guwahati</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 2 hours round trip</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Drive to Sualkuchi</li>
                      <li>Visit silk farms and learn about sericulture</li>
                      <li>Visit private looms and witness the rich textile and weaving culture</li>
                      <li>Drive back to the hotel in Guwahati</li>
                      <li>Spend the evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Transfers</span>
                          <span>Stay</span>
                          <span>Driver's expenses, tolls and parking tickets</span>
                          <span>Local guide</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Breakfast</span>
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">2</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 2</span>
                    <h3>Guwahati → Pobitora</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Guwahati</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive · Approx. 1.5 hours</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Pobitora</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 1.5 hours</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Visit Kamakhya Temple</li>
                      <li>Visit the Commonwealth War Memorial</li>
                      <li>Drive to Mayong</li>
                      <li>Visit the mystic village and museum</li>
                      <li>Drive to Pobitora National Park and check in to the hotel</li>
                      <li>Evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Transfers</span>
                          <span>Stay</span>
                          <span>Breakfast</span>
                          <span>Entries into premises</span>
                          <span>Local guide</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">3</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 3</span>
                    <h3>Pobitora → Nameri</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Pobitora</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive · Approx. 4.5 hours</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Nameri</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 4.5 hours</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Morning jeep safari at Pobitora National Park</li>
                      <li>Check out of the hotel</li>
                      <li>Drive to Nameri and check in</li>
                      <li>Evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Breakfast</span>
                          <span>Transfers</span>
                          <span>Stay</span>
                          <span>Safari</span>
                          <span>Naturalist</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">4</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 4</span>
                    <h3>Nameri → Tezpur</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Nameri</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive · Approx. 1 hour</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Tezpur</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 1 hour</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Trekking in Nameri National Park</li>
                      <li>Rafting in Nameri National Park (17 km stretch)</li>
                      <li>Outdoor lunch on the riverbank</li>
                      <li>Village walk at Nameri</li>
                      <li>Drive to Tezpur for the night</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>River rafting</span>
                          <span>Forest entry</span>
                          <span>Naturalist</span>
                          <span>Lunch</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">5</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 5</span>
                    <h3>Tezpur → Kaziranga</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Tezpur</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive · Approx. 2 hours</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Kaziranga</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 2 hours</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Visit the 4th-century (Gupta period) stone gate of Da Parbatia</li>
                      <li>Visit the 8th-century Shiva Temple</li>
                      <li>Visit Cole Park to see archaeological remains and learn the legend of Usha-Anirudha</li>
                      <li>Dolphin boat safari (3 pm)</li>
                      <li>Drive to Kaziranga (approx. 2 hours) and check in to the hotel</li>
                      <li>Evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>All entries</span>
                          <span>Boat safari</span>
                          <span>Guide</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">6</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 6</span>
                    <h3>Kaziranga → Kaziranga</h3>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Morning jeep safari, Kohora range (7:30 am)</li>
                      <li>Afternoon jeep safari, Burapahar range (1:30 pm)</li>
                      <li>Cultural show at Orchid Park (6:30 pm)</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>Jeep safari, forest entry</span>
                          <span>Entry for cultural show</span>
                          <span>Naturalist</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">7</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 7</span>
                    <h3>Kaziranga → Kaziranga</h3>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Morning jeep safari, Agaratoli range (7:30 am)</li>
                      <li>Afternoon jeep safari, Bagori range (1:30 pm)</li>
                      <li>Evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>Jeep safari, forest entry</span>
                          <span>Naturalist</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">8</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 8</span>
                    <h3>Kaziranga → Majuli</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Kaziranga</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Nimati</span>
                        <span className="jd-leg-note italic [color:var(--ink-soft)] [font-size:0.75rem]">5:30 am start, packed breakfast on the way</span>
                      </li>
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Ferry · Approx. 1 hour</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Majuli</span>
                        <span className="jd-leg-note italic [color:var(--ink-soft)] [font-size:0.75rem]">Morning ferry at 8 am</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 3.5 hours (includes a 1-hour ferry ride)</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Drive to Nimati at 5:30 am</li>
                      <li>Packed breakfast on the way</li>
                      <li>Morning ferry to Majuli at 8 am</li>
                      <li>Visit two Satras (Vaishnavite monasteries)</li>
                      <li>Mising village visit and lunch</li>
                      <li>Check in to the hotel and spend the evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>Lunch</span>
                          <span>Guide</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">9</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 9</span>
                    <h3>Majuli → Sivasagar</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Majuli</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Ferry</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Nimati</span>
                        <span className="jd-leg-note italic [color:var(--ink-soft)] [font-size:0.75rem]">Morning ferry</span>
                      </li>
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Sivasagar</span>
                        <span className="jd-leg-note italic [color:var(--ink-soft)] [font-size:0.75rem]">Leaves 12:45 pm after lunch at Puroni Bheti</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 3 hours</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Morning ferry to Nimati</li>
                      <li>Bihu dance welcome at 10:30 am</li>
                      <li>Tea-tasting session at Puroni Bheti at 11 am</li>
                      <li>Traditional Assamese lunch at Puroni Bheti at 12 pm</li>
                      <li>Drive to Sivasagar at 12:45 pm</li>
                      <li>Visit Siva Dol, Talatal Ghar and Rang Ghar</li>
                      <li>Check in to the hotel and spend the evening at leisure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Stay</span>
                          <span>Transfers</span>
                          <span>Breakfast</span>
                          <span>All entries</span>
                          <span>Lunch</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Dinner</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="jd-day">
                  <div className="jd-marker items-center rounded-[50%] justify-center [background:var(--green-deep)] [color:var(--cream-light)] [font-weight:600]" aria-hidden="true">10</div>
                  <div className="jd-content">
                    <span className="jd-num uppercase [color:var(--gold-text)] [font-size:0.68rem] [font-weight:600] [letter-spacing:0.14em]">Day 10</span>
                    <h3>Sivasagar → Jorhat / Dibrugarh Airport</h3>
                    <ol className="jd-legs items-start flex-wrap list-none [gap:0.35rem_0px]" aria-label="Route for the day">
                      <li className="jd-leg items-start [gap:0px_0.45rem]">
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Sivasagar</span>
                        <span className="jd-hop items-center [color:var(--gold-text)] [font-weight:600] [line-height:1.5]">
                          <span aria-hidden="true">→</span>
                          <span className="whitespace-nowrap [color:var(--ink-soft)] [font-size:0.68rem] [font-weight:600]">Drive · Approx. 2 hours</span>
                        </span>
                        <span className="[color:var(--green-deep)] [font-size:0.85rem] [font-weight:600] [line-height:1.5]">Jorhat / Dibrugarh Airport</span>
                      </li>
                    </ol>
                    <p className="jd-drive [font-size:0.85rem]">Drive: Approx. 2 hours</p>
                    <ul className="detail-list flex-col list-none [gap:0.75rem]">
                      <li>Check out of the hotel</li>
                      <li>Drive to Jorhat / Dibrugarh airport</li>
                      <li>Departure</li>
                    </ul>
                    <div className="jd-incl [border-top:1px_dashed_var(--line)] [gap:1rem_1.6rem]">
                      <div className="detail-block">
                        <h4>Included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Transfers</span>
                          <span>Breakfast</span>
                        </div>
                      </div>
                      <div className="detail-block">
                        <h4>Not included</h4>
                        <div className="detail-chips flex-col [gap:0.5rem]">
                          <span>Lunch</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
          </div>
          <aside>
            <div className="detail-card top-[94px] [background:var(--paper)] [border:1px_solid_var(--line)] [border-radius:var(--radius-lg)] [box-shadow:var(--shadow-soft)]">
              <div className="detail-facts gap-[1.1rem]">
                <div>
                  <span className="k uppercase [color:var(--ink-soft)] [font-size:0.66rem] [font-weight:600] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [color:var(--green-deep)] [font-size:0.95rem] [font-weight:600]">10D / 9N</span>
                </div>
                <div>
                  <span className="k uppercase [color:var(--ink-soft)] [font-size:0.66rem] [font-weight:600] [letter-spacing:0.08em]">Season</span>
                  <span className="v [color:var(--green-deep)] [font-size:0.95rem] [font-weight:600]">Autumn / Winter 2026-27</span>
                </div>
                <div>
                  <span className="k uppercase [color:var(--ink-soft)] [font-size:0.66rem] [font-weight:600] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [color:var(--green-deep)] [font-size:0.95rem] [font-weight:600]">Guwahati</span>
                </div>
                <div>
                  <span className="k uppercase [color:var(--ink-soft)] [font-size:0.66rem] [font-weight:600] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [color:var(--green-deep)] [font-size:0.95rem] [font-weight:600]">Jorhat / Dibrugarh Airport</span>
                </div>
              </div>
              <div className="price">
                <span className="from [color:var(--ink-soft)] [font-size:0.72rem]">Pricing</span>
                <span className="amt [color:var(--green-deep)] [font-size:1.3rem] [font-weight:600]">On request</span>
              </div>
              <a className="btn btn-gold items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [width:100%] [@media(max-width:340px)]:text-center" href="/plan?selected=Assam%20Itinerary#form">Enquire about this journey</a>
              <button className="btn btn-ghost items-center rounded-[999px] justify-center [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [color:var(--green-deep)] [cursor:pointer] [font-family:inherit] [font-weight:600] [outline:none] [transition:0.22s] [width:100%] [@media(max-width:340px)]:text-center" type="button" aria-pressed={isAdded} onClick={() => setIsAdded((added) => !added)}>{isAdded ? "Added" : "Add to trip"}</button>
              <Link className="btn btn-gold items-center rounded-[999px] justify-center [width:100%]" to="/plan" search={{ selected: journeyTitle }} hash="form">Plan it</Link>
              <p className="assurance text-center [font-size:0.8rem]">A costed preview, no obligation. Any day can be adapted.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImportedFooterExplore() {
  return (
    <footer className="site-footer [background:var(--green-deep)] [color:rgba(230,221,201,0.85)]">
      <div className="wrap [max-width:var(--maxw)]">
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
          <span className="foot-legal items-baseline [gap:0.2rem_0.55rem]">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund-policy">Refunds &amp; cancellation</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
