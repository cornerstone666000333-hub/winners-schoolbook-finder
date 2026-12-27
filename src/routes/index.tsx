import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";
import flightCSS from "../styles/imported-flight.css?raw";
import atlas from "../assets/winners-book-cover-atlas.asset.json";
import { canRunBookFlight } from "../lib/book-flight";
import catalogueManifest from "../../public/catalogue-data/manifest.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Winners Bookshop, Kampala | School books, novels and stationery online" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Winners Bookshop, Kampala | School books, novels and stationery online" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const [monkeyPaused, setMonkeyPaused] = useState(false);
  useEffect(() => {
    const monkey = menuRoot0.current?.querySelector<HTMLElement>("#mk");
    if (!monkey) return;
    // Match the original threshold; no animation timer or per-frame React renders.
    const update = () => { monkey.classList.toggle("up", window.scrollY > 40); };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const coversRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const band = coversRef.current;
    const topRow = band?.querySelector<HTMLElement>("#d0");
    const bottomRow = band?.querySelector<HTMLElement>("#d1");
    if (!band || !topRow || !bottomRow) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        topRow.style.transform = "none";
        bottomRow.style.transform = "none";
        return;
      }
      const rect = band.getBoundingClientRect();
      const distance = window.innerHeight - rect.top;
      // Original site's opposing, scroll-linked cover movement.
      if (distance > -200 && rect.bottom > -200) {
        topRow.style.transform = `translateX(${-distance * 0.55}px)`;
        bottomRow.style.transform = `translateX(${distance * 0.55}px)`;
      }
    };
    const onScroll = () => {
      if (!reducedMotion.matches && !frame) frame = window.requestAnimationFrame(update);
    };
    // Transformed rows can keep native lazy loading from seeing incoming covers.
    // Load both rows as the band approaches, not on the initial page view.
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      band.querySelectorAll<HTMLImageElement>("img").forEach(image => { image.loading = "eager"; });
      observer.disconnect();
    }, { rootMargin: "600px" });
    observer.observe(band);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!openMenu0) return;
    (menuRoot1.current?.querySelector("#bx") as HTMLButtonElement | null)?.focus();
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpenMenu0(null); (menuRoot0.current?.querySelector("#bagb") as HTMLButtonElement | null)?.focus(); } };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{scanListCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="sr overflow-hidden w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <div className="bar bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) text-[14px]">
        <div className="in items-center gap-[16px] justify-between mx-auto max-w-[1320px] min-h-[38px]">
          <span className="dl overflow-hidden text-ellipsis whitespace-nowrap">Free delivery from UGX 250,000</span>
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="sr overflow-hidden w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-Jqzl3-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
        </div>
      </div>
      <header className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.1)_0px_1px] sticky top-0 z-30 [view-transition-name:hd]" ref={node => { menuRoot0.current = node; }}>
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px]">
          <a className="min-h-[44px]" aria-label="Winners Bookshop, home" href="/">
            <img src="/site-assets/77487c265a6a010d.png" alt="Winners Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <Link className="cam" to="/list" aria-label="Scan a school list with your camera"><svg viewBox="0 0 48 40" aria-hidden="true"><path d="M17 5h14l4 6h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3h8z" fill="currentColor"></path><circle cx="24" cy="23" r="8" fill="var(--y)"></circle></svg><span>Scan list</span></Link>
            <Link id="mk" className={monkeyPaused ? "paused" : ""} to="/list" aria-label="Snap your school list, no typing"><svg viewBox="0 0 104 168" aria-hidden="true"><g className="mky"><path d="M52 58C40 48 42 30 52 24s14-20 2-22-15 10-6 13" fill="none" stroke="#9A5A33" strokeWidth="5.500" strokeLinecap="round"></path><path d="M44 58q-13-6-14 6M60 58q13-6 14 6" fill="none" stroke="#9A5A33" strokeWidth="7" strokeLinecap="round"></path><circle cx="30" cy="66" r="4.500" fill="#FFD9B0"></circle><circle cx="74" cy="66" r="4.500" fill="#FFD9B0"></circle><rect x="38" y="52" width="28" height="33" rx="13" fill="#9A5A33"></rect><path d="M38 62h28v12a11 11 0 0 1-11 11h-6a11 11 0 0 1-11-11z" fill="#5148E0"></path><path d="M40 78Q20 92 24 122M64 78q20 14 16 44" fill="none" stroke="#9A5A33" strokeWidth="6.500" strokeLinecap="round"></path><g transform="translate(52 98) rotate(180)"><g className="hdm"><circle cx="-17" cy="0" r="7" fill="#9A5A33"></circle><circle cx="17" cy="0" r="7" fill="#9A5A33"></circle><circle cx="-17" cy="0" r="3.6" fill="#FFD9B0"></circle><circle cx="17" cy="0" r="3.6" fill="#FFD9B0"></circle><path d="M0-18c11 0 18 8 18 18S11 18 0 18-18 10-18 0-11-18 0-18z" fill="#9A5A33"></path><path d="M0-7c3-5 13-4 13 4 0 3-1.500 5-2.500 6C12 12 6 16 0 16S-12 12-10.500 3C-11.500 2-13 0-13-3c0-8 10-9 13-4z" fill="#FFD9B0"></path><g className="ey" fill="#0B1F4B"><circle cx="-5.500" cy="-2" r="2.500"></circle><circle cx="5.500" cy="-2" r="2.500"></circle></g><path d="M-6.500 6.500q6.500 7.500 13 0z" fill="#E3173E" stroke="#0B1F4B" strokeWidth="1.300" strokeLinejoin="round"></path><path d="M-1.500 3h3" stroke="#6E3B1F" strokeWidth="1.800" strokeLinecap="round"></path><path d="M-3-17q1-7 5-6-2 2 0 6" fill="#9A5A33"></path></g></g></g><path className="str" d="M52 46v76" stroke="#0B1F4B" strokeWidth="2"></path><g><rect x="3" y="120" width="98" height="44" rx="9" fill="#FFC629" stroke="#0B1F4B" strokeWidth="2.500"></rect><text x="52" y="139" textAnchor="middle">Snap your list</text><text x="52" y="155" textAnchor="middle" className="t2">No typing</text></g><g className="mky" fill="#FFD9B0"><circle cx="24" cy="122" r="5"></circle><circle cx="80" cy="122" r="5"></circle></g></svg></Link>
            <button id="mk-pause" type="button" onClick={() => setMonkeyPaused(paused => !paused)} aria-label={monkeyPaused ? "Play monkey animation" : "Pause monkey animation"}>{monkeyPaused ? "▶" : "Ⅱ"}</button>
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
          <button className="flex-none h-[48px]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} id="bagb" type="button" aria-haspopup="dialog" aria-controls="bag">Bag<span className="cnt bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) text-[14px] h-[25px] py-0 px-[6px] place-items-center" id="cnt">0</span></button>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto [scrollbar-width:none]">
            <a className="flex-none font-medium" href="/list">School list</a>
            <Link className="flex-none font-medium" to="/shop/nursery" search={{ page: 1 }}>Nursery</Link>
            <Link className="flex-none font-medium" to="/shop/primary" search={{ page: 1 }}>Primary</Link>
            <Link className="flex-none font-medium" to="/shop/secondary" search={{ page: 1 }}>Secondary, O level</Link>
            <Link className="flex-none font-medium" to="/shop/alevel" search={{ page: 1 }}>A level</Link>
            <Link className="flex-none font-medium" to="/shop/university" search={{ page: 1 }}>University and law</Link>
            <Link className="flex-none font-medium" to="/shop/stories" search={{ page: 1 }}>Stories and novels</Link>
            <Link className="flex-none font-medium" to="/shop/reference" search={{ page: 1 }}>Dictionaries and atlases</Link>
            <Link className="flex-none font-medium" to="/shop/stationery" search={{ page: 1 }}>Stationery and more</Link>
            <Link className="flex-none font-medium" to="/shop/faith" search={{ page: 1 }}>Bibles and faith</Link>
            <Link className="flex-none font-medium" to="/shop/more" search={{ page: 1 }}>More finds</Link>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionWINNERSstartHere />
        <ImportedSectionWhichClassAreYou />
        <ImportedSectionJustIn />
        <ImportedSectionOneBagTheWhole />
        <ImportedSectionWalkTheShelves />
        <div ref={coversRef} data-testid="book-cover-band" className="dr bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--r) gap-[18px] overflow-clip py-[34px]" aria-hidden="true">
          <div className="gap-[18px] w-max will-change-transform" id="d0">
            <img src="/site-assets/72f6cceebcdadfa4.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/7cfce2a3821779d2.avif" alt="" loading="lazy" width="170" height="209" />
            <img src="/site-assets/d71e7445d91457b1.avif" alt="" loading="lazy" width="139" height="220" />
            <img src="/site-assets/56c2da79add718a2.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/dc4750b06c0f89d6.avif" alt="" loading="lazy" width="149" height="220" />
            <img src="/site-assets/8cf2337806c5f719.avif" alt="" loading="lazy" width="148" height="220" />
            <img src="/site-assets/99dc444e77584f2a.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/0e25b0447d7ded25.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/40b67b3cb3cb5a6c.avif" alt="" loading="lazy" width="154" height="220" />
            <img src="/site-assets/634a53f429c050fe.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/e1c1226882595175.avif" alt="" loading="lazy" width="153" height="220" />
            <img src="/site-assets/de07a9aa3d14256f.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/d241cf2135d92833.avif" alt="" loading="lazy" width="169" height="220" />
            <img src="/site-assets/daf2a03e9af51731.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/dc6b9430ef6312ff.avif" alt="" loading="lazy" width="170" height="209" />
            <img src="/site-assets/941df58061c2e1ae.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/ecd495b43b9ba9e1.avif" alt="" loading="lazy" width="159" height="220" />
            <img src="/site-assets/d081bde7b52ccc0d.avif" alt="" loading="lazy" width="147" height="220" />
            <img src="/site-assets/b82759fed04fabbd.avif" alt="" loading="lazy" width="155" height="219" />
            <img src="/site-assets/72f6cceebcdadfa4.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/e1e66160ab071838.avif" alt="" loading="lazy" width="165" height="220" />
            <img src="/site-assets/561cd8d0f67128b3.avif" alt="" loading="lazy" width="142" height="220" />
          </div>
          <div className="gap-[18px] ml-[-1000px] w-max will-change-transform" id="d1">
            <img src="/site-assets/758d6553fd35045f.avif" alt="" loading="lazy" width="142" height="220" />
            <img src="/site-assets/c57d6b6e0d52dcb5.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/6593c6fa656e3993.avif" alt="" loading="lazy" width="138" height="220" />
            <img src="/site-assets/16ccd587e7599d4a.avif" alt="" loading="lazy" width="142" height="220" />
            <img src="/site-assets/183d1c75cd95cc75.avif" alt="" loading="lazy" width="154" height="220" />
            <img src="/site-assets/3b05e8b0d2c7b0a6.avif" alt="" loading="lazy" width="132" height="220" />
            <img src="/site-assets/c03c463e9f0efee6.avif" alt="" loading="lazy" width="161" height="220" />
            <img src="/site-assets/0d77685ab554e534.avif" alt="" loading="lazy" width="148" height="220" />
            <img src="/site-assets/fca01298263f40e7.avif" alt="" loading="lazy" width="157" height="220" />
            <img src="/site-assets/1fd171fabf247c4b.avif" alt="" loading="lazy" width="141" height="220" />
            <img src="/site-assets/73fc258e61ccfc9f.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/e26ac08790a999a2.avif" alt="" loading="lazy" width="170" height="214" />
            <img src="/site-assets/8884ecb357257074.avif" alt="" loading="lazy" width="155" height="220" />
            <img src="/site-assets/f79389c5204ff75a.avif" alt="" loading="lazy" width="141" height="220" />
            <img src="/site-assets/1873af6995c811f3.avif" alt="" loading="lazy" width="170" height="213" />
            <img src="/site-assets/2091646905d22500.avif" alt="" loading="lazy" width="149" height="220" />
            <img src="/site-assets/49077757ffffd3cd.avif" alt="" loading="lazy" width="166" height="220" />
            <img src="/site-assets/2c6c4fb4ddbec63d.avif" alt="" loading="lazy" width="170" height="170" />
            <img src="/site-assets/22417b95dc7f0e0a.avif" alt="" loading="lazy" width="160" height="220" />
            <img src="/site-assets/6593c6fa656e3993.avif" alt="" loading="lazy" width="138" height="220" />
            <img src="/site-assets/638d3e6fe5ef3c11.avif" alt="" loading="lazy" width="170" height="127" />
            <img src="/site-assets/b82759fed04fabbd.avif" alt="" loading="lazy" width="155" height="219" />
          </div>
        </div>
        <ImportedSectionFromNewTaxiPark />
        <section className="sec in mx-auto max-w-[1320px]">
          <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
            <h2>Before you ask</h2>
            <a className="font-semibold min-h-[44px]" href="/help">All help</a>
          </div>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you deliver?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. Checkout covers Uganda, Kenya, Tanzania, Rwanda and Burundi. For anywhere else, send your list on WhatsApp and we will quote you.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">What if I cannot find an item?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Send us the name on WhatsApp 0701 575 379. We check, tell you the price, and arrange delivery or pickup once you agree.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you have revision guides and past papers?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes, for PLE, UCE and UACE. Tell us the level, subject and years you need.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Do you sell novels and African literature?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes, by African and international authors, along with readers in many Ugandan languages.</p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold gap-[16px] justify-between list-none py-[18px] px-0">Can I collect from the shop?</summary>
            <p className="mt-0 mr-0 mb-[20px] ml-0 max-w-[68ch]">Yes. We are at Shop 692, Ground Floor, Freeman Hyper Supermarket, New Taxi Park, downtown Kampala.</p>
          </details>
        </section>
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] z-25 [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Winners%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="603">
        <div className="dw">
          <div className="dh">
            <h2 id="bh">Your bag</h2>
            <button className="btn w" onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); (menuRoot0.current?.querySelector("#bagb") as HTMLButtonElement | null)?.focus(); }} id="bx" type="button">Close</button>
          </div>
          <div id="bl">
            <p style={{ fontSize: "18px", margin: "26px 0px" }}>Nothing in here yet. Tap Add on anything and it flies in.</p>
          </div>
          <div className="df">
            <div className="fd" id="fd" />
            <div className="tt">
              <span>Total</span>
              <span id="tot" data-p="0">UGX 0</span>
            </div>
            <button className="btn r" id="pay" type="button" hidden>Checkout</button>
            <a className="btn wa" hidden href="https://wa.me/256701575379?text=Hello%20Winners%20Bookshop%2C%20I%20would%20like%20to%20order%3A%0A" id="ord">Order on WhatsApp</a>
          </div>
        </div>
      </dialog>
      <div className="sr overflow-hidden w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedHeroHeading({ flying }: { flying: boolean }) {
  return <>
        <h1 className="text-[clamp(34px,5.4vw,60px)]" aria-label="Winners start here.">
          <span className="wn items-end gap-[clamp(3px,0.5vw,8px)] h-[clamp(118px,min(19vw,22vh),250px)] justify-center max-w-full px-[clamp(4px,1.4vw,22px)] w-max" aria-hidden="true">
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "0", "--h": "100%", "--c": "var(--v)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">W</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "1", "--h": "86%", "--c": "var(--r)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">I</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "2", "--h": "95%", "--c": "var(--n)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">N</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "3", "--h": "82%", "--c": "var(--p)", "--t": "var(--n)" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">N</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "4", "--h": "98%", "--c": "#087A5B", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">E</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic place-items-center" style={{ "--i": "5", "--h": "88%", "--c": "var(--v)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">R</b>
            </i>
            <i className="[box-shadow:rgba(255,255,255,0.467)_8px_0px_10px_-8px_inset,rgba(0,0,0,0.467)_-10px_0px_12px_-9px_inset] not-italic ml-[clamp(5px,0.9vw,14px)] place-items-center" style={{ "--i": "6", "--h": "94%", "--c": "var(--r)", "--t": "#fff" } as CSSProperties}>
              <b className="text-[clamp(38px,min(9.2vw,11vh),124px)] font-black tracking-[-0.03em] leading-none">S</b>
            </i>
          </span>
          <span className="sh text-[clamp(38px,min(7vw,7.6vh),88px)] tracking-[-0.04em] leading-none mt-[clamp(8px,1.4vh,16px)]" aria-hidden="true">start here.</span>
        </h1>
        <p className="text-[clamp(16px,1.5vw,19px)] mt-[14px] mr-auto mb-0 ml-auto max-w-[72ch] text-balance">East Africa’s school bookshop. {catalogueManifest.total.toLocaleString("en-UG")} books and supplies, delivered to your door.</p>
        <div className="go gap-[12px] justify-center mt-[22px]">
          <a className="btn [@media(max-width:680px)]:flex-auto [@media(max-width:680px)]:whitespace-nowrap" href="#class">Pick your class</a>
          <a className="btn w [@media(max-width:680px)]:flex-auto [@media(max-width:680px)]:whitespace-nowrap" href="/list">Snap your school list</a>
        </div>
        <div className="tip mt-[14px] mr-0 mb-[-22px] ml-0 relative z-3">
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--r) text-[18px] font-semibold py-[9px] px-[20px]">{flying ? "Scroll, and watch it open" : "Tap a book to see its price"}</span>
        </div>

  </>;
}

function ImportedSectionWINNERSstartHere() {
  const [openBook, setOpenBook] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const flightRef = useRef<HTMLElement | null>(null);
  const controller = useRef<{ start(): void; setPaused(value: boolean): void; dispose(): void } | null>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const section = flightRef.current;
    if (!hero || !section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
    const allowed = canRunBookFlight({ reducedMotion: motion.matches, saveData: device.connection?.saveData ?? false, effectiveType: device.connection?.effectiveType ?? "", deviceMemory: device.deviceMemory ?? null });
    if (!allowed) return;
    let cancelled = false;
    let removeScroll = () => {};
    const entrances = [...hero.querySelectorAll<HTMLElement>(".bk")].filter(book => book.offsetWidth > 0).map((book, index) => {
      const tilt = (index % 2 ? 1 : -1) * (9 + index % 3 * 5);
      const turn = "rotateY(24deg)";
      return book.animate([
        { transform: `translateY(-120vh) rotate(${tilt * 2}deg) ${turn}`, easing: "cubic-bezier(.5,0,.9,.6)" },
        { transform: `translateY(0) rotate(${tilt * .35}deg) ${turn}`, offset: .5, easing: "ease-out" },
        { transform: `translateY(-52px) rotate(${-tilt * .3}deg) ${turn}`, offset: .68, easing: "ease-in" },
        { transform: `translateY(0) rotate(${tilt * .12}deg) ${turn}`, offset: .84, easing: "ease-out" },
        { transform: `translateY(-9px) ${turn}`, offset: .92, easing: "ease-in" }, { transform: turn },
      ], { duration: 1250, delay: 120 + index * 130, fill: "backwards" });
    });
    const move = (event: PointerEvent) => hero.querySelector<HTMLElement>("#shelf")?.style.setProperty("--mx", (event.clientX / window.innerWidth * 2 - 1).toFixed(2));
    hero.addEventListener("pointermove", move);
    const disable = () => {
      cancelled = true;
      entrances.forEach(animation => animation.cancel());
      controller.current?.dispose(); controller.current = null;
      setActive(false);
    };
    motion.addEventListener("change", disable);
    const lost = () => { if (!cancelled) disable(); };
    section.querySelector("canvas")?.addEventListener("webglcontextlost", lost);
    void (async () => {
      try {
        const flightPath = "/animations/winners-flight.js";
        const wallPath = "/animations/winners-wall.js";
        const [renderer, wall] = await Promise.all([import(/* @vite-ignore */ flightPath), import(/* @vite-ignore */ wallPath)]);
        if (cancelled) return;
        const scene = await renderer.flight(section, wall.default, atlas.url);
        if (cancelled) { scene.dispose(); return; }
        controller.current = scene;
        // Do not jump back to the top if someone starts browsing before loading finishes.
        if (window.scrollY < 40) setActive(true);
        else {
          const backToTop = () => { if (!cancelled && window.scrollY < 40) { setActive(true); window.removeEventListener("scroll", backToTop); } };
          window.addEventListener("scroll", backToTop, { passive: true });
          removeScroll = () => window.removeEventListener("scroll", backToTop);
        }
      } catch { /* Texture or WebGL unavailable: keep the working shelf. */ }
    })();
    return () => {
      cancelled = true; removeScroll();
      entrances.forEach(animation => animation.cancel());
      hero.removeEventListener("pointermove", move);
      motion.removeEventListener("change", disable);
      section.querySelector("canvas")?.removeEventListener("webglcontextlost", lost);
      controller.current?.dispose(); controller.current = null;
    };
  }, []);
  useEffect(() => { if (active) controller.current?.start(); }, [active]);
  useEffect(() => { controller.current?.setPaused(paused); }, [paused]);
  return (
    <>
    <style>{flightCSS}</style>
    <section ref={heroRef} data-flight-active={active} className="hero bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) overflow-clip relative">
      <div className="in mx-auto max-w-[1320px] text-center">
        <ImportedHeroHeading flying={false} />
        <div className="items-end gap-[clamp(12px,1.9vw,26px)] justify-center [perspective:1500px]" id="shelf">
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open'} onClick={() => setOpenBook(open => open === 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open' ? null : 'MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open')} aria-label="MK Junior Literacy Pupil’s Book 1 by Kakembo Lucy, UGX 18,500. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Junior Literacy Pupil’s Book 1<b className="text-[15px] mt-auto">UGX 18,500</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/d246214720b11914.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open'} onClick={() => setOpenBook(open => open === 'MK Primary English Pupil’s Book 5, UGX 24,500. Open' ? null : 'MK Primary English Pupil’s Book 5, UGX 24,500. Open')} aria-label="MK Primary English Pupil’s Book 5, UGX 24,500. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Primary English Pupil’s Book 5<b className="text-[15px] mt-auto">UGX 24,500</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/a02068bb7d7bb7d9.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open'} onClick={() => setOpenBook(open => open === 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open' ? null : 'Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open')} aria-label="Cambridge Advanced Learner’s Dictionary, UGX 65,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Cambridge Advanced Learner’s Dictionary<b className="text-[15px] mt-auto">UGX 65,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/80aafe8009c9f83f.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Kobta junior workbook english - P2, UGX 16,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Kobta junior workbook english - P2, UGX 16,000. Open'} onClick={() => setOpenBook(open => open === 'Kobta junior workbook english - P2, UGX 16,000. Open' ? null : 'Kobta junior workbook english - P2, UGX 16,000. Open')} aria-label="Kobta junior workbook english - P2, UGX 16,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Kobta junior workbook english - P2<b className="text-[15px] mt-auto">UGX 16,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/abb9fa0ff082d47c.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Longman Active Study Dictionary, UGX 55,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Longman Active Study Dictionary, UGX 55,000. Open'} onClick={() => setOpenBook(open => open === 'Longman Active Study Dictionary, UGX 55,000. Open' ? null : 'Longman Active Study Dictionary, UGX 55,000. Open')} aria-label="Longman Active Study Dictionary, UGX 55,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Longman Active Study Dictionary<b className="text-[15px] mt-auto">UGX 55,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/0d9b0dbc6c7b0f4d.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open'} onClick={() => setOpenBook(open => open === 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open' ? null : 'MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open')} aria-label="MK Integrated Primary Science Pupil’s Book 4 by MK Primary Science Panel, UGX 27,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Integrated Primary Science Pupil’s Book 4<b className="text-[15px] mt-auto">UGX 27,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/f54a2006990c868c.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open'} onClick={() => setOpenBook(open => open === 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open' ? null : 'Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open')} aria-label="Longhorn Integrated Science Pupil’s Book 6, UGX 25,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">Longhorn Integrated Science Pupil’s Book 6<b className="text-[15px] mt-auto">UGX 25,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/93648d45a78c21fa.avif\")" }} />
          </button>
          <button className={"bk aspect-[0.74/1] flex-none relative" + (openBook === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open' ? " open" : "")} type="button" aria-expanded={openBook === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open'} onClick={() => setOpenBook(open => open === 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open' ? null : 'MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open')} aria-label="MK Primary Mathematics Pupil’s Book 6 (Competence Based), UGX 27,000. Open">
            <span className="pg bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(0,0,0,0.333)_9px_0px_10px_-8px_inset] flex-col text-[13px] leading-tight pt-[12px] pr-[8px] pb-[10px] pl-[16px] text-left">MK Primary Mathematics Pupil’s Book 6 (Competence Based)<b className="text-[15px] mt-auto">UGX 27,000</b><i className="not-italic font-semibold py-[8px] px-0 text-center">Add to bag</i></span>
            <span className="sp bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) w-[26px] [filter:brightness(0.8)]" />
            <span className="cvr [box-shadow:rgba(0,0,0,0.4)_5px_0px_6px_-4px_inset]" style={{ backgroundImage: "url(\"/site-assets/9560e6cdddff8e02.avif\")" }} />
          </button>
        </div>
      </div>
      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) [box-shadow:rgb(122,114,240)_0px_-6px_inset] h-[26px] relative z-1" />
    </section>
    <section ref={flightRef} id="fl3" className={active ? "fl3 go3" : "fl3"} aria-label="The shop in one book">
      <div className="fp">
        <div className="fc fc1" id="fc1"><div className="in mx-auto max-w-[1320px] text-center"><ImportedHeroHeading flying /></div></div>
        <canvas aria-hidden="true" />
        <div className="fc fc2"><h2>and the whole shop flies out</h2></div>
        <div className="fc fc3"><div className="fcb"><h2>Tap any cover to buy it</h2><div><Link className="btn" to="/shop">See all books</Link><Link className="btn l" to="/list">Snap your school list</Link></div></div></div>
        <span className="ft" hidden />
        {active && <button className="flight-control" type="button" onClick={() => setPaused(value => !value)}>{paused ? "Play animation" : "Pause animation"}</button>}
      </div>
    </section>
    </>
  );
}

function ImportedSectionWhichClassAreYou() {
  return (
    <section className="sec in mx-auto max-w-[1320px]" id="class">
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
        <h2>Which class are you buying for?</h2>
        <Link className="font-semibold min-h-[44px]" to="/shop" search={{ page: 1 }}>Browse everything</Link>
      </div>
      <div className="lad items-end [@media(max-width:760px)]:grid-cols-[repeat(5,1fr)]">
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "0", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Baby", page: 1 }}>Baby</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "1", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Middle", page: 1 }}>Middle</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "2", "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ class: "Top", page: 1 }}>Top</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "3", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P1", page: 1 }}>P1</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "4", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P2", page: 1 }}>P2</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "5", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P3", page: 1 }}>P3</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "6", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P4", page: 1 }}>P4</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "7", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P5", page: 1 }}>P5</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "8", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P6", page: 1 }}>P6</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "9", "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ class: "P7", page: 1 }}>P7</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "10", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S1", page: 1 }}>S1</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "11", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S2", page: 1 }}>S2</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "12", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S3", page: 1 }}>S3</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "13", "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ class: "S4", page: 1 }}>S4</Link>
        <Link className="flex-1 flex-col font-extrabold tracking-[-0.03em]" style={{ "--k": "14", "--c": "#0B1F4B", "--t": "#fff" } as CSSProperties} to="/shop/alevel" search={{ page: 1 }}>S5–6</Link>
      </div>
      <div className="lk flex-wrap font-medium gap-y-[8px] gap-x-[24px] mt-[18px]">
        <Link to="/shop/nursery" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#FFC629" } as CSSProperties} />Nursery</Link>
        <Link to="/shop/primary" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#5148E0" } as CSSProperties} />Primary</Link>
        <Link to="/shop/secondary" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#E3173E" } as CSSProperties} />Secondary, O level</Link>
        <Link to="/shop/alevel" search={{ page: 1 }}><i className="mr-[8px] [vertical-align:-1px]" style={{ "--c": "#0B1F4B" } as CSSProperties} />A level</Link>
      </div>
    </section>
  );
}

function ImportedSectionJustIn() {
  return (
    <section className="in mx-auto max-w-[1320px]" style={{ paddingBottom: "clamp(40px, 6vw, 80px)", overflow: "clip" }}>
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between" style={{ marginBottom: "0px" }}>
        <h2>Just in</h2>
        <Link className="font-semibold min-h-[44px]" to="/shop/stationery" search={{ page: 1 }}>More stationery</Link>
      </div>
      <div className="rail gap-[26px] grid-flow-col mx-[calc(var(--in)*-1)] overflow-x-auto pt-[18px] pr-(--in) pb-[24px] pl-(--in) [grid-auto-columns:minmax(168px,210px)] [scroll-snap-type:x_mandatory] [scrollbar-width:thin]" tabIndex={0} aria-label="New arrivals">
        <article className="card flex-col" data-s="arrow-register">
          <a className="cl [perspective:900px]" href="/product-page/arrow-register">
            <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
              <img className="shadow-none max-h-full max-w-full" src="/site-assets/27210b16b34c0190.avif" srcSet="/site-assets/27210b16b34c0190.avif 1x, /site-assets/7728f90452cb1c55.avif 2x" alt="Arrow Register" loading="lazy" decoding="async" />
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Arrow Register</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="4000">UGX 4,000</span>
            <a className="add min-h-[44px]" href="/product-page/arrow-register">Choose</a>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-a128-dough-with-squzer-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-a128-dough-with-squzer-1">
            <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati A128 Dough with Squzer, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati A128 Dough with Squzer</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati A128 Dough with Squzer</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="28000">UGX 28,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati A128 Dough with Squzer to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="nataraj-621-pen-pkt-50pcs-black">
          <a className="cl [perspective:900px]" href="/product-page/nataraj-621-pen-pkt-50pcs-black">
            <span className="cv jk tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Nataraj 621 Pen - PKT (50pcs) - Black, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Nataraj 621 Pen - PKT (50pcs) - Black</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Nataraj</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Nataraj 621 Pen - PKT (50pcs) - Black</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Nataraj 621 Pen - PKT (50pcs) - Black to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s655-dusbin-metal-11-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s655-dusbin-metal-11-1">
            <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati S655 Dusbin Metal 11”, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S655 Dusbin Metal 11”</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S655 Dusbin Metal 11”</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="13000">UGX 13,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S655 Dusbin Metal 11” to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="laser-manuscript-counter-book-a5-pc-4q-1">
          <a className="cl [perspective:900px]" href="/product-page/laser-manuscript-counter-book-a5-pc-4q-1">
            <span className="cv jk j0 tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Laser Manuscript Counter Book A5 – Pc – 4Q, drawn jacket">
              <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Laser Manuscript Counter Book A5 – Pc – 4Q</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Laser</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Laser Manuscript Counter Book A5 – Pc – 4Q</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="7000">UGX 7,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Laser Manuscript Counter Book A5 – Pc – 4Q to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s655-dusbin-metal-13-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s655-dusbin-metal-13-1">
            <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati S655 Dusbin Metal 13”, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S655 Dusbin Metal 13”</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S655 Dusbin Metal 13”</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S655 Dusbin Metal 13” to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="laser-manuscript-counter-book-a5-pc-2q-1">
          <a className="cl [perspective:900px]" href="/product-page/laser-manuscript-counter-book-a5-pc-2q-1">
            <span className="cv jk tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Laser Manuscript Counter Book A5 – Pc – 2Q, drawn jacket">
              <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Laser Manuscript Counter Book A5 – Pc – 2Q</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Laser</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Laser Manuscript Counter Book A5 – Pc – 2Q</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="4000">UGX 4,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Laser Manuscript Counter Book A5 – Pc – 2Q to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="linc-zip-1-mm-ball-pen-red-1x50pcs">
          <a className="cl [perspective:900px]" href="/product-page/linc-zip-1-mm-ball-pen-red-1x50pcs">
            <span className="cv jk j0 tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Linc Zip 1 mm Ball pen Red (1x50pcs), drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Linc Zip 1 mm Ball pen Red (1x50pcs)</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Linc</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Linc Zip 1 mm Ball pen Red (1x50pcs)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="13000">UGX 13,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Linc Zip 1 mm Ball pen Red (1x50pcs) to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s658-pen-stand-metal-mesh-square-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s658-pen-stand-metal-mesh-square-1">
            <span className="cv jk j0 tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Khyati S658 Pen Stand Metal Mesh Square, drawn jacket">
              <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S658 Pen Stand Metal Mesh Square</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S658 Pen Stand Metal Mesh Square</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S658 Pen Stand Metal Mesh Square to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s646-master-s-storke-duster-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s646-master-s-storke-duster-1">
            <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati S646 Master’s Storke Duster, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S646 Master’s Storke Duster</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S646 Master’s Storke Duster</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="2800">UGX 2,800</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S646 Master’s Storke Duster to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s280-clip-board-laminated-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s280-clip-board-laminated-1">
            <span className="cv jk tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati S280 Clip Board Laminated, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S280 Clip Board Laminated</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S280 Clip Board Laminated</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="6000">UGX 6,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S280 Clip Board Laminated to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s620-duster-supreme-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s620-duster-supreme-1">
            <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Khyati S620 Duster Supreme, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S620 Duster Supreme</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S620 Duster Supreme</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="2000">UGX 2,000</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S620 Duster Supreme to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="khyati-s619-duster-white-board-1">
          <a className="cl [perspective:900px]" href="/product-page/khyati-s619-duster-white-board-1">
            <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Khyati S619 Duster White Board, drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">Khyati S619 Duster White Board</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Khyati</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Khyati S619 Duster White Board</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="2500">UGX 2,500</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add Khyati S619 Duster White Board to bag">Add</button>
          </div>
        </article>
        <article className="card flex-col" data-s="nataraj-tidy-up-sharpner-1x20pcs">
          <a className="cl [perspective:900px]" href="/product-page/nataraj-tidy-up-sharpner-1x20pcs">
            <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="NATARAJ Tidy UP SHARPNER (1x20pcs), drawn jacket">
              <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere z-1 [hyphens:auto]">NATARAJ Tidy UP SHARPNER (1x20pcs)</span>
              <span className="jb font-medium leading-[1.2] mt-auto z-1">Nataraj</span>
            </span>
            <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">NATARAJ Tidy UP SHARPNER (1x20pcs)</h3>
          </a>
          <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
            <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="1500">UGX 1,500</span>
            <button className="add min-h-[44px]" type="button" aria-label="Add NATARAJ Tidy UP SHARPNER (1x20pcs) to bag">Add</button>
          </div>
        </article>
      </div>
    </section>
  );
}

function ImportedSectionOneBagTheWhole() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const books = [...section.querySelectorAll<HTMLImageElement>(".sack img")];
    const items = [...section.querySelectorAll<HTMLElement>("ol li")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const offsets = [0.03, -0.01, 0, 0.02];
    const angles = [-9, 6, 12, -5];
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = clamp((64 - rect.top) / (rect.height - window.innerHeight + 64));
      books.forEach((book, index) => {
        const drop = reducedMotion.matches ? 1 : clamp((progress - 0.02 - index * 0.2) / 0.3);
        const eased = drop * drop * (3 - 2 * drop);
        const height = book.parentElement?.clientHeight ?? 0;
        const y = (-(1 - eased) * 0.92 + eased * (offsets[index] ?? 0)) * height + (index % 2 ? 14 : 0);
        const angle = (1 - eased) * (index % 2 ? 38 : -34) + (angles[index] ?? 0);
        book.style.transform = `translate(-50%,${y}px) rotate(${angle}deg)`;
        book.style.opacity = drop > 0 ? "1" : "0";
        items[index]?.style.setProperty("--o", String(clamp((drop - 0.75) / 0.25)));
      });
    };
    const onScroll = () => {
      if (!reducedMotion.matches && !frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);
  return (
    <section ref={sectionRef} className="pk bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--p) relative" id="pk">
      <div className="st items-center h-[calc(-64px_+_100vh)] min-h-[520px] overflow-clip">
        <div className="in items-center mx-auto max-w-[1320px] w-full">
          <div>
            <h2>One bag. The whole list.</h2>
            <ol className="font-semibold list-none p-0 [@media(max-width:760px)]:gap-y-0 [@media(max-width:760px)]:gap-x-[10px] [@media(max-width:760px)]:grid-cols-[1fr_1fr]">
              <li className="items-center gap-[14px] py-[7px] px-0" style={{ "--o": "0" } as CSSProperties} id="p0">
                <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex-none" viewBox="0 0 30 30" aria-hidden="true">
                  <path className="fill-none" d="M5 16l7 7L25 7" />
                </svg>
                <span>The maths book</span>
              </li>
              <li className="items-center gap-[14px] py-[7px] px-0" style={{ "--o": "0" } as CSSProperties} id="p1">
                <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex-none" viewBox="0 0 30 30" aria-hidden="true">
                  <path className="fill-none" d="M5 16l7 7L25 7" />
                </svg>
                <span>The atlas</span>
              </li>
              <li className="items-center gap-[14px] py-[7px] px-0" style={{ "--o": "0" } as CSSProperties} id="p2">
                <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex-none" viewBox="0 0 30 30" aria-hidden="true">
                  <path className="fill-none" d="M5 16l7 7L25 7" />
                </svg>
                <span>The calculator</span>
              </li>
              <li className="items-center gap-[14px] py-[7px] px-0" style={{ "--o": "0" } as CSSProperties} id="p3">
                <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex-none" viewBox="0 0 30 30" aria-hidden="true">
                  <path className="fill-none" d="M5 16l7 7L25 7" />
                </svg>
                <span>The colours</span>
              </li>
            </ol>
            <p style={{ maxWidth: "40ch", margin: "0px 0px 22px" }}>No walking shop to shop. Tick the list once, pay once, and it comes to you together.</p>
            <a className="btn r" style={{ marginTop: "14px" }} href="/list">Start with your list</a>
          </div>
          <div className="sack relative [place-items:end_center]" aria-hidden="true">
            <svg className="bottom-0 h-[72%] max-w-full absolute w-auto" viewBox="0 0 400 420">
              <path d="M140 70C140 10 260 10 260 70" fill="none" stroke="#0B1F4B" strokeWidth="18" strokeLinecap="round" />
              <rect x="52" y="64" width="296" height="340" rx="86" fill="#3a32b4" />
              <ellipse cx="200" cy="128" rx="128" ry="42" fill="#221d7a" />
            </svg>
            <img className="bottom-[34%] max-h-[210px] object-contain absolute will-change-transform z-2 [filter:drop-shadow(rgba(11,31,75,0.333)_0px_14px_12px)]" style={{ left: "36%", transform: "translate(-50%, -552px) rotate(-43deg)", opacity: "0" }} src="/site-assets/6128b83da6752bc1.avif" alt="" loading="lazy" data-site-import-responsive="587" />
            <img className="bottom-[34%] max-h-[210px] object-contain absolute will-change-transform z-2 [filter:drop-shadow(rgba(11,31,75,0.333)_0px_14px_12px)]" style={{ left: "48%", transform: "translate(-50%, -538px) rotate(44deg)", opacity: "0" }} src="/site-assets/7bbbbaa3a6875ef0.avif" alt="" loading="lazy" data-site-import-responsive="588" />
            <img className="bottom-[34%] max-h-[210px] object-contain absolute will-change-transform z-2 [filter:drop-shadow(rgba(11,31,75,0.333)_0px_14px_12px)]" style={{ left: "58%", transform: "translate(-50%, -552px) rotate(-22deg)", opacity: "0" }} src="/site-assets/86353d912c0abdde.avif" alt="" loading="lazy" data-site-import-responsive="589" />
            <img className="bottom-[34%] max-h-[210px] object-contain absolute will-change-transform z-2 [filter:drop-shadow(rgba(11,31,75,0.333)_0px_14px_12px)]" style={{ left: "67%", transform: "translate(-50%, -538px) rotate(33deg)", opacity: "0" }} src="/site-assets/5b5c87e76e79cd01.avif" alt="" loading="lazy" data-site-import-responsive="590" />
            <svg className="f bottom-0 h-[72%] max-w-full absolute w-auto z-3" viewBox="0 0 400 420">
              <path d="M52 150c0-14 6-20 20-18 70 16 186 16 256 0 14-2 20 4 20 18v168c0 52-36 86-86 86H138c-50 0-86-34-86-86z" fill="#5148E0" />
              <path d="M52 196c90 26 206 26 296 0" fill="none" stroke="#3a32b4" strokeWidth="7" />
              <rect x="102" y="232" width="196" height="132" rx="34" fill="#FFC629" />
              <path d="M118 270h164" stroke="#0B1F4B" strokeWidth="7" strokeLinecap="round" />
              <rect x="190" y="262" width="20" height="34" rx="8" fill="#E3173E" />
              <rect x="18" y="236" width="42" height="120" rx="20" fill="#E3173E" />
              <rect x="340" y="236" width="42" height="120" rx="20" fill="#E3173E" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWalkTheShelves() {
  return (
    <section className="sec in mx-auto max-w-[1320px]">
      <div className="hd2 items-end flex-wrap gap-y-[10px] gap-x-[24px] justify-between">
        <h2>Walk the shelves</h2>
      </div>
      <div className="dg gap-[clamp(10px,1.3vw,18px)] grid-cols-12">
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties} to="/shop/nursery" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Nursery</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Baby, Middle and Top Class. {catalogueManifest.collections["department/nursery"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#5148E0", "--t": "#fff" } as CSSProperties} to="/shop/primary" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Primary</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">P1 to P7 and PLE revision. {catalogueManifest.collections["department/primary"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#E3173E", "--t": "#fff" } as CSSProperties} to="/shop/secondary" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Secondary, O level</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">S1 to S4 and UCE. {catalogueManifest.collections["department/secondary"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#0B1F4B", "--t": "#fff" } as CSSProperties} to="/shop/alevel" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">A level</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">S5, S6 and UACE. {catalogueManifest.collections["department/alevel"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#087A5B", "--t": "#fff" } as CSSProperties} to="/shop/university" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">University and law</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Medicine, nursing, law and more. {catalogueManifest.collections["department/university"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FFB8D2", "--t": "#0B1F4B" } as CSSProperties} to="/shop/stories" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Stories and novels</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Readers, novels and plays in many languages. {catalogueManifest.collections["department/stories"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#0E7FA8", "--t": "#fff" } as CSSProperties} to="/shop/reference" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Dictionaries and atlases</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Dictionaries, atlases, maps and globes. {catalogueManifest.collections["department/reference"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#FF7A3D", "--t": "#0B1F4B" } as CSSProperties} to="/shop/stationery" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Stationery and more</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Pens, paper, art, games and office supplies. {catalogueManifest.collections["department/stationery"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#7A2E8E", "--t": "#fff" } as CSSProperties} to="/shop/faith" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">Bibles and faith</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Bibles, Quran and hymn books. {catalogueManifest.collections["department/faith"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
        <Link className="flex-col overflow-hidden" style={{ "--c": "#DCD8FF", "--t": "#0B1F4B" } as CSSProperties} to="/shop/more" search={{ page: 1 }}>
          <b className="font-extrabold tracking-[-0.02em] leading-[1.1] max-w-[12ch] relative z-1">More finds</b>
          <span className="mt-auto z-1 [@media(max-width:760px)]:pr-[20px]">Everything else on the shelves. {catalogueManifest.collections["department/more"].toLocaleString("en-UG")} items</span>
          <i className="items-end gap-[5px]" aria-hidden="true">
            <u />
          </i>
        </Link>
      </div>
    </section>
  );
}

function ImportedSectionFromNewTaxiPark() {
  return (
    <section className="mp sec bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n)">
      <div className="in items-center gap-[clamp(20px,5vw,70px)] mx-auto max-w-[1320px]">
        <div>
          <h2>From New Taxi Park to your door</h2>
          <p style={{ fontSize: "18px", maxWidth: "42ch" }}>UGX 5,000 delivery, and free once your bag reaches UGX 250,000. Checkout covers Uganda, Kenya, Tanzania, Rwanda and Burundi.</p>
          <p style={{ maxWidth: "42ch" }}>Further away? Send your list and we will quote shipping before you pay.</p>
          <a className="btn w" href="https://wa.me/256701575379?text=Hello%20Winners%20Bookshop%2C%20please%20quote%20shipping%20to%3A%20">Ask for a shipping quote</a>
        </div>
        <svg className="h-auto overflow-visible w-full" viewBox="0 0 660 480" role="img" aria-label="Routes from Kampala to Nairobi, Dar es Salaam, Kigali and Bujumbura">
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "3.4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q367.847619047619 43.7316402116402 448.02962962962965,166.24761904761905" } as any)} />
            </circle>
            <circle cx="448.02962962962965" cy="166.24761904761905" r="9" fill="#fff" />
            <text className="fill-white" x="462.02962962962965" y="172.24761904761905">Nairobi</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q482.0603174603175 119.63703703703695 561.0074074074075,397.1428571428571" } as any)} />
            </circle>
            <circle cx="561.0074074074075" cy="397.1428571428571" r="9" fill="#fff" />
            <text className="fill-white" x="451.0074074074075" y="433.1428571428571">Dar es Salaam</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "4.6s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q219.5322751322751 85.20761904761906 137.5703703703703,193.90476190476193" } as any)} />
            </circle>
            <circle cx="137.5703703703703" cy="193.90476190476193" r="9" fill="#fff" />
            <text className="fill-white" x="61.57037037037031" y="199.90476190476193">Kigali</text>
          </g>
          <g>
            <path className="rt fill-none" d="M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" />
            <circle r="8" fill="#FFB8D2">
              <animateMotion {...({ dur: "5.199999999999999s", repeatCount: "indefinite", path: "M253.30370370370363,97.52380952380953 Q218.4391534391534 103.917671957672 105.4222222222222,253.82857142857145" } as any)} />
            </circle>
            <circle cx="105.4222222222222" cy="253.82857142857145" r="9" fill="#fff" />
            <text className="fill-white" x="57.4222222222222" y="287.8285714285714">Bujumbura</text>
          </g>
          <circle cx="253.30370370370363" cy="97.52380952380953" r="17" fill="#E3173E" stroke="#fff" strokeWidth="5" />
          <text className="fill-white" style={{ fontSize: "28px" }} x="209.30370370370363" y="67.52380952380953">Kampala</text>
        </svg>
      </div>
    </section>
  );
}

function ImportedFooterClosedForTheNight() {
  return (
    <footer className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n)">
      <div className="sh2 bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) overflow-clip pt-[46px]" aria-hidden="true">
        <div className="items-end gap-[5px] h-[150px] justify-center">
          <i className="flex-none" style={{ "--w": "20px", "--h": "78px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "115px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "90px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "127px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "102px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "139px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "114px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "89px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "126px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "101px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "138px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "113px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "88px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "125px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "100px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "137px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "112px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "87px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "124px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "99px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "136px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "111px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "86px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "123px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "98px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "135px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "110px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "85px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "122px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "97px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "134px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "109px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "84px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "121px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "96px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "133px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "108px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "83px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "120px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "95px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "132px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "35px", "--h": "107px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "25px", "--h": "82px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "32px", "--h": "119px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "22px", "--h": "94px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "29px", "--h": "131px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "36px", "--h": "106px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "26px", "--h": "81px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "33px", "--h": "118px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "23px", "--h": "93px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "30px", "--h": "130px", "--c": "#E3173E" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "20px", "--h": "105px", "--c": "#fff" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "27px", "--h": "80px", "--c": "#087A5B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "34px", "--h": "117px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "24px", "--h": "92px", "--c": "#FFB8D2" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "31px", "--h": "129px", "--c": "#0B1F4B" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "21px", "--h": "104px", "--c": "#5148E0" } as CSSProperties} />
          <i className="flex-none" style={{ "--w": "28px", "--h": "79px", "--c": "#E3173E" } as CSSProperties} />
        </div>
      </div>
      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) [box-shadow:rgb(122,114,240)_0px_-6px_inset] h-[26px] relative z-1" />
      <div className="in ft gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px]">
        <div>
          <h2 id="now">Closed for the night</h2>
          <p style={{ marginTop: "12px" }} id="nowp"><span className="dot bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) h-[14px] mr-[8px] w-[14px]" style={{ "--c": "#FFB8D2" } as CSSProperties} />Open again at 10 am tomorrow. Leave your list on WhatsApp.</p>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href="https://wa.me/256701575379">WhatsApp 0701 575 379</a>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href="tel:+256772575379">Call 0772 575 379</a>
        </div>
        <div>
          <h3 className="text-[18px]">Find the shop</h3>
          <p>Shop 692, Ground Floor<br />Freeman Hyper Supermarket<br />New Taxi Park, Namirembe Road<br />Downtown Kampala, Uganda</p>
          <a className="btn w mt-[4px] mr-[8px] mb-[8px] ml-0" href={"https://www.google.com/maps/search/?api=1&query=Winners+Bookshop+Freeman+Hyper+Supermarket+Kampala"}>Open the map</a>
        </div>
        <div>
          <h3 className="text-[18px]">Opening hours</h3>
          <div id="hrs">
            <div className="hr gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Monday to Friday</span>
              <span>9 am to 9 pm</span>
            </div>
            <div className="hr t bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) font-semibold gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Saturday</span>
              <span>10 am to 8 pm</span>
            </div>
            <div className="hr gap-[10px] justify-between py-[7px] px-[12px]">
              <span>Sunday</span>
              <span>10 am to 6 pm</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-[18px]">Good to know</h3>
          <ul className="list-none m-0 p-0">
            <li>
              <a href="/help">Help and delivery</a>
            </li>
            <li>
              <a href="/shipping-returns">Shipping and returns</a>
            </li>
            <li>
              <a href="/about">About the shop</a>
            </li>
            <li>
              <a href="/blog">Blog</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="in end text-[14px] mx-auto max-w-[1320px]">Winners’ Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
