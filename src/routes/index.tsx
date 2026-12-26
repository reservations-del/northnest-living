import type { CSSProperties, FormEvent } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useTravelEnquiry } from "../lib/use-travel-enquiry";
import { travelEnquirySchema } from "../lib/travel-enquiry";
import { useSiteMenu } from "../lib/use-site-menu";
import capturedCSS from "../styles/pages/index.css?raw";
import { HeroOption1 } from "../components/HeroOption1";
import { MapSlider } from "../components/MapSlider";

function toggleAccordionItem(event: ReactMouseEvent<HTMLButtonElement>) {
  const item = event.currentTarget.closest(".accordion-item");
  if (!item) return;
  const isOpen = item.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  item.querySelector(".accordion-desc")?.setAttribute("aria-hidden", String(!isOpen));
}

function toggleFaq(event: ReactMouseEvent<HTMLButtonElement>) {
  const item = event.currentTarget.closest(".faq-item");
  if (!item) return;
  const isOpen = item.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  item.querySelector(".faq-a")?.setAttribute("aria-hidden", String(!isOpen));
}

function setSelectedMapState(svg: SVGSVGElement, path: SVGPathElement) {
  const label = path.getAttribute("aria-label")?.split("—").at(0)?.trim().toLowerCase().replaceAll(" ", "-");
  if (!label) return;
  svg.dataset["activeState"] = label;
  svg.querySelectorAll("path[aria-label]").forEach((statePath) => {
    statePath.setAttribute("aria-pressed", String(statePath === path));
    statePath.classList.toggle("on", statePath === path);
  });
}

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Northnest | Slow, Comfortable, Community-Led Journeys in Northeast India" },
    { name: "description", content: "Explore slow, comfortable, community-led journeys through Northeast India, with trip planning and permits handled by Northnest." },
    { property: "og:title", content: "Northnest | Slow, Comfortable, Community-Led Journeys in Northeast India" },
    { property: "og:description", content: "Explore slow, comfortable, community-led journeys through Northeast India, with trip planning and permits handled by Northnest." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "className": "lora_22b62962-module__uMQZXq__variable manrope_59df1c12-module__oxVZlW__variable", "lang": "en" }, body: { "style": { "--img-footer-scenery": "url(\"/site-assets/e980c663bf389997.webp\")" } as import("react").CSSProperties } } },
  component: Index,
});

function Index() {
  const mobileMenu = useSiteMenu();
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
      <div className="page-home">
        <header className="sticky [backdrop-filter:blur(14px)] [background:rgba(230,221,201,0.82)] [border-bottom:1px_solid_var(--line)] [top:0px] [z-index:60]" ref={node => { menuRoot0.current = node; }}>
          <div className="wrap nav items-center justify-between [gap:1.5rem]">
            <a className="brand items-center gap-[0.55rem] [font-weight:600] [letter-spacing:-0.02em]" aria-label="Northnest home" href="/"><svg viewBox="312 313 523 392" width="42" height="34" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M 827.007812 680.90625 C 801.628906 693.800781 772.289062 690.261719 751.234375 670.78125 C 742.710938 662.867188 735.40625 653.855469 729.089844 644.21875 C 726.160156 639.472656 723.347656 634.488281 720.78125 629.707031 C 712.796875 615.316406 706.433594 599.753906 700.535156 584.511719 C 685.484375 545.203125 671.535156 503.714844 656.816406 464.214844 C 652.199219 451.90625 647.589844 437.5 642.199219 425.777344 C 634.210938 407.855469 623.566406 391.089844 610.015625 376.875 C 596.253906 362.664062 580.324219 350.160156 561.414062 343.6875 C 536.308594 334.75 507.113281 335.929688 483.152344 348.183594 C 473.953125 352.726562 465.453125 358.765625 457.488281 365.332031 C 449.347656 371.898438 441.820312 378.847656 435.121094 386.90625 C 428.589844 394.464844 421.933594 403.914062 415.910156 412.085938 C 403.476562 429.054688 392.382812 447.183594 382.621094 465.800781 C 374.351562 481.042969 367.332031 496.535156 362.160156 513.03125 C 357.957031 525.789062 354.804688 538.496094 353.46875 551.664062 C 352.253906 563.007812 352.757812 574.4375 353.8125 585.746094 C 356.132812 609.300781 363.335938 629.980469 381.417969 644.988281 C 389.710938 652.148438 399.828125 656.882812 410.644531 656.53125 C 420.128906 656.457031 429.273438 652.457031 437.136719 646.882812 C 444.75 641.542969 450.707031 634.347656 455.050781 625.929688 C 458.09375 620.03125 460.644531 613.21875 462.671875 606.75 C 469.769531 585 469.175781 562.902344 464.332031 540.171875 C 460.371094 520.847656 454.371094 501.765625 445.027344 484.273438 C 420.75 437.214844 382.207031 403.566406 336.003906 378.582031 C 346.390625 369.996094 357.390625 359.960938 372.191406 360.914062 C 378.703125 361.210938 384.429688 364.460938 389.882812 366.71875 C 397.359375 369.761719 405.382812 370.273438 413.472656 368.910156 L 414.476562 372.367188 C 408.984375 374.625 402.964844 375.855469 396.785156 375.925781 C 393.695312 375.96875 390.519531 375.625 387.484375 374.996094 C 382.117188 373.925781 377.265625 371.898438 372.203125 372.46875 C 365.195312 373.34375 359.863281 377.761719 354.921875 383.117188 C 354.921875 383.117188 352.925781 370.460938 352.925781 370.460938 C 361.066406 373.605469 369.113281 377.257812 376.917969 381.242188 C 402.183594 394.316406 425.570312 411.320312 444.902344 432.332031 C 466.878906 456.113281 484.503906 484.597656 494.277344 515.667969 C 502.796875 541.433594 508.152344 569.441406 504.085938 597.148438 C 504.085938 597.148438 503.097656 603.238281 503.097656 603.238281 C 502.582031 606.207031 501.75 609.335938 501.113281 612.289062 C 500.691406 613.730469 499.835938 616.777344 499.402344 618.226562 C 495 633.214844 488.636719 648.03125 478.691406 660.367188 C 464.480469 677.835938 443.703125 690.425781 421.046875 693.304688 C 395.15625 696.84375 370.035156 685.269531 352.824219 666.5625 C 345.628906 658.949219 339.328125 650.238281 334.75 640.953125 C 327.257812 625.683594 323.707031 609.417969 322.484375 593.804688 C 319.53125 555.660156 326.621094 527.796875 343.195312 493.828125 C 349.597656 480.414062 357.632812 467.863281 365.945312 455.71875 C 375.992188 440.75 386.960938 426.015625 398.363281 412.121094 C 412.058594 396.097656 425.984375 377.332031 442.210938 363.757812 C 459.03125 349.375 477.394531 336.28125 498.8125 329.710938 C 527.789062 320.585938 559.964844 322.277344 588.078125 334.144531 C 602.257812 340.15625 615.097656 348.695312 627.046875 358.257812 C 654.261719 380.238281 672 410.328125 683.53125 442.964844 C 691.757812 464.6875 699.320312 487.007812 706.351562 509.171875 C 715.007812 537.171875 723.933594 567.746094 732.726562 595.589844 C 735.949219 605.414062 739.59375 615.09375 743.6875 624.542969 C 746.363281 630.878906 748.824219 636.625 752.421875 642.324219 C 757.441406 650.785156 762.929688 659.113281 770.136719 665.519531 C 785.121094 679.136719 805.628906 682.09375 825.785156 677.519531 C 825.785156 677.519531 827.007812 680.90625 827.007812 680.90625 " fill="#3F5F3A" fillRule="nonzero" /><path d="M 522.585938 394.179688 C 533.242188 384.109375 550.042969 384.585938 560.109375 395.238281 C 570.179688 405.894531 569.707031 422.695312 559.050781 432.765625 C 548.394531 442.832031 531.59375 442.359375 521.527344 431.703125 C 511.457031 421.046875 511.933594 404.246094 522.585938 394.179688 " fill="#C79A3B" fillRule="nonzero" /></svg>northnest</a>
            <nav className="nav-links items-center gap-[1.6rem]" id="navLinks" aria-label="Primary">
              <a href="/">Home</a>
              <a href="/journeys">Journeys</a>
              <a href="/plan">Plan Your Trip</a>
              <a href="/destinations">Destinations</a>
              <div className="nav-dd relative">
                <button className="nav-dd-trigger items-center gap-[0.32rem] [background:0px_0px] [border-color:currentcolor] [border-image:none] [border-style:none] [border-width:medium] [cursor:pointer] [font-family:inherit] [font-size:0.92rem] [font-weight:600] [transition:color_0.2s]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-haspopup="true" aria-controls="site-import-popup-0">How it works<svg className="caret flex-none h-[14px] w-[14px] [transition:transform_0.25s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
                <div className="nav-menu" data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { opacity: "1", transform: "translateY(0px)", visibility: "visible" } : ({ opacity: "1", transform: "translateY(0px)", visibility: "visible", display: "none" })} role="menu" data-site-import-observed-popup="" id="site-import-popup-0" data-site-import-responsive="447">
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
          <HeroOption1 />
          <div className="promise [background:var(--green-800)] [color:var(--cream-light)]">
            <div className="wrap items-center flex-wrap justify-center text-center [gap:1rem]">
              <p className="promise-wide [font-weight:400]">Northeast India is stunning, and hard to plan from afar. <span className="serif-i [color:var(--gold-text)]">We handle the permits, the safety and the logistics,</span> so you arrive knowing exactly what you're walking into.</p>
              <p className="promise-phone [font-weight:400]">Northeast India is stunning but complex. <span className="serif-i [color:var(--gold-text)]">We handle the logistics</span> so you arrive knowing exactly what to expect.</p>
            </div>
          </div>
          <MapSlider />
          <ImportedSectionSignatureJourneys selectedTrips={selectedTrips} onToggleTrip={toggleTrip} />
          <ImportedSectionWaysToTravelWith />
          <ImportedSectionOurDestinations />
          <ImportedSectionWhyTravelWithNorthnest />
          <ImportedSectionYesItSSafe />
          <ImportedSectionYourJourneyIntoThe />
        </main>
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
        <div className="absolute left-[-10000px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="home-guide-website">Leave this empty</label><input id="home-guide-website" type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
        <button className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" style={{ justifyContent: "center" }} type="submit" disabled={request.isPending}>{request.isPending ? "Saving…" : "Send me the guide"}</button>
        <span className="note [color:var(--ink-soft)]">Your request is saved privately.</span>
      </form>
      {error && <p className="pw-error" role="alert">{error}</p>}
      {message && <p className="pw-submission-success" role="status">{message}</p>}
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
        <a href="/how-it-works">How It Works</a>
        <a href="/about">About</a>
      </nav>
      <div className="nav-drawer-cta [@media(max-width:949px)]:flex-col [@media(max-width:949px)]:gap-[0.6rem] [@media(max-width:949px)]:[border-top:1px_solid_var(--line)]">
        <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:949px)]:[width:100%]" href="/plan">Plan my trip</a>
      </div>
    </aside>
  );
}

function ImportedSectionTheNortheastOfIndia() {
  return (
    <section className="hero items-center [color:var(--cream-light)] [overflow:hidden]" style={{ padding: "0px" }}>
      <img className="object-cover [z-index:0]" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="Tea gardens on rolling green hills in Northeast India" fetchPriority="high" decoding="async" sizes="100vw" srcSet="/site-assets/4c52a268974c454b.avif 640w, /site-assets/c91f36bbe2d6fe96.avif 750w, /site-assets/ef4bfa2c91168113.avif 828w, /site-assets/a857cdcc3588c41d.avif 1080w, /site-assets/e2158e360d2d6081.avif 1200w, /site-assets/f67314942adadd9c.avif 1920w, /site-assets/f67314942adadd9c.avif 2048w, /site-assets/f67314942adadd9c.avif 3840w" src="/site-assets/f67314942adadd9c.avif" />
      <div className="wrap hero-inner flex-col relative [width:100%] [z-index:2]">
        <div className="hero-grid items-start justify-items-center text-center [width:100%] [@media(max-width:960px)]:content-start [@media(max-width:960px)]:flex-none">
          <h1 className="hero-reveal [max-width:100%] [text-shadow:rgba(0,0,0,0.45)_0px_2px_18px] [width:max-content]" aria-label="The Northeast of India, travelled with attention.">
            <span className="ln" aria-hidden="true">
              <span className="pt"><span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "0ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>T</span><span className="ch" style={{ animationDelay: "22ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>h</span><span className="ch" style={{ animationDelay: "44ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>e</span></span>{" "}<span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "66ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>N</span><span className="ch" style={{ animationDelay: "88ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>o</span><span className="ch" style={{ animationDelay: "110ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>r</span><span className="ch" style={{ animationDelay: "132ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span><span className="ch" style={{ animationDelay: "154ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>h</span><span className="ch" style={{ animationDelay: "176ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>e</span><span className="ch" style={{ animationDelay: "198ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>a</span><span className="ch" style={{ animationDelay: "220ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>s</span><span className="ch" style={{ animationDelay: "242ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span></span>{" "}<span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "264ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>o</span><span className="ch" style={{ animationDelay: "286ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>f</span></span>{" "}<span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "308ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>I</span><span className="ch" style={{ animationDelay: "330ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>n</span><span className="ch" style={{ animationDelay: "352ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>d</span><span className="ch" style={{ animationDelay: "374ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>i</span><span className="ch" style={{ animationDelay: "396ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>a</span><span className="ch" style={{ animationDelay: "418ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>,</span></span></span>
            </span>
            <span className="ln" aria-hidden="true">
              <span className="pt"><span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "440ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span><span className="ch" style={{ animationDelay: "462ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>r</span><span className="ch" style={{ animationDelay: "484ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>a</span><span className="ch" style={{ animationDelay: "506ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>v</span><span className="ch" style={{ animationDelay: "528ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>e</span><span className="ch" style={{ animationDelay: "550ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>l</span><span className="ch" style={{ animationDelay: "572ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>l</span><span className="ch" style={{ animationDelay: "594ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>e</span><span className="ch" style={{ animationDelay: "616ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>d</span></span>{" "}<span className="w whitespace-nowrap"><span className="ch" style={{ animationDelay: "638ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>w</span><span className="ch" style={{ animationDelay: "660ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>i</span><span className="ch" style={{ animationDelay: "682ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span><span className="ch" style={{ animationDelay: "704ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>h</span></span>{" "}</span>
              <span className="pt serif-i [color:var(--gold-text)]">
                <span className="w whitespace-nowrap">
                  <span className="ch" style={{ animationDelay: "726ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>a</span>
                  <span className="ch" style={{ animationDelay: "748ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span>
                  <span className="ch" style={{ animationDelay: "770ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span>
                  <span className="ch" style={{ animationDelay: "792ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>e</span>
                  <span className="ch" style={{ animationDelay: "814ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>n</span>
                  <span className="ch" style={{ animationDelay: "836ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>t</span>
                  <span className="ch" style={{ animationDelay: "858ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>i</span>
                  <span className="ch" style={{ animationDelay: "880ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>o</span>
                  <span className="ch" style={{ animationDelay: "902ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>n</span>
                  <span className="ch" style={{ animationDelay: "924ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>.</span>
                </span>
              </span>
            </span>
          </h1>
          <div className="hero-copy self-start [@media(max-width:960px)]:max-w-none">
            <p className="hero-lead hero-lead-wide [text-shadow:rgba(0,0,0,0.55)_0px_1px_10px] [@media(prefers-reduced-motion:no-preference)]:[animation:0.6s_cubic-bezier(0.22,1,0.36,1)_1.25s_1_normal_both_running_hero-rise]" style={{ transform: "translateY(0px)", opacity: "1" }} data-site-import-responsive="86">Slow, comfortable, community-led journeys into one of Asia's least-travelled corners, permits handled, small groups, and the people of the place at the centre.</p>
            <p className="hero-lead hero-lead-phone [text-shadow:rgba(0,0,0,0.55)_0px_1px_10px] [@media(prefers-reduced-motion:no-preference)]:[animation:0.6s_cubic-bezier(0.22,1,0.36,1)_1.25s_1_normal_both_running_hero-rise]">Slow, comfortable travel to Asia’s least-visited regions. Small groups, local hearts, and seamless permit handling.</p>
          </div>
          <div className="hero-ctas self-start flex-wrap gap-[0.85rem] justify-self-stretch [@media(max-width:640px)]:items-center [@media(max-width:640px)]:flex-col [@media(prefers-reduced-motion:no-preference)]:[animation:0.6s_cubic-bezier(0.22,1,0.36,1)_1.37s_1_normal_both_running_hero-rise]" style={{ transform: "translateY(0px)", opacity: "1" }}>
            <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:640px)]:text-center [@media(max-width:640px)]:[max-width:min(340px,calc(100%_-_2_*_var(--gutter)))] [@media(max-width:640px)]:[width:100%]" href="/plan">Plan my trip</a>
          </div>
          <div className="hero-trust items-center flex-wrap [color:var(--cream-light)] [text-shadow:rgba(0,0,0,0.55)_0px_1px_8px] [@media(max-width:400px)]:flex-wrap [@media(max-width:640px)]:[mask:linear-gradient(90deg,rgba(0,0,0,0),rgb(0,0,0)_12%,rgb(0,0,0)_88%,rgba(0,0,0,0))] [@media(max-width:640px)_and_(prefers-reduced-motion:reduce)]:[scrollbar-width:none] [@media(prefers-reduced-motion:no-preference)]:[animation:0.6s_cubic-bezier(0.22,1,0.36,1)_1.49s_1_normal_both_running_hero-rise]" style={{ transform: "translateY(0px)", opacity: "1" }}>
            <div className="hero-trust-track [@media(max-width:640px)]:[width:max-content]">
              <span className="hero-trust-item items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Replies on WhatsApp within the hour, 9am to 9pm</span>
              <span className="hero-trust-item items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Sustainable</span>
              <span className="hero-trust-item items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Responsible travel</span>
              <span className="hero-trust-item items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Local experiences</span>
              <span className="hero-trust-item dup items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap" aria-hidden="true"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Replies on WhatsApp within the hour, 9am to 9pm</span>
              <span className="hero-trust-item dup items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap" aria-hidden="true"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Sustainable</span>
              <span className="hero-trust-item dup items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap" aria-hidden="true"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Responsible travel</span>
              <span className="hero-trust-item dup items-center [gap:0.5rem] [@media(max-width:640px)]:whitespace-nowrap" aria-hidden="true"><span className="dot rounded-[50%] h-[6px] w-[6px] [background:var(--gold)]" aria-hidden="true" />Local experiences</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSevenStatesKnownDeeply() {
  const [activeMapState, setActiveMapState] = useState("assam");
  const handleMapSelection = (event: ReactMouseEvent<SVGSVGElement>) => {
    const path = (event.target as Element).closest<SVGPathElement>("path[aria-label]");
    const label = path?.getAttribute("aria-label")?.split("—").at(0)?.trim().toLowerCase().replaceAll(" ", "-");
    if (!path || !label) return;
    setActiveMapState(label);
    setSelectedMapState(event.currentTarget, path);
  };
  const handleMapKeyDown = (event: ReactKeyboardEvent<SVGSVGElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const path = (event.target as Element).closest<SVGPathElement>("path[aria-label]");
    if (!path) return;
    event.preventDefault();
    const svg = (event.currentTarget as SVGSVGElement);
    const label = path.getAttribute("aria-label")?.split("—").at(0)?.trim().toLowerCase().replaceAll(" ", "-");
    if (label) setActiveMapState(label);
    setSelectedMapState(svg, path);
  };
  return (
    <section id="destinations">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Seven states, known deeply, not a checklist.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Where we travel</span>
          <p>Each region has its own rhythm, season and access. We know them first-hand, through our own recces and trips, so your days are considered, never rushed.</p>
        </div>
        <div className="dest-map-grid items-center">
          <div className="dest-map relative [@media(max-width:860px)]:max-w-[520px] [@media(max-width:860px)]:[width:100%]">
            <svg viewBox="68 34 863 931" role="group" aria-label="Map of Northeast India. Select a state to see where we travel." data-active-state={activeMapState} onClick={handleMapSelection} onKeyDown={handleMapKeyDown}>
              <path className="st [cursor:pointer] [fill:rgb(236,243,158)] [outline:none] [transition:fill_0.25s]" d="m684.2 388.03v-3.21l-2-2.8v-2.4l2.8-3.6-3.2-1.6-1.6-5.21-1.6-2.8 3.2-2.8h1.6l0.4-4.4-1.6-1.6-1.2-3.21 0.8-1.2-2-2.4 0.4-2-0.4-4.4 2 1.2 2.8-1.2 0.8 1.6 3.2-2.4v-0.8l3.6-3.21 6.41-4 4.4-0.4 1.2-1.6 4.41-0.8 0.8-2.4 0.4-4.4-1.2-2.01 3.2-4.8 5.2-2.8 4.4 2.4 1.6 2.4 5.21-0.8 5.2-2.4 4.4-0.4 0.8-0.8 5.61-1.6h2.8l5.6-1.6 1.2 3.2 2.81 0.4 1.2-3.6 6-3.2 0.8-2.41 2.4-1.6 2.41-2.8-1.61-3.6-2.8-4-4.4-1.2-2.4 0.8-1.2 3.2-2-4-2.01 2h-1.6l1.2-4.01 1.61-1.2 0.4-3.6 0.4-6.4h-2.41l-4.4-3.61 0.4-2.8-2.8-0.4-1.2-3.2 1.6-2-2.4-1.6v-2l1.6-1.6-2.4-1.21-0.4-2.4-1.2-1.2 3.2-1.6-0.8-2 2.4-2 2.4-4.4 3.2-2.81 2.41-1.2 5.2-5.2 3.6-5.2-0.4-2.01 2.8-3.2-16.41-1.2-24.01 2.4-2.01 2h-2l-0.8 2.41-2.4 1.2-2.8 4-14.41 4.8-7.61-3.6-8.8 2.8-20.01 7.21-1.61 1.6-5.6 0.8-6.4 2-4.81 1.6-2.8 0.4-1.2 3.6-3.2 1.6h-2.8l-5.61 4.41-2.4-0.8h-2.4l-5.6 3.2-0.8 1.6-5.21 0.8-2 2-5.2 1.6-2.8 2-5.21 0.81-3.6-3.61-2 1.6h-1.6l-2.4 1.2-6.01-1.6h-2.8l-3.6-2.8 1.2-2.8-3.2 0.4-2.4 3.6 1.2 0.4 0.4 3.2 3.2 2.01 0.4 4.4-7.21 3.2-4 2.4v1.2l-8 8.01-2.81 4.8-6.4 3.6-4.8 4.81-2 2.8-4.01 4-4 5.21-2.8 3.2-1.6 0.4-2 2.4-0.4 2 2.4 1.6v2.8l1.2 2.41-2.8 1.2-4.81 3.2-5.2 2.8-4.8 6-5.61 0.8-4.4 1.61-6.4 0.4-4.01 1.2h-2.4l-2.4-2-10.81-1.21-8.8 1.21-4.81 0.8-4.4 1.2-8 1.2-2.01 1.6-2.4-1.2-5.6 1.2-2.4-2-8.81-4.01v-2.4l-4.8-2.8-4-0.8-7.21-2.4-6.4 0.8-6.01-1.6-1.2 3.6v2.8l-6.8 3.2-3.2 0.4-5.61-1.2-6.4 0.8-2 2.01h-1.6l-1.21 2.4-5.2-1.2-5.6 1.2v2l-2.8 0.8-2.41-1.2-6.8 2.8h-8.01l-1.2-0.4 0.8-4.8-0.4-5.21-1.2-1.2v-2.8l-2.4-1.6-0.4-2.4-1.2-1.6h-2.4l-1.6-3.2-0.8-4.41 1.6-3.2-1.2-1.6v-2.4l3.2-2 1.6-4.41-0.4-2.4-2.8-2 3.2-2 3.6 0.8 2-0.8-0.4-2-4.4-2-2-2.41 0.4-2-1.6-1.6v-2.8l0.8-2.4-1.2-1.6-0.4-2.8-1.6-0.8-0.8-2.01v-2.8l-8.81 2.4-1.6-1.2-2.8 0.4-5.2-2-2.41 2-2-0.4-4 0.8-2-1.2h-4.4l-0.4-2-2.41-1.6-4 2.4-0.8-2-2.8-1.6-1.2-3.6-1.6 0.4-3.61-5.61 1.61-2-2.01-4 0.8-2.4 2.81-2.4v-1.6l3.6-2.81 0.8-4.8 1.2-1.6-1.2-1.6-0.4-3.6-3.2-2.41-3.61 0.81-2-4.01 2.4-1.6 2.81-0.4 1.6 1.2 6.8-0.4 2.4 4.4 2.01 0.81 4 1.2 2.4 0.4 3.6-0.8h2.8l0.4 3.6 1.6 0.4 1.61 4.8 2 2 3.2-0.8 1.2 1.6 2.8-2 1.2-2.4 3.2-2.4 5.61 1.6 2-0.4 3.2-2.4 4-4 4.01-3.21 4.8-2.4 6-0.8 1.21 1.2 2 5.61 2.4 3.6 8-2 0.4-2.4 3.21-1.21 3.6 2.81 1.2-0.4 4-4.01 2.4-0.4 3.21 2.81 2-0.41 2.4-4.4 2.4-2.8 6.8-2.8 3.61-4 4.4-6.81-5.2-7.6-3.21-1.6 1.6-6.81 2.81-2.4 3.6-2 4.8-4 2-2.01 2 0.4 0.41 2.81 8-3.61 2-4 5.61-3.2 2.4 1.2 1.6 2.8 3.6-4-1.2-4.8 5.6-1.21 2.4 0.41 3.21-2.41 3.2 1.2h4.4l3.2-3.2-0.4-2.4 1.2-4.8-4.4-3.2-0.8-1.61 2.8-1.6 2.4-3.2 4.81-3.6 1.6-4.8 1.6-2.81-0.4-4 3.2-1.2 0.4-3.2 8.81-2.4 3.6-2.81 3.2 2.81 0.4-2.81 1.6-0.8 2.81 1.21 0.4 1.6 9.2 0.4 3.6-0.4 5.21-2.41 4.8-1.2 4.8 2.41 7.61-4.81 2.4 0.4 4 3.6h3.61l2.4-3.6 0.8-2.4 0.4-3.2 3.6-3.2-1.6-2.81 1.6-2.8-0.8-2.8 4-1.2 1.6-2.8 3.61-4 6.4-4.01 2-2 0.4-2.4 1.6-2.4v-2l1.2-3.6 3.21-5.61 4.8-4.4 3.2-4h6.81l1.6-0.8 1.2-4.41 4.4-2.8 2-1.6 6.81 1.2 4.4-0.4 2.4-1.2 1.6-2.8 0.4-2.8 4-3.61 0.8-1.2 1.21-4.4h1.2l4 2.4 3.6 2.8 6.01 6.81 2.8 3.2 0.8 2-0.4 3.6 0.4 2 5.2-2 2.8-0.4 5.21 2.8 5.6 0.41 4.4 3.2-0.4-4.81 3.6 2.41 6.41 1.2 2.8 3.2 6 1.2 8.01-0.4v5.2l1.6 1.6 4-0.8 4.81 2 7.2 1.61 1.2-0.81 3.6 0.41 3.61-6.41 0.4-4.4 1.2-2.4 4.8 2v-6.81l-1.2-3.2 1.2-1.2h4.4v-3.2l1.21-2.4 3.6 1.6 4.8-2.8 3.2-3.61 2.4-0.4 2.01-1.6v-1.6l3.6-3.6 1.6 2.4 4-2.4 1.2 0.4 4.81-4.8 8 1.2 4-3.61 2.41-1.2 4.4-4.8 2.8-0.8 1.6 1.2 2 3.6 4 3.61 4.01 6.8-0.4 4.4 2.4 2 0.8 2.41 2.4 4 2 1.2 4.41-0.4 2.4-2.8 3.6-1.2 2-2.41 1.2 0.4 2 3.21-0.8 3.2-1.6 2-1.6 4.4-1.2 1.2-4.4 0.4-5.21 1.21-1.2 1.2-3.2 1.6-2 4-3.2 2-5.21 1.2 2.8 3.2 1.61 4.41 2.4 4-0.4 2.4-2.8 1.6-1.21 2 2.01 2 0.4 2.01 6.8-2.81 2-1.6 0.8-2 4.41-5.2 2.8-1.6 2.8-2.4 9.61-0.8 2.8-0.81 2-2 5.2-2.4-5.2 10.81 1.2 3.6h3.6l0.4 2 1.6 3.6-0.4 4.41 5.21 8 2.8 2.8 0.8 4.01-3.2 5.6-3.21 1.2h-2.8l-4.8 2.8-2 0.4 2.8 5.21-2.4 2.8-3.2 2-2.41 2.8-1.6-1.2-0.8 4h-5.2l-3.2 4.01 4 2.4 1.2 1.6-0.4 2-3.6 2.4-7.61 5.61v0.8l4.41 0.8 1.6 2 5.6-0.8 0.8 3.6 2.4 2.4 2.4-0.8 0.81-4.8 3.2-3.6 2.4-0.8 3.2 0.8 4.4-2.81 0.8-1.2 4.41-1.6h7.2l2 1.6 3.61 2.4 2 0.41 2.8 1.6 1.6 5.2 5.6 0.8h2.81l1.2-1.2 4-0.8 2.4 2.8 0.8 2 2.8 0.8 2.4 2 2.41 0.8 2.8-1.2 3.2-4 4.4-1.2 3.61 1.6 3.6 3.6 1.2 3.21 2.8 0.8 3.2-0.8 2 3.2h4.41l2.8 1.2 0.8 1.6 2 0.4 4.8 2.8 2.81 3.2-1.21 1.2-2-1.2-4.4 4.81-0.8 1.6 1.6 3.6-3.2 3.2v3.2l2.4 0.4 3.6-0.4 1.2 3.61 2.4 0.8 1.61 2.4-2.41 0.4-1.6 3.2v5.2l1.2 1.61-0.8 1.6 0.8 2.8-2.4 1.2-2.4-1.2-2.4 0.8 0.4-2.8-2-2.4-5.61 2.4-2 2.8-4 2.8-4.4 5.2-2.4 1.21-1.6 2-2.41 0.4 0.4 2.4-1.2 3.2-3.2-1.2-3.2 0.8-2.4 1.6-1.2 3.6-2 2.41-0.81 2.4-2-0.4-3.2 2.4-1.2 2.8-2.4 1.6v3.2l1.6 0.8 0.4 3.61 2.4 3.6-2.8 5.2v3.2l2.4 1.2 0.8 3.21 2.8 1.2 0.8 2.4-0.8 1.2 2.01 2.8 1.2 1.2 0.8 3.2 4 2.41 0.4 2.4 4 4.4 1.6 0.8v3.2l2.4 1.6 1.21 2.81 2.4 0.8 2 2.8 0.4 2.4-1.6 1.2-1.2 2.8h-1.6l-2.41-2-3.2 1.2h-2l-3.6-4-3.2-1.2-1.6-1.6-3.21-0.8-4-0.4-6-2.8v-2.41l2.8-2.4-0.8-3.6-2-0.4-1.2-1.2-0.4-3.2-1.61-0.4-2-2.41-1.6-3.2-3.2-1.2h-3.6l-3.2-2-2.01 2-2.4-1.2-2.8 0.8-2.8-0.8-2.4 2 0.4 1.6-4.41 2.41-3.6 3.2-3.2-1.2-3.2-0.4-4 0.4-4.81 1.6-2.8-0.4-2 1.2-4-1.6-2 1.2-1.61 1.6-4.8-0.8-1.6 2-2.4 0.4-1.6 1.6h-2l-5.21 2.4-2 0.4-1.2 1.6-5.6 2.81-2 4.8-4.41 5.6-2.4 5.21-8.4 6-2.41-0.4-2 0.8-2.4-0.8-4 4-2 3.2v2.41l-1.2 1.6 0.4 2.8-2.81 2.8h-2.8l-3.2-2.8-2.4 3.2-1.6 0.4-0.8 3.6-2 3.61-4.01-0.4-1.6-1.61h-1.6l-3.6 2.81-1.2 4-2 3.2-2 0.8-4.81 6.41h-1.6l-4.4 2.4h-2.4l-4.81 2.8-3.2-0.8-1.2-3.2z" tabIndex={0} role="button" aria-pressed="false" aria-label="Arunachal — view journeys" />
              <path className="st on [cursor:pointer] [fill:var(--gold)] [outline:none] [transition:fill_0.25s]" d="m341.57 362.81l1.2 0.4h8.01l6.8-2.8 2.41 1.2 2.8-0.8v-2l5.6-1.2 5.2 1.2 1.21-2.4h1.6l2-2.01 6.4-0.8 5.61 1.2 3.2-0.4 6.8-3.2v-2.8l1.2-3.6 6.01 1.6 6.4-0.8 7.21 2.4 4 0.8 4.8 2.8v2.4l8.81 4.01 2.4 2 5.6-1.2 2.4 1.2 2.01-1.6 8-1.2 4.4-1.2 4.81-0.8 8.8-1.21 10.81 1.21 2.4 2h2.4l4.01-1.2 6.4-0.4 4.4-1.61 5.61-0.8 4.8-6 5.2-2.8 4.81-3.2 2.8-1.2-1.2-2.41v-2.8l-2.4-1.6 0.4-2 2-2.4 1.6-0.4 2.8-3.2 4-5.21 4.01-4 2-2.8 4.8-4.81 6.4-3.6 2.81-4.8 8-8.01v-1.2l4-2.4 7.21-3.2-0.4-4.4-3.2-2.01-0.4-3.2-1.2-0.4 2.4-3.6 3.2-0.4-1.2 2.8 3.6 2.8h2.8l6.01 1.6 2.4-1.2h1.6l2-1.6 3.6 3.61 5.21-0.81 2.8-2 5.2-1.6 2-2 5.21-0.8 0.8-1.6 5.6-3.2h2.4l2.4 0.8 5.61-4.41h2.8l3.2-1.6 1.2-3.6 2.8-0.4 4.81-1.6 6.4-2 5.6-0.8 1.61-1.6 20.01-7.21 8.8-2.8 7.61 3.6 14.41-4.8 2.8-4 2.4-1.2 0.8-2.41h2l2.01-2 24.01-2.4 16.41 1.2-2.8 3.2 0.4 2.01-3.6 5.2-5.2 5.2-2.41 1.2-3.2 2.81-2.4 4.4-2.4 2 0.8 2-3.2 1.6 1.2 1.2 0.4 2.4 2.4 1.21-1.6 1.6v2l2.4 1.6-1.6 2 1.2 3.2 2.8 0.4-0.4 2.8 4.4 3.61h2.41l-0.4 6.4-0.4 3.6-1.61 1.2-1.2 4.01h1.6l2.01-2 2 4 1.2-3.2 2.4-0.8 4.4 1.2 2.8 4 1.61 3.6-2.41 2.8-2.4 1.6-0.8 2.41-6 3.2-1.2 3.6-2.81-0.4-1.2-3.2-5.6 1.6h-2.8l-5.61 1.6-0.8 0.8-4.4 0.4-5.2 2.4-5.21 0.8-1.6-2.4-4.4-2.4-5.2 2.8-3.2 4.8 1.2 2.01-0.4 4.4-0.8 2.4-4.41 0.8-1.2 1.6-4.4 0.4-6.41 4-3.6 3.21v0.8l-3.2 2.4-0.8-1.6-2.8 1.2-2-1.2-4.41 4.4-4.4 2.8-0.4 2-2.8 2.01-5.21 1.6-2 1.6-4 0.8-2.8-3.2-2.8 0.8-2-0.4-3.21 1.2-1.6 2-2 4.4-3.6 3.2-0.8 3.61-1.2 2.4-3.2 1.2-1.61 2.8-1.2-1.2-1.6 2-4.8 4-3.6 1.2-3.61 0.4-1.2-2.4-2 1.6v2.81l-5.2-0.81-2.8 1.21-0.4 1.6-2 1.6-3.21 0.4-1.6 4-4.8 2.8-0.4 1.6 0.8 2.41-2 6.4-2 2-2.8 0.8v1.6l-3.21 2-0.8 2-2.4-2.4-0.8-3.2-0.4-6.8-2 2.4-2.8 4-2.8 2.4-1.21 2.8-1.6 0.8-1.2 3.61 0.4 5.2-1.6 3.6v2.4h-2.8l-3.6 1.61-0.4 2.4-3.6 6-2.01 0.4-1.2 2.8-0.8 3.61-2.4 2-1.2 3.6 0.4 1.2-2 8.01 0.4 1.2-2.8 3.6-1.2 4.4 0.4 4 1.2 1.61 1.6 4-2.4 2.8-4.81 2-2.8 2.8-0.8 2.4-3.6-2-2.8 2-0.8 2.41-2.4 1.2-2.01-3.61 2.01-8-1.21-5.6-2 0.4-2 2-6.8 3.6 0.4 2.4 1.6 4.4-2.4 1.2-0.8 1.61-3.21 0.8-2 2.4-0.8 2.8-4 2.8-4.4 3.6v3.21l-2.8 2-4.01 4.8h-2l-5.2 2.8-1.2 3.2h-1.6l-2.01 3.21-3.2 0.8-1.2 1.6 2.8 2.8 1.6 3.2 2.01 1.6v2l2.8 2.01h2l2.4 1.6 0.8 3.6 1.6 3.6-2.8 4.4 0.4 2.41 2 2-1.6 1.6-1.6 0.4-4.8 3.6-1.6 2.4v1.2l-3.61 6.01-0.8 2.4 0.4 2.4-1.6 5.6-1.6 0.8-2.8 5.21-3.2-0.4-2 4-0.4 1.6 2 4.4-0.4 2.01-1.6 0.8 0.8 3.2-2.01 2.4v1.6l-4.4 4.8v4.81l-4 1.6-2.8-1.6-2 0.4-2.81 11.2 1.21 5.21-1.61 2.4 0.4 4.4-1.6 1.6 2.4 1.6-4.8 4.81v2.8l-1.6 2.8 1.2 2.4-1.2 2-0.4 3.61 0.8 2.4-4.4 0.8-2.4-0.8-2 1.6h-2.81l-2.4-2-0.8 2.4-2.4-1.2-2.4 0.4-1.6 2-4.81-4.4-4-12.01-4 8.01-1.6 6-2.8 5.6-3.61 1.6-1.2 2.01-2.4-0.81-0.4 2.81v2.8l-1.2 4-2.4 1.2-4-0.4-0.4 2.8-2.01 6.01h-1.6l-0.8 0.4 0.4 0.8-0.8-0.4v0.8h-1.6-0.4l-0.4 0.4v0.4l-0.8 1.6-0.8 0.8-0.4-0.4-2.4-2-0.4 0.4-0.4-1.6v-1.2l-1.6-2.4 0.4-7.21-5.21 0.4-6.8-0.4-2 0.4h-9.21l5.6-13.21 1.21-3.2-2.01-4v-2l-2.8-2.81v-5.2l0.4-7.2 0.8-4.41 0.8-3.6 0.4-2.8 1.2-4.4 4.01-5.61-1.6-0.8 1.2-2.4-0.4-2.4-1.2-2.8-0.4-2.8-2.41-0.81-1.2-1.6-0.4-2.8 1.2-1.6-0.8-3.2 7.61 0.4 3.6 3.6 2-0.4 3.2 3.2 2.41-0.8h3.2l5.2-1.6 0.8-4.4-0.8-2.8-3.6-1.2 1.2-2.41-1.2-1.2-2.8 0.8-1.2-3.2 1.2-4-0.8-0.4 2.8-1.2 1.6-2 1.6-3.61 0.4-2.4h4.4v-4l3.21 1.2 2.8-0.4 4.4 2 2.4-4 1.6-0.4 0.8-2.4 1.2-1.2 8.01-2.8 3.2 0.4 2.8-2.41-3.6-1.2-0.8-2 0.8-2.4 2.4-2-0.8-2.8v-2.8l-2.8-0.4-2.4-4.81h-2l-2-1.6-2.81-3.6-1.6 0.8-1.2-2.4-4.8 1.6v-3.6l-0.8-2.81-2.8 0.8-0.4-2 1.2-2 4.4-2.4 2.8-2.4 1.6-6-2.4-0.41-0.8 2.41-2.4 0.4-2.4 1.6-2.8-2.8-0.4-4.41-6.81-2-1.6-4.4-2-2-3.2-0.8-0.8-2.8 1.6-1.21-2.8-2.4-4.81-0.8-3.6 2.4-3.6 0.4-4 1.61-3.61 0.4-1.2-0.81-1.6 2.01-4.4 3.6-1.6-5.2 0.8-4.01-1.6-4.8 0.4-3.6 3.2-4.81v-2.4l4.8-3.6-0.4-1.2-4.4 0.4-2.4-0.8-0.4-3.6 0.8-2.41 3.2-2.8h0.8l6-5.2 5.21-5.6-3.2 1.2-3.61 0.4-3.2-1.2-2.4 0.8-1.2-1.6-3.2 1.6-1.6 2.4-4.41-0.4-4.4 2-2-0.8-4.8-0.4-1.61 2-4.8 1.6-0.8 1.6-2-3.2-2.8-0.4-1.6-3.2 0.8-5.21-6.01-2.4-3.2 3.6-1.6-0.4-2 2.41-3.2 1.6-0.8 3.6-0.4 9.21-5.21 6-2.4-1.2-4-3.2 2-0.4 0.8-2.41-1.6-2.8 0.8-4.4-1.2-0.4-2.4 0.8-3.21-0.8-0.4 2.8-1.6 3.6-1.6 1.61-2 0.4 0.4 2-2 2.4-0.4 2.8-1.6 0.8-1.6 4-3.2 2-3.21-1.6-6.8 2-2 0.81-2.8 4.4-3.21 6h-2.4l-3.2 2.8-4-2v-2.8l-0.8-1.6 2.4-7.61-5.61-1.2-3.6 2.01-6 0.8v-2.41l-1.6-0.4-3.2 3.21-2.01-0.4 1.2-4.01 1.61-0.8-1.61-2.4-3.2-0.4h-2l-0.8-5.6-4.8-1.2 0.4 3.6-4-4.4-1.21 1.2-5.6-0.8-2.4 0.8-2 4-4.4-0.8v-3.2l-2.81-1.2h-3.2l-1.2 1.6-5.2 2.4 0.4-2.4-5.61-2.4-0.8 2.4-2 1.2-3.2 3.2-0.8-0.8 1.6-2.8 0.4-3.2-3.2-4.81-3.2-2.4-2.01 2-3.2 1.2-3.6-2.8-3.6 0.4-3.6 2.4-0.8 2-4.01 1.2-8 1.21-2-0.4h-8.81l-1.6 2h-0.4l-0.4 1.6-1.2 0.4-0.4 0.8h-0.8l-0.8 0.4-0.4 0.4-0.8 1.6-2.81 0.4-1.2 0.8-0.4 2h0.8l0.4 0.8-1.2 2-1.6 0.4 0.4 0.4-3.6 2.01h-2l-0.4 0.8v0.4l0.4 0.8 0.4 3.2v1.2l-4 4-2.01-0.4-0.4 2 2.01 2.41 0.4 0.4 1.6 1.6 1.2 1.6 0.4 2.4 3.6 2.4 2 2 0.8-0.4 1.6 2-1.6 2.4-1.2 0.41-1.6-0.81-0.8 2.01-6 1.6-3.61 0.4-0.8 1.2-0.8 0.8 1.6-8.01v-2.4l-1.2-3.6-2-3.2v-2.8l-2-0.4-0.8-2.81 1.6-2.8-1.6-6.4-1.6-0.8 1.6-2.81v-1.6l2.4-4.4 3.2-3.6 0.4-3.2-6 0.4 1.2-2.81 3.6-0.8-2.4-2-0.4-2.4-2.4-0.4-1.2-3.6-3.2-6.01 0.4-1.6-3.21-1.2 1.21-1.6-2.41-4-2.8 0.4-0.4-1.6 1.2-0.8h0.4l-2-0.4-1.2 0.4-0.4-0.4-0.8-1.6 1.6 0.4 0.8-0.4-0.4-2h1.2v-1.21l-0.8 0.4-2-0.4v-0.4l0.8 0.4 0.8-1.2 0.4-0.8 1.2-0.8-1.2-0.8v-1.2l-0.8-0.4-0.8-0.4 0.8-0.4 0.8 0.8h1.6l0.4-0.8-1.6-2.8-0.4-1.6 0.8-0.8-0.4 1.6 2.8 0.4 1.2 0.4 0.4-0.4-0.8-3.6 0.8 0.4 2.41-1.6v-2.81l4.8-1.6 3.2-2-1.2-3.2 1.2-2.8 1.6-2v-2.01l-2-2.8 0.4-4 0.8-1.2 0.4-4.8 1.2-1.6v-3.61l-1.6-0.4-0.8-2 2-1.6-0.8-1.6 0.4-3.2-1.6-2.4 0.8-4.01 2.8 1.6h7.61l4.8-1.2 6.01 0.4 7.6-2.4 6.81-2.8-0.81-4 1.61-3.61 3.2-2.8h4l3.2 1.2 2.4-0.4 3.61-3.2 1.2-2.4 6-0.8 1.2 0.4 3.6 3.2 12.01 9.21 7.21 0.8 2 2 3.6-0.4 2 1.2h3.6l0.81-0.8h6.8l7.6-0.4h2.81l10.8-1.2 6.41 1.2 4-4.8 4.4 1.2 5.61-0.4 8.8 0.8 3.61 2.4 4.4 0.8 4.8-2.8 2.4-4.01h0.8l7.61 5.21 1.6 0.4 10.81-2 3.6-2 6 2 2-0.8h3.21l8.4-5.21 3.2-2.8 2.41-4.4 4.8-0.4 6 3.6 3.6 3.6 3.61 0.8 4 0.4 4.8-2.8zm-245.36 165.71l0.4 0.8v2l0.8 2.8-1.2 1.61h-1.6l0.8-4.81z" tabIndex={0} role="button" aria-pressed="true" aria-label="Assam — view journeys" />
              <path className="st [cursor:pointer] [fill:rgb(126,158,85)] [outline:none] [transition:fill_0.25s]" d="m439.24 665.41l4.4-0.8-0.8-2.4 0.4-3.61 1.2-2-1.2-2.4 1.6-2.8v-2.8l4.8-4.81-2.4-1.6 1.6-1.6-0.4-4.4 1.61-2.4-1.21-5.21 2.81-11.2 2-0.4 2.8 1.6 4-1.6v-4.81l4.4-4.8v-1.6l2.01-2.4-0.8-3.2 1.6-0.8 0.4-2.01-2-4.4 0.4-1.6 2-4 3.2 0.4 2.8-5.21 1.6-0.8 1.6-5.6-0.4-2.4 0.8-2.4 3.61-6.01v-1.2l1.6-2.4 4.8-3.6 1.6-0.4 1.6-1.6v3.6l4 0.4-0.8 2.8 4.01 0.8h2.4l1.2 2.4 1.6 0.8 0.4 2.01h1.6l4.8-8.01 2.41-5.2v-2l1.6-0.4 0.8-3.61 2 0.4 1.2-2 1.6-1.2 0.8-2.4 4-2.4 2.81-5.21 0.8-2-2.81-2.8-2.8 0.8v-2l1.6-2.8 4.41-0.4 2-2.4 2.8 0.8 3.2-1.6 5.61 0.8 2.4 0.8 1.6-2 3.6-0.4-0.4-2.41 6.81 4.41h1.6l0.8 3.2 5.2 1.2 1.2-3.2h4.4v2.4l3.61 4 5.6-0.8 1.2-1.2 1.6 2.4 6.81-3.6 2.8-1.6 4-2-0.4-2.8 0.8-2.01 1.6-0.4 3.2-3.2 2.01 0.4 2.4-1.6 2.8-2.4 2.8-3.6 0.8-2 2.8 1.2-2.4 5.2 0.8 1.2-2.8 6.01 0.8 5.6-0.8 3.2 7.61 5.2 3.6 1.61 2.4-0.4-0.4 4.8-3.2 1.6-2 2.4-0.81 6-2.4 6.01v2.8l-1.6 6 1.6 2.41 3.21 0.8 2 2 10.8 4.4v4.4l0.4 4.41-0.8 4.8-2 2.8-1.2 0.8-1.2 3.2 1.6 3.21-1.2 0.8-1.6 4.4-4 2.8-1.6 3.2-1.6 7.61 0.8 2.4-1.61 2.8-0.8 2.4-2.4 1.6-4.4-0.8v4.81l-0.8 3.2-2.4 4-4.01 4-2 0.81-4 10-2.8 0.8 0.8 2-0.4 4.81-0.8 2-3.6 1.6 2 2-3.6 5.2h-2.81v5.61l-1.6 4.8-2 1.6-0.8 4.4-0.4 2.81-2 1.6-0.8 2.8 0.4 6.4-1.6 3.21v2.4l-5.61 9.6v3.21l-2.8 1.2v4.4l-0.8 4.4-2.4-0.4-2 1.6-0.8-2.8-2-3.2-4.81-0.8-1.2-2-2.8-2h-5.2l-1.6-2.01-3.61-0.8-2.8 0.4-3.2 2.01-3.2 0.8-3.2-0.4-1.6-4.01-2.01-2-1.2-2.4-2.8 0.4-9.61-1.6-3.6 0.4 0.4 2.4-1.2 2-3.2 0.4-1.2-2-1.6 2.8-2.8 0.4-1.6 1.61-4.81-2.81-0.4-3.6-2.8-3.2-1.2-4-1.6-2.41-6.81-2-2.4 0.8 0.8 2.81-0.4 1.6-5.2 0.4-1.6 2h-2.4l1.2-4.8-1.6-1.21-2.41-0.4-1.2 4.41-2.4-0.8-2 0.4-0.8-2.4-2.4-1.61-2 2.81-3.2 0.8 0.4-2-2.41-3.61-2.8 1.6-3.6-1.2-4-3.2 0.8-3.2 1.2-0.8 2-6.81-1.6-4.4v-3.2l2.8-4.4 1.2-3.21-2.4-0.4 0.4-5.2z" tabIndex={0} role="button" aria-pressed="false" aria-label="Manipur — view journeys" />
              <path className="st [cursor:pointer] [fill:rgb(151,179,102)] [outline:none] [transition:fill_0.25s]" d="m94.61 535.72h1.6l1.2-1.6-0.8-2.8v-2l-0.4-0.8 0.4-0.8h-0.4l0.8-0.8 0.8-1.2 3.61-0.4 6-1.6 0.8-2.01 1.6 0.81 1.2-0.41 1.6-2.4-1.6-2-0.8 0.4-2-2-3.6-2.4-0.4-2.4-1.2-1.6-1.6-1.6-0.4-0.4-2.01-2.41 0.4-2 2.01 0.4 4-4v-1.2l-0.4-3.2-0.4-0.8v-0.4l0.4-0.8h2l3.6-2.01-0.4-0.4 1.6-0.4 1.2-2-0.4-0.8h-0.8l0.4-2 1.2-0.8 2.81-0.4 0.8-1.6 0.4-0.4 0.8-0.4h0.8l0.4-0.8 1.2-0.4 0.4-1.6h0.4l1.6-2h8.81l2 0.4 8-1.21 4.01-1.2 0.8-2 3.6-2.4 3.6-0.4 3.6 2.8 3.2-1.2 2.01-2 3.2 2.4 3.2 4.81-0.4 3.2-1.6 2.8 0.8 0.8 3.2-3.2 2-1.2 0.8-2.4 5.61 2.4-0.4 2.4 5.2-2.4 1.2-1.6h3.2l2.81 1.2v3.2l4.4 0.8 2-4 2.4-0.8 5.6 0.8 1.21-1.2 4 4.4-0.4-3.6 4.8 1.2 0.8 5.6h2l3.2 0.4 1.61 2.4-1.61 0.8-1.2 4.01 2.01 0.4 3.2-3.21 1.6 0.4v2.41l6-0.8 3.6-2.01 5.61 1.2-2.4 7.61 0.8 1.6v2.8l4 2 3.2-2.8h2.4l3.21-6 2.8-4.4 2-0.81 6.8-2 3.21 1.6 3.2-2 1.6-4 1.6-0.8 0.4-2.8 2-2.4-0.4-2 2-0.4 1.6-1.61 1.6-3.6 0.4-2.8 3.21 0.8 2.4-0.8 1.2 0.4-0.8 4.4 1.6 2.8-0.8 2.41-2 0.4 4 3.2 2.4 1.2 5.21-6 0.4-9.21 0.8-3.6 3.2-1.6 2-2.41 1.6 0.4 3.2-3.6 6.01 2.4-0.8 5.21 1.6 3.2 2.8 0.4 2 3.2 0.8-1.6 4.8-1.6 1.61-2 4.8 0.4 2 0.8 4.4-2 4.41 0.4 1.6-2.4 3.2-1.6 1.2 1.6 2.4-0.8 3.2 1.2 3.61-0.4 3.2-1.2-5.21 5.6-6 5.2h-0.8l-3.2 2.8-0.8 2.41 0.4 3.6 2.4 0.8 4.4-0.4 0.4 1.2-4.8 3.6v2.4l-3.2 4.81-0.4 3.6 1.6 4.8-0.8 4.01 1.6 5.2 4.4-3.6 1.6-2.01 1.2 0.81 3.61-0.4 4-1.61 3.6-0.4 3.6-2.4 4.81 0.8 2.8 2.4-1.6 1.21 0.8 2.8 3.2 0.8 2 2 1.6 4.4 6.81 2 0.4 4.41 2.8 2.8 2.4-1.6 2.4-0.4 0.8-2.41 2.4 0.41-1.6 6-2.8 2.4-4.4 2.4-1.2 2 0.4 2 2.8-0.8 0.8 2.81v3.6l4.8-1.6 1.2 2.4 1.6-0.8 2.81 3.6 2 1.6h2l2.4 4.81 2.8 0.4v2.8l0.8 2.8-2.4 2-0.8 2.4 0.8 2 3.6 1.2-2.8 2.41-3.2-0.4-8.01 2.8-1.2 1.2-0.8 2.4-1.6 0.4-2.4 4-4.4-2-2.8 0.4-3.21-1.2v4h-4.4l-0.4 2.4-1.6 3.61-1.6 2-2.8 1.2-2.81-1.2-6-1.2 1.2-2.8-2-0.8-3.2 0.8-5.21-1.61-3.6-1.6-2.8-3.2-1.2 0.8-6-3.2-0.8-2.4-3.21-1.6-4-1.2-4 0.8-1.2-0.8-3.2 1.6-1.61-0.8-5.6-0.4-7.2 1.2-2.01-0.8-3.2 1.2-3.6 0.4-2-1.2-2.4 3.6-3.21-1.2-1.2 2.4-2 0.4-3.6 1.6-2-0.4v-2.4l-2 0.4-0.8-2 1.6-2-4 0.4-2.41 2.8-4.8 0.4-1.2 1.2-3.2 0.4-0.4-2-2 0.4-2.81-2.4h-5.2l-1.2-1.2-2.8 0.4-3.6-1.2-4.01-2.4-2 0.8-6-0.4-6.81 0.8-6-0.4-1.2 0.4-7.21 1.6-8.4 2.4-4.8-0.4-3.61 0.8-4.4-0.8-2.8-2.4-2.4 1.6-2.8 0.8-2.01-0.4-2 1.2-2.8-1.6-1.2-2-3.2 1.6-4.41-0.4-9.6 0.8-1.6 1.2-4.01 0.8-0.4 1.2-4.4-2-3.6-0.4-4.8-3.6-2.01 0.4-4.4-1.2-8.8-1.61-2.81-1.2-6-0.4-4-2.4-2.8-2.4h-2.41l-3.2-2h-2l-1.2-2.4-3.2 0.4-4.4-1.2-2.01 2.4h-3.2l-2.8-0.8 1.6-2-1.6-1.2-0.8-3.21-0.4-4.4 2-6.4 1.6-2.8z" tabIndex={0} role="button" aria-pressed="false" aria-label="Meghalaya — view journeys" />
              <path className="st [cursor:pointer] [fill:rgb(85,122,56)] [outline:none] [transition:fill_0.25s]" d="m361.99 683.82l2-0.4 6.8 0.4 5.21-0.4-0.4 7.21 1.6 2.4v1.2l0.4 1.6 0.4-0.4 2.4 2 0.4 0.4 0.8-0.8 0.8-1.6v-0.4l0.4-0.4h0.4 1.6v-0.8l0.8 0.4-0.4-0.8 0.8-0.4h1.6l2.01-6.01 0.4-2.8 4 0.4 2.4-1.2 1.2-4v-2.8l0.4-2.81 2.4 0.81 1.2-2.01 3.61-1.6 2.8-5.6 1.6-6 4-8.01 4 12.01 4.81 4.4 1.6-2 2.4-0.4 2.4 1.2 0.8-2.4 2.4 2h2.81l2-1.6 2.4 0.8 2.8 1.6-0.4 5.2 2.4 0.4-1.2 3.21-2.8 4.4v3.2l1.6 4.4-2 6.81-1.2 0.8-0.8 3.2 4 3.2 3.6 1.2 2.8-1.6 2.41 3.61-0.4 2 3.2-0.8 2-2.81 2.4 1.61 0.8 2.4 2-0.4 2.4 0.8 1.2-4.41 2.41 0.4 1.6 1.21-1.2 4.8h2.4l1.6-2 5.2-0.4 0.8 2.8-0.8 5.6 1.6 0.8 1.6 3.61 3.61 2-0.4 5.2 0.4 7.6 1.2 1.21-0.4 4.8 1.2 4.8v2.4l3.2 3.61-2 3.6 0.4 8.4-0.8 1.6 0.4 4.01-2.4 3.2v4l-0.8 5.21v2.4l1.6 2.8-5.21 4 1.61 2.8v4.81l-0.4 4 2 4-2.41 8.81 2.41 1.2-3.21 2.8-0.8 4.8-1.6 1.2-1.2 3.61-3.2 3.2-5.6 0.4-2.01-2-1.6-2.8-1.6-1.2-2.4-0.41-1.6 1.21-2.8-1.21-1.2 1.61 0.4 4-0.8 1.6 2 2.4-0.4 1.6 2 6.01-2.4 0.4v2l-2 4-0.4 5.2-2 0.8 1.6 8.01-2.41 4 1.21 1.6v2.81l1.6 2.4-0.4 1.6 2.4 2 1.2 4.4-2 1.2-1.6 2.4-0.4 2.81 2.4 0.4-0.4 2 1.2 2-0.4 2.4 1.2 1.6 3.2 1.2 1.6 2.8v1.61l0.8 4-0.4 0.8 0.4 4 0.4 6.81 0.8 2.4-2 1.2-4.8 0.4 1.2 4.4 1.2 1.2-0.8 2-3.2 0.4-1.6-2.4h-1.6l-2.81-1.2-3.6 2 1.2 3.2-0.8 3.21 1.2 1.2 0.8 3.2-5.6-0.4v2.4l-1.6 3.6v1.6l1.2 3.61-0.4 3.2h-2l-2.4-5.2-2.81 1.2-1.6 2.4-1.2 3.6-1.2-1.6-1.2-3.6-2-2.4-0.8-3.61h-2l-2.8-2-0.81-2-4.8-2-0.8-1.6-3.2-1.6-0.4-1.2-3.2-0.4-0.8 6.4-1.6-0.8 0.8 7.6-1.21 3.21h-2l-2.4 2.8-2.8 1.2-0.8-6v-3.21l-4-8.8 2.8-0.4 2-1.2v-3.21l-0.8-1.2-0.8-6v-2.8l-1.2-3.6v-4.01l-2.4-8.4-0.8-8.41-2.01-10.81-0.8-12-1.6-6.01-1.6-4-2-2.8-0.8-4-2-3.61 0.4-3.2-0.4-2-3.2-2-1.2-2.8-1.6-0.4-1.21-2.01-2-0.8 0.4-2 0.4-6.4 1.2-6.01-0.8-2.8-2.4-3.2 0.8-2-0.8-1.2 0.8-2.8-1.2-4.41v-4.8l5.21-0.4-2.01-5.2-0.4-2.8-1.6-1.61 1.2-4-2.4-3.2v-3.2l-0.8-2.4-1.6-0.4-1.6-9.21-1.2-2.8 0.4-2.8-1.2-4.41-1.6-0.4 0.8-3.6-2-2 1.6-4v-2l-2.8-4.41-0.4-1.2v-2.8l-0.41-4.8 0.81-1.6 1.2 0.4 0.8-0.4-0.4-0.81-0.4-0.8-0.4-0.8-0.4-0.8 1.6-2.8 0.8-0.4 0.4 0.4 0.8 0.4h1.6l-0.4-0.4 0.4-0.4v-0.8l-0.4-0.4v-0.4-0.4l0.4-0.4 0.4-1.6h0.4l0.4-2-1.2-0.8-0.8-0.8v-2.81-0.4-1.2l0.8-0.4 0.8-2-1.2-3.2v-0.4l0.4 0.4-0.4-1.2v-0.4-0.8l-0.4-1.2 0.8-0.4v-0.8l-0.4-1.2 1.2-1.21v-2.8l0.4-0.4-0.4-0.8 0.4-0.4-0.4-1.2v-1.2-0.8l0.4-0.4h0.4v-0.8l-0.4-1.6-0.4-1.2v-1.6-0.4l-1.2-2.81h-0.8l-0.8-1.2-0.4-0.4v-0.4l-0.4-0.4v-0.4-0.4-0.8z" tabIndex={0} role="button" aria-pressed="false" aria-label="Mizoram — view journeys" />
              <path className="st [cursor:pointer] [fill:rgb(178,200,120)] [outline:none] [transition:fill_0.25s]" d="m679.8 344.4l0.4 4.4-0.4 2 2 2.4-0.8 1.2 1.2 3.21 1.6 1.6-0.4 4.4h-1.6l-3.2 2.8 1.6 2.8 1.6 5.21 3.2 1.6-2.8 3.6v2.4l2 2.8v3.21l-3.2 4.8-2.8 0.8-2.81 2.8v4.81l-2 2.4-2.4 1.6 0.4 2-1.6 2-4 6v2.01l2-0.4 2.4 3.6-0.4 2.8 3.6 1.6-0.8 4v7.61l-1.2 2 1.2 2.4-0.8 2 2 3.2-1.2 1.21-1.6 4.8 1.2 3.2-0.8 2 0.8 2.4 2.8 0.8 1.6-0.4 2.01 1.61-2.01 4-0.4 2-2.4 3.6-2.4 2.4-1.2 2.4-3.2 2.01-2.4 0.4-3.21 3.2-0.8 2.4-0.4 3.6 1.6 3.2 0.8 3.21 1.21 1.2-0.4 3.2 0.8 2.4-2.01 2.8-2.8 0.4-2.8 4.01-4.4 3.6-0.8 1.2-1.6 6-3.61 3.2 1.61 2.81-5.61 0.4-1.6 1.6-2.8 6.4-3.2 0.8-1.2 1.2-1.61-1.6-1.2 1.6-6.4 1.6-0.8 0.81-2.4 0.4-3.6-1.61-7.61-5.2 0.8-3.2-0.8-5.6 2.8-6.01-0.8-1.2 2.4-5.2-2.8-1.2-0.8 2-2.8 3.6-2.8 2.4-2.4 1.6-2.01-0.4-3.2 3.2-1.6 0.4-0.8 2.01 0.4 2.8-4 2-2.8 1.6-6.81 3.6-1.6-2.4-1.2 1.2-5.6 0.8-3.61-4v-2.4h-4.4l-1.2 3.2-5.2-1.2-0.8-3.2h-1.6l-6.81-4.41 0.4 2.41-3.6 0.4-1.6 2-2.4-0.8-5.61-0.8-3.2 1.6-2.8-0.8-2 2.4-4.41 0.4-1.6 2.8v2l2.8-0.8 2.81 2.8-0.8 2-2.81 5.21-4 2.4-0.8 2.4-1.6 1.2-1.2 2-2-0.4-0.8 3.61-1.6 0.4v2l-2.41 5.2-4.8 8.01h-1.6l-0.4-2.01-1.6-0.8-1.2-2.4h-2.4l-4.01-0.8 0.8-2.8-4-0.4v-3.6l-2-2-0.4-2.41 2.8-4.4-1.6-3.6-0.8-3.6-2.4-1.6h-2l-2.8-2.01v-2l-2.01-1.6-1.6-3.2-2.8-2.8 1.2-1.6 3.2-0.8 2.01-3.21h1.6l1.2-3.2 5.2-2.8h2l4.01-4.8 2.8-2v-3.21l4.4-3.6 4-2.8 0.8-2.8 2-2.4 3.21-0.8 0.8-1.61 2.4-1.2-1.6-4.4-0.4-2.4 6.8-3.6 2-2 2-0.4 1.21 5.6-2.01 8 2.01 3.61 2.4-1.2 0.8-2.41 2.8-2 3.6 2 0.8-2.4 2.8-2.8 4.81-2 2.4-2.8-1.6-4-1.2-1.61-0.4-4 1.2-4.4 2.8-3.6-0.4-1.2 2-8.01-0.4-1.2 1.2-3.6 2.4-2 0.8-3.61 1.2-2.8 2.01-0.4 3.6-6 0.4-2.4 3.6-1.61h2.8v-2.4l1.6-3.6-0.4-5.2 1.2-3.61 1.6-0.8 1.21-2.8 2.8-2.4 2.8-4 2-2.4 0.4 6.8 0.8 3.2 2.4 2.4 0.8-2 3.21-2v-1.6l2.8-0.8 2-2 2-6.4-0.8-2.41 0.4-1.6 4.8-2.8 1.6-4 3.21-0.4 2-1.6 0.4-1.6 2.8-1.21 5.2 0.81v-2.81l2-1.6 1.2 2.4 3.61-0.4 3.6-1.2 4.8-4 1.6-2 1.2 1.2 1.61-2.8 3.2-1.2 1.2-2.4 0.8-3.61 3.6-3.2 2-4.4 1.6-2 3.21-1.2 2 0.4 2.8-0.8 2.8 3.2 4-0.8 2-1.6 5.21-1.6 2.8-2.01 0.4-2 4.4-2.8z" tabIndex={0} role="button" aria-pressed="false" aria-label="Nagaland — view journeys" />
              <path className="st [cursor:pointer] [fill:rgb(103,138,69)] [outline:none] [transition:fill_0.25s]" d="m354.78 653.4v5.2l2.8 2.81v2l2.01 4-1.21 3.2-5.6 13.21h9.21v0.4 0.8 0.4 0.4l0.4 0.4v0.4l0.4 0.4 0.8 1.2h0.8l1.2 2.81v0.4 1.6l0.4 1.2 0.4 1.6v0.8h-0.4l-0.4 0.4v0.8 1.2l0.4 1.2-0.4 0.4 0.4 0.8-0.4 0.4v2.8l-1.2 1.21 0.4 1.2v0.8l-0.8 0.4 0.4 1.2v0.8 0.4l0.4 1.2-0.4-0.4v0.4l1.2 3.2-0.8 2-0.8 0.4v1.2 0.4 2.81l0.8 0.8 1.2 0.8-0.4 2h-0.4l-0.4 1.6-0.4 0.4v0.4 0.4l0.4 0.4v0.8l-0.4 0.4 0.4 0.4h-1.6l-0.8-0.4-0.4-0.4-0.8 0.4-1.6 2.8 0.4 0.8 0.4 0.8 0.4 0.8 0.4 0.81-0.8 0.4-1.2-0.4-0.81 1.6 0.41 4.8v2.8l0.4 1.2-2.41 0.8-0.8 1.6 0.8 2.01-2 4-2-0.4 0.8-4.01-4.4-2.8 0.4-2.4-3.6 0.8-4.81 6.81h-1.6l-0.4 2.8-2 1.2-3.6-2.4-1.2 0.8-2.4-4-2.01-4.81-2.4 0.4-0.8 3.2-1.6 2.01 1.6 8v2.4l0.8 2 0.4 3.21-0.8 4.4 2 2.4-4 4v2.81l-4-0.41-3.6 3.21-2.4 1.6-0.81 2.4-3.6 5.2-2 3.61-2.4 5.2 0.8 2.8 1.6 1.2-0.4 2 1.2 2 1.6 6.81v1.2l2.4 4.4-1.2 2-5.2 1.2 1.2 3.61h-2l-1.6 2.4-2.8 2.4-3.61-0.8-1.2 1.6-3.2 0.4-2.4 2-1.2 2-2-0.4-4.81-2.4v-1.6l-1.6-1.2 0.8-4-1.6-0.4v-3.21l-2.8-5.2 0.8-1.6-2.4-3.6 0.8-4.41-2-1.6-2.8-4.8-0.4-1.6-4.01-0.4-2.8 4-0.8 5.21v3.2l2.4 5.6-0.4 1.6 1.6 4-2.4 0.81-2.4-1.21-2.8-4.4-1.6-6-0.8-0.8v-6.81l-0.8-4.8-2-4.4 1.6-1.2-0.4-1.61-2-0.8 1.2-4-2.01-1.2-0.8-2.4v-3.2l-2.8-4.41-0.4-4.8-2.8-1.2-0.4-1.6-2.4-1.2 0.8-2.8-1.2-0.4-0.8-3.21-2.4-2.4-0.8-4 1.6-3.2 3.2 0.8v-4l-0.8-1.2-4.4 0.4-0.4-4.01 1.6-3.6 4.4 0.4 1.6 1.2 0.8-3.6v-2.4l0.4-2.4 2.4-3.61-2.4-4.8-0.4-2.4 1.6-1.2-0.4-1.6 3.6-0.4-1.2-2.4 1.6-4.01 2.01 0.8 0.8-2.8 6 1.2 2 1.2-0.4-3.6 1.6-2.8 0.8-2.4-2-3.61-0.4-3.2 4-0.4 5.61 1.6h3.2l0.4 1.2h2.4l3.2 1.2 5.61-0.4 1.6-1.6 2.4-1.2 0.8-1.6-0.8-2.8 1.2-3.6 1.6-2-1.2-3.21 2 0.4 2 4.81 2.81 2.4 3.2 1.2 2.4-0.4-2-12.41 8 4.8 2.8-1.6v2.81l3.21 2.8 0.8 3.2 0.8 1.2 2.4-0.4 0.4-3.6 3.2-11.61-2.4-8.41 4-2.4 1.6 1.2 0.4 2 2.41 1.21 0.4-2.41-2.41-4.8 2.41-1.2 1.2 1.2 6.8 0.8h2.4l2.8-1.2 2.01-3.2v-1.6l3.6-0.8-1.6-3.61v-2.4l0.4-4-0.4-1.2 2-1.2 3.6 3.2z" tabIndex={0} role="button" aria-pressed="false" aria-label="Tripura — view journeys" />
            </svg>
          </div>
          <div className="dest-map-panel" aria-live="polite">
            <a className={"dest-card d1 flex-col justify-end " + (activeMapState === "assam" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:var(--shadow)]"} aria-hidden={activeMapState !== "assam"} href="/destinations?state=assam" tabIndex={activeMapState === "assam" ? 0 : -1}>
              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="Wetland grasses under a wide, cloudy sky in Assam" loading="lazy" decoding="async" sizes="(max-width: 860px) min(90vw, 520px), 304px" srcSet="/site-assets/5e699012041b3def.avif 32w, /site-assets/6d8342196c1f3f1f.avif 48w, /site-assets/be354cddaea045ed.avif 64w, /site-assets/0a80b8da4ab0b1d1.avif 96w, /site-assets/a5153afc5d27c17e.avif 128w, /site-assets/e9122487c50ff455.avif 256w, /site-assets/d421f944a787c7c3.avif 384w, /site-assets/5456d6b3c9a3d7fd.avif 640w, /site-assets/3357710b70aeb909.avif 750w, /site-assets/06df532b4d484135.avif 828w, /site-assets/91faed857bd9d6e4.avif 1080w, /site-assets/91faed857bd9d6e4.avif 1200w, /site-assets/e77bf4513f7606a5.avif 1920w, /site-assets/91faed857bd9d6e4.avif 2048w, /site-assets/e77bf4513f7606a5.avif 3840w" src="/site-assets/e77bf4513f7606a5.avif" />
              <h3>Assam</h3>
              <p>Tea gardens, river islands, one-horned rhino country and gibbon forests.</p>
            </a>
            <a className={"dest-card d2 flex-col justify-end " + (activeMapState === "meghalaya" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "meghalaya"} href="/destinations?state=meghalaya" tabIndex={activeMapState === "meghalaya" ? 0 : -1}>
              <h3>Meghalaya</h3>
              <p>Living root bridges, Khasi kitchens and the wettest, greenest hills in India.</p>
            </a>
            <a className={"dest-card d3 flex-col justify-end " + (activeMapState === "nagaland" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "nagaland"} href="/destinations?state=nagaland" tabIndex={activeMapState === "nagaland" ? 0 : -1}>
              <h3>Nagaland</h3>
              <p>Kohima heritage, village song and food where welcome, the Hornbill season.</p>
            </a>
            <a className={"dest-card d4 flex-col justify-end " + (activeMapState === "arunachal" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "arunachal"} href="/destinations?state=arunachal" tabIndex={activeMapState === "arunachal" ? 0 : -1}>
              <h3>Arunachal</h3>
              <p>Valley livelihoods, craft and high-country landscapes, permit-ready, slow-paced.</p>
            </a>
            <a className={"dest-card d5 flex-col justify-end " + (activeMapState === "manipur" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "manipur"} href="/destinations?state=manipur" tabIndex={activeMapState === "manipur" ? 0 : -1}>
              <h3>Manipur</h3>
              <p>Loktak's floating phumdis, Imphal's women-run market and the Sangai deer.</p>
            </a>
            <a className={"dest-card d6 flex-col justify-end " + (activeMapState === "mizoram" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "mizoram"} href="/destinations?state=mizoram" tabIndex={activeMapState === "mizoram" ? 0 : -1}>
              <h3>Mizoram</h3>
              <p>Blue ridgelines, bamboo-forest villages and the easy warmth of Aizawl.</p>
            </a>
            <a className={"dest-card d7 flex-col justify-end " + (activeMapState === "tripura" ? "on pointer-events-auto visible" : "pointer-events-none invisible") + " [corner-shape:squircle] [cursor:pointer] [overflow:hidden] [width:100%] [&:hover]:[box-shadow:none]"} aria-hidden={activeMapState !== "tripura"} href="/destinations?state=tripura" tabIndex={activeMapState === "tripura" ? 0 : -1}>
              <h3>Tripura</h3>
              <p>Ujjayanta Palace, the lake palace of Neermahal and Unakoti's rock carvings.</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSignatureJourneys({ selectedTrips, onToggleTrip }: { selectedTrips: string[]; onToggleTrip: (title: string) => void }) {
  return (
    <section id="journeys">
      <div className="wrap">
        <div className="section-head max-w-[60ch] text-center">
          <h2>Signature Journeys</h2>
          <p>Every card shows what most operators hide, duration, season, difficulty and who it suits, so you can decide before you ever write to us.</p>
        </div>
        {selectedTrips.length > 0 && <div className="trip-selection-summary" aria-live="polite"><div><strong>{selectedTrips.length} {selectedTrips.length === 1 ? "journey" : "journeys"} added to your trip</strong><p>{selectedTrips.join(" · ")}</p></div><Link className="btn btn-primary" to="/plan" search={{ selected: selectedTrips.join("||") }}>Plan this trip</Link><button type="button" onClick={() => selectedTrips.forEach(onToggleTrip)}>Clear</button></div>}
        <div className="trip-grid">
          <article className={"trip-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="trip-media items-end aspect-[16/10]">
              <img src="/site-assets/992b65b44b80a459.jpg" srcSet="/site-assets/9dd3d0f2d97eb1d9.webp 400w, /site-assets/3985b27ee8e4bbf9.jpg 500w, /site-assets/42d1cbefdb8ab4de.jpg 600w, /site-assets/c5195293587eb78c.jpg 700w, /site-assets/992b65b44b80a459.jpg 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Arunachal Itinerary" loading="lazy" decoding="async" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [color:var(--green-deep)] [font-weight:600] [letter-spacing:0.02em] [z-index:2]">9 days / 8 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.06em]">Arunachal Pradesh · Assam</span>
              <h3>Arunachal Itinerary</h3>
              <p>Guwahati – Shergaon – Dirang – Tawang – Guwahati</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">9D / 8N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Season</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Guwahati</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Guwahati Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Arunachal Itinerary")} onClick={() => onToggleTrip("Arunachal Itinerary")}>{selectedTrips.includes("Arunachal Itinerary") ? "Added to trip" : "Add to trip"}</button>
                <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/arunachal-itinerary">View journey</a>
              </div>
            </div>
          </article>
          <article className={"trip-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="trip-media items-end aspect-[16/10]">
              <img src="/site-assets/b700371447425bb6.webp" srcSet="/site-assets/e185b49a9e88be94.webp 400w, /site-assets/81eb639834a56591.webp 500w, /site-assets/81920548d6a226ee.webp 600w, /site-assets/6529baec0d3af605.webp 700w, /site-assets/b700371447425bb6.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Assam Itinerary" loading="lazy" decoding="async" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [color:var(--green-deep)] [font-weight:600] [letter-spacing:0.02em] [z-index:2]">10 days / 9 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.06em]">Assam</span>
              <h3>Assam Itinerary</h3>
              <p>Guwahati – Pobitora – Nameri – Kaziranga – Majuli – Sivasagar</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">10D / 9N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Season</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Guwahati</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Jorhat / Dibrugarh Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Assam Itinerary")} onClick={() => onToggleTrip("Assam Itinerary")}>{selectedTrips.includes("Assam Itinerary") ? "Added to trip" : "Add to trip"}</button>
                <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/assam-itinerary">View journey</a>
              </div>
            </div>
          </article>
          <article className={"trip-card flex-col [background:var(--paper)] [overflow:hidden] [transition:0.3s] [&:hover]:[box-shadow:var(--shadow)]"}>
            <div className="trip-media items-end aspect-[16/10]">
              <img src="/site-assets/d486d74a315252c5.jpg" srcSet="/site-assets/f5664b1278c3ac40.jpg 400w, /site-assets/6ecb81ab6cd02e0d.jpg 500w, /site-assets/c43054a401914e23.jpg 600w, /site-assets/8d4e04bdf9f3875a.jpg 700w, /site-assets/d486d74a315252c5.jpg 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Meghalaya – Assam Itinerary" loading="lazy" decoding="async" />
              <span className="badge rounded-[999px] relative [background:rgba(230,221,201,0.92)] [color:var(--green-deep)] [font-weight:600] [letter-spacing:0.02em] [z-index:2]">9 days / 8 nights</span>
            </div>
            <div className="trip-body flex-1 flex-col">
              <span className="trip-region uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.06em]">Meghalaya · Assam</span>
              <h3>Meghalaya – Assam Itinerary</h3>
              <p>Guwahati – Shillong – Sohra – Nohwet – Kaziranga – Guwahati</p>
              <div className="trip-facts [border-bottom:1px_solid_var(--line)] [border-top:1px_solid_var(--line)] [gap:0.5rem_0.9rem]">
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Duration</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">9D / 8N</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Season</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Autumn / Winter 2026-27</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Starts</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Guwahati Airport</span>
                </div>
                <div className="fact flex-col">
                  <span className="k uppercase [color:var(--ink-soft)] [font-weight:600] [letter-spacing:0.08em]">Ends</span>
                  <span className="v [color:var(--green-deep)] [font-weight:600]">Guwahati Airport</span>
                </div>
              </div>
              <div className="trip-foot items-center gap-[0.8rem] justify-between">
                <button className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" type="button" aria-pressed={selectedTrips.includes("Meghalaya – Assam Itinerary")} onClick={() => onToggleTrip("Meghalaya – Assam Itinerary")}>{selectedTrips.includes("Meghalaya – Assam Itinerary") ? "Added to trip" : "Add to trip"}</button>
                <a className="btn btn-primary items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys/meghalaya-assam-itinerary">View journey</a>
              </div>
            </div>
          </article>
        </div>
        <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
          <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/journeys">See all journeys  →</a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWaysToTravelWith() {
  return (
    <section className="ladder [background:var(--paper)] [color:var(--ink)] [overflow-x:clip]">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Ways to travel with us</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">.</span>
          <p>Start small and go deeper, every format holds the same standards of consent, comfort and care.</p>
        </div>
        <div className="ladder-grid is-armed in items-start justify-center relative [@media(max-width:640px)]:flex-col">
          <span className="rung-edge entry absolute w-[60vw] [height:100%] [overflow:visible] [right:100%] [top:0px] [z-index:2]" style={{ animationDelay: "0ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties} aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 40 C 55 40 82 60 100 60" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
          <div className="rung flex-1 [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:640px)]:[height:auto] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "600ms", transform: "scale(1) rotate(-3deg)", opacity: "1" } as CSSProperties}>
            <h3>Customized Travel</h3>
            <p>Interest-led, privately guided travel designed around your pace, comfort and the depth you're looking for.</p>
          </div>
          <span className="rung-link up self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "1100ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
            <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 60 C 30 60 30 40 60 40" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:60%]" />
            <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:40%]" />
          </span>
          <div className="rung flex-1 [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:640px)]:[height:auto] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "1700ms", transform: "scale(1) rotate(-3deg)", opacity: "1" } as CSSProperties}>
            <h3>Day Tours</h3>
            <p>Half-day and day experiences, tea, river, craft, food, birding walks, for travellers already in the region.</p>
          </div>
          <span className="rung-link down self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "2200ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
            <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 40 C 30 40 30 60 60 60" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:40%]" />
            <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:60%]" />
          </span>
          <div className="rung flex-1 [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:640px)]:[height:auto] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "2800ms", transform: "scale(1) rotate(3deg)", opacity: "1" } as CSSProperties}>
            <h3>Set Departures</h3>
            <p>Fixed-date, small themed groups of no more than 10, with community commitments made in advance.</p>
          </div>
          <span className="rung-link up self-stretch flex-[0_0_60px] relative [overflow:visible] [z-index:2]" style={{ animationDelay: "3300ms", clipPath: "inset(0px 0% 0px 0px)", opacity: "1" } as CSSProperties}>
            <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 60 C 30 60 30 40 60 40" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="node node-l rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:0px] [top:60%]" />
            <span className="node node-r rounded-[50%] h-[9px] absolute w-[9px] [background:var(--gold)] [left:100%] [top:40%]" />
          </span>
          <div className="rung flex-1 [min-width:0px] [transition:background_0.3s,box-shadow_0.3s] [z-index:1] [@media(max-width:640px)]:[height:auto] [@media(max-width:960px)]:[height:auto]" style={{ animationDelay: "3900ms", transform: "scale(1.15) rotate(-3deg)", opacity: "4.15166e-15" } as CSSProperties}>
            <h3>Signature Journeys</h3>
            <p>Proven routes across the four states, take one as it is, or as the starting point for something of your own.</p>
          </div>
          <span className="rung-edge exit absolute w-[60vw] [height:100%] [left:100%] [overflow:visible] [top:0px] [z-index:2]" style={{ animationDelay: "4400ms", clipPath: "inset(0px -2.84217e-14% 0px 0px)", opacity: "1" } as CSSProperties} aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 40 C 30 40 60 60 100 60" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOurDestinations() {
  return (
    <section className="how [background:var(--paper)]" id="how">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Our Destinations</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">How a Northnest journey comes together</span>
        </div>
        <div className="esc-grid">
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/e7a6baffd0f6fba6.webp" srcSet="/site-assets/c4ad4d9dcd28b137.jpg 400w, /site-assets/95ca8afe57cd4836.jpg 500w, /site-assets/8718f95d648db552.jpg 600w, /site-assets/83e09f7c259c0033.jpg 700w, /site-assets/e7a6baffd0f6fba6.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="A Day at Tawang" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.08em]">Arunachal Pradesh · Half day</div>
            <h3>
              <a href="/journeys/855577ff-8eee-49ec-a63c-87339f433d37">A Day at Tawang</a>
            </h3>
            <span className="where [color:var(--ink-soft)]">Tawang</span>
            <p>Tawang Monastery Buddha Park War memorial Army Light show</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Cultural Immersion</span>
              <span>Heritage &amp; History</span>
              <span>Food &amp; Culinary</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [color:var(--green)] [font-size:0.85rem] [font-weight:600]" aria-hidden="true">View details →</span>
            </div>
          </article>
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/29893fb7ce39ed9b.webp" srcSet="/site-assets/7a0b36cfe3c6870f.webp 400w, /site-assets/847af909c475fa73.webp 500w, /site-assets/db978bb5f7ab6d09.webp 600w, /site-assets/dffce134fe196f24.webp 700w, /site-assets/29893fb7ce39ed9b.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Cultural Arts of Majuli" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.08em]">Assam · Half day</div>
            <h3>
              <a href="/journeys/ad5e1ae7-69e5-4059-bd1d-a80e164fc42f">Cultural Arts of Majuli</a>
            </h3>
            <span className="where [color:var(--ink-soft)]">Majuli</span>
            <p>Cultural arts</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Cultural</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [color:var(--green)] [font-size:0.85rem] [font-weight:600]" aria-hidden="true">View details →</span>
            </div>
          </article>
          <article className="esc flex-col relative [background:var(--mist)] [border-radius:var(--radius)] [transition:transform_0.25s,box-shadow_0.25s]">
            <div className="esc-media aspect-[16/10] [background:var(--mist)] [border-radius:var(--radius)_var(--radius)_0_0] [overflow:hidden]">
              <img src="/site-assets/7255138024db0ffb.webp" srcSet="/site-assets/d4a5da2f984c970f.jpg 400w, /site-assets/4109472e45751760.webp 500w, /site-assets/60a632252edd024c.webp 600w, /site-assets/21a8b19462149d31.webp 700w, /site-assets/7255138024db0ffb.webp 800w" sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 380px" alt="Arwah Caves" loading="lazy" />
            </div>
            <div className="k uppercase [color:var(--gold-text)] [font-weight:600] [letter-spacing:0.08em]">Meghalaya · Half day</div>
            <h3>
              <a href="/journeys/87cac0d8-48da-4283-be0b-c38370f5dadb">Arwah Caves</a>
            </h3>
            <span className="where [color:var(--ink-soft)]">East Khasi Hills</span>
            <p>Sohra waterfall and picnic</p>
            <div className="tags flex-wrap gap-[0.35rem]">
              <span>Caving experience</span>
            </div>
            <div className="foot items-baseline gap-[0.6rem] justify-between">
              <span className="go [color:var(--green)] [font-size:0.85rem] [font-weight:600]" aria-hidden="true">View details →</span>
            </div>
          </article>
        </div>
        <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
          <a className="btn btn-ghost items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="/destinations">View all destinations  →</a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWhyTravelWithNorthnest() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Why Travel with Northnest</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">.</span>
          <p>We don't win on price or coverage. We win on certainty, depth and proof, the things that actually matter when you're travelling somewhere new.</p>
        </div>
        <div className="why-grid accordion-grid [@media(max-width:640px)]:[border-top:0px]">
          <div className="why-item accordion-item is-open [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="true">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z" />
                </svg>
              </span>
              <h3>Permits &amp; safety.</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="false">
              <p>Up to 95% back if you cancel 45+ days out, a full refund on group departures when someone takes your place, and approved refunds paid within 7–10 business days.</p>
            </div>
          </div>
          <div className="why-item accordion-item [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
                <svg viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                </svg>
              </span>
              <h3>Local hosts</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="true">
              <p>Guides, homestays and makers co-design your journey and are paid fairly and transparently, knowledge is credited to those who hold it.</p>
            </div>
          </div>
          <div className="why-item accordion-item [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <h3>Slow by design</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="true">
              <p>Fewer stops, longer stays, and time for weather and conversation. A default of 2+ nights per base, never a punishing drive.</p>
            </div>
          </div>
          <div className="why-item accordion-item [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
                <svg viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <h3>Comfort with context</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="true">
              <p>Clean beds, safe transport, hot water and good food, dependable where it matters, without losing the sense of place.</p>
            </div>
          </div>
          <div className="why-item accordion-item [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
                <svg viewBox="0 0 24 24">
                  <path d="M3 3v18h18" />
                  <path d="M18 9l-5 5-2-2-4 4" />
                </svg>
              </span>
              <h3>Observable responsibility</h3>
              <span className="accordion-chev [@media(max-width:640px)]:flex-none [@media(max-width:640px)]:h-[22px] [@media(max-width:640px)]:place-items-center [@media(max-width:640px)]:w-[22px] [@media(max-width:640px)]:[color:var(--ink-soft)] [@media(max-width:640px)]:[transition:transform_0.25s]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="true">
              <p>Every trip produces an impact record. Group size is set by what the place can absorb, never by revenue.</p>
            </div>
          </div>
          <div className="why-item accordion-item [@media(max-width:640px)]:[border-bottom:0px]">
            <button className={"why-summary accordion-summary text-left [pointer-events:auto] [cursor:pointer] [background:0px_0px] [color:inherit] [font:inherit] [width:100%] [@media(max-width:640px)]:[-webkit-tap-highlight-color:transparent] [@media(max-width:640px)]:[&:focus-visible]:[outline:2px_solid_var(--gold)] [@media(max-width:640px)]:[&:focus-visible]:[outline-offset:3px]"} type="button" tabIndex={0} onClick={toggleAccordionItem} aria-expanded="false">
              <span className="ic flex-none place-items-center [background:rgba(63,95,58,0.1)] [color:var(--green)]">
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
            <div className="why-desc accordion-desc [@media(max-width:640px)]:[font-size:0.8rem]" aria-hidden="true">
              <p>USD and INR shown openly, all-inclusive quotes, deposit, not full prepayment, and clear cancellation terms. No black boxes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionYesItSSafe() {
  return (
    <section className="safety [background:var(--paper)]" id="plan">
      <div className="wrap">
        <div className="section-head eyebrow-below max-w-[60ch] text-center">
          <h2>Yes, it's safe. Yes, we've got the permits.</h2>
          <span className="eyebrow items-center justify-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Plan your trip</span>
          <p>The questions every first-time visitor asks, advance permits, safety, getting there answered in plain language before you commit to anything.</p>
        </div>
        <div className="faq-grid [gap:1rem_2.4rem]">
          <div>
            <div className="faq-item open [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="true" onClick={toggleFaq}>Is Northeast India safe for tourists?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">Yes. The states we operate in are welcoming to visitors. Every journey carries a Route Safety File, nearest hospital, evacuation route, network dead zones, landslide-prone stretches, plus vetted drivers, no night driving on mountain roads, and a 24×7 duty line during your trip. We tell the truth about roads, weather and comfort, and build a buffer day into hill itineraries.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>Do foreign nationals need a permit?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">Some states require a Protected Area Permit for foreign nationals, and Indian citizens need an Inner Line Permit for areas such as Arunachal Pradesh. Rules vary by state and nationality and change over time, so we maintain a permits desk that handles it for you and confirms your permit position in writing before you travel.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>How do I get to Northeast India?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">Most journeys begin at Guwahati (GAU), the region's main airport, well connected to Delhi, Kolkata and Mumbai. From there we arrange every transfer and internal leg, you never have to piece the logistics together yourself.</div>
            </div>
          </div>
          <div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>What does a journey cost?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">Custom domestic journeys start around ₹9,000–₹18,000 per person per night, all-inclusive. Custom international journeys are USD 180–350 per person per night, including permits and a naturalist or cultural lead. Destination day trips start around ₹2,500. We don't discount, we protect price by adding value and certainty.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>How do payments and deposits work?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">You reserve with a deposit, never a full prepayment to a stranger. We quote in your currency, accept international cards and bank transfers, and give you a clear deposit and refund schedule with a named person you can reach.</div>
            </div>
            <div className="faq-item [border-bottom:1px_solid_var(--line)] [cursor:pointer]">
              <button type="button" className="faq-q items-center justify-between [color:var(--green-deep)] [font-size:1.02rem] [font-weight:600] [gap:1rem] text-left [background:transparent] [border:0px] [color:inherit] [cursor:pointer] [font:inherit] [padding:0px] [width:100%]" aria-expanded="false" onClick={toggleFaq}>Is solo and solo-female travel welcome?<span className="ind flex-none" /></button>
              <div className="faq-a [color:var(--ink-soft)] [overflow:hidden] [transition:max-height_0.35s]">Yes. Small group sizes, vetted hosts and guides, and a duty line make our journeys well suited to solo and solo-female travellers. We're glad to connect you with past guests before you book.</div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: "2.6rem" }}>
          <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionYourJourneyIntoThe() {
  return (
    <section className="plan [color:var(--ink)]" id="contact">
      <div className="wrap">
        <div className="plan-grid items-center gap-[clamp(30px,5vw,70px)]">
          <div>
            <span className="eyebrow items-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Let's begin</span>
            <h2>Your journey into the Northeast starts with <span className="serif-i [color:var(--gold-text)]">one conversation.</span></h2>
            <p>Tell us roughly what you're imagining. We'll come back with ideas, honest pricing, and a preview of what it could look like, no obligation.</p>
            <div className="plan-ctas flex-wrap gap-[0.8rem] [@media(max-width:640px)]:items-center [@media(max-width:640px)]:flex-col">
              <a className="btn btn-gold items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:640px)]:[max-width:min(340px,calc(100%_-_2_*_var(--gutter)))] [@media(max-width:640px)]:[width:100%]" href="/plan">Plan a custom trip</a>
              <a className="btn btn-ghost-light items-center [cursor:pointer] [font-family:inherit] [font-weight:600] [transition:0.22s] [@media(max-width:340px)]:text-center [@media(max-width:640px)]:[max-width:min(340px,calc(100%_-_2_*_var(--gutter)))] [@media(max-width:640px)]:[width:100%]" href="https://wa.me/919954065459?text=Hi%20Northnest%2C%20I'd%20like%20to%20plan%20a%20trip%20to%20Northeast%20India." rel="noopener noreferrer" target="_blank">Message on WhatsApp</a>
            </div>
          </div>
          <div className="magnet [backdrop-filter:blur(6px)] [background:rgba(230,221,201,0.86)] [border:1px_solid_var(--line)] [border-radius:var(--radius-lg)] [box-shadow:var(--shadow-soft)]">
            <span className="eyebrow items-center uppercase [color:var(--gold-text)] [font-weight:600] [gap:0.5rem] [letter-spacing:0.18em]">Free guide</span>
            <h3>The Northeast India trip-planning guide</h3>
            <p>Request the trip-planning guide, covering seasons, permits and gateways. Northnest can follow up when it is available.</p>
            <ImportedGuideRequest showName />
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
