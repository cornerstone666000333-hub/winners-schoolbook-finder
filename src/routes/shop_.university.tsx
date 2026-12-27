import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.university.css?raw";

export const Route = createFileRoute("/shop_/university")({
  head: () => ({ meta: [{ title: "University and law | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "University and law | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <div className="bar bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) text-[14px]">
        <div className="in items-center gap-[16px] justify-between mx-auto max-w-[1320px] min-h-[38px] px-(--in)">
          <span className="dl overflow-hidden text-ellipsis whitespace-nowrap">Free delivery from UGX 250,000</span>
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-cZ9A3-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
        </div>
      </div>
      <header className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.1)_0px_1px] sticky top-0 z-30 [view-transition-name:hd]" ref={node => { menuRoot0.current = node; }}>
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px] px-(--in)">
          <a aria-label="Winners Bookshop, home" href="/">
            <img src="/site-assets/77487c265a6a010d.png" alt="Winners Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <Link className="cam" to="/list" aria-label="Scan a school list with your camera"><svg viewBox="0 0 48 40" aria-hidden="true"><path d="M17 5h14l4 6h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3h8z" fill="currentColor"></path><circle cx="24" cy="23" r="8" fill="var(--y)"></circle></svg><span>Scan list</span></Link>
            <Link id="mk" className={monkeyPaused ? "paused" : ""} to="/list" aria-label="Snap your school list, no typing"><svg viewBox="0 0 104 168" aria-hidden="true"><g className="mky"><path d="M52 58C40 48 42 30 52 24s14-20 2-22-15 10-6 13" fill="none" stroke="#9A5A33" strokeWidth="5.500" strokeLinecap="round"></path><path d="M44 58q-13-6-14 6M60 58q13-6 14 6" fill="none" stroke="#9A5A33" strokeWidth="7" strokeLinecap="round"></path><circle cx="30" cy="66" r="4.500" fill="#FFD9B0"></circle><circle cx="74" cy="66" r="4.500" fill="#FFD9B0"></circle><rect x="38" y="52" width="28" height="33" rx="13" fill="#9A5A33"></rect><path d="M38 62h28v12a11 11 0 0 1-11 11h-6a11 11 0 0 1-11-11z" fill="#5148E0"></path><path d="M40 78Q20 92 24 122M64 78q20 14 16 44" fill="none" stroke="#9A5A33" strokeWidth="6.500" strokeLinecap="round"></path><g transform="translate(52 98) rotate(180)"><g className="hdm"><circle cx="-17" cy="0" r="7" fill="#9A5A33"></circle><circle cx="17" cy="0" r="7" fill="#9A5A33"></circle><circle cx="-17" cy="0" r="3.6" fill="#FFD9B0"></circle><circle cx="17" cy="0" r="3.6" fill="#FFD9B0"></circle><path d="M0-18c11 0 18 8 18 18S11 18 0 18-18 10-18 0-11-18 0-18z" fill="#9A5A33"></path><path d="M0-7c3-5 13-4 13 4 0 3-1.500 5-2.500 6C12 12 6 16 0 16S-12 12-10.500 3C-11.500 2-13 0-13-3c0-8 10-9 13-4z" fill="#FFD9B0"></path><g className="ey" fill="#0B1F4B"><circle cx="-5.500" cy="-2" r="2.500"></circle><circle cx="5.500" cy="-2" r="2.500"></circle></g><path d="M-6.500 6.500q6.500 7.500 13 0z" fill="#E3173E" stroke="#0B1F4B" strokeWidth="1.300" strokeLinejoin="round"></path><path d="M-1.500 3h3" stroke="#6E3B1F" strokeWidth="1.800" strokeLinecap="round"></path><path d="M-3-17q1-7 5-6-2 2 0 6" fill="#9A5A33"></path></g></g></g><path className="str" d="M52 46v76" stroke="#0B1F4B" strokeWidth="2"></path><g><rect x="3" y="120" width="98" height="44" rx="9" fill="#FFC629" stroke="#0B1F4B" strokeWidth="2.500"></rect><text x="52" y="139" textAnchor="middle">Snap your list</text><text x="52" y="155" textAnchor="middle" className="t2">No typing</text></g><g className="mky" fill="#FFD9B0"><circle cx="24" cy="122" r="5"></circle><circle cx="80" cy="122" r="5"></circle></g></svg></Link>
            <button id="mk-pause" type="button" onClick={() => setMonkeyPaused(paused => !paused)} aria-label={monkeyPaused ? "Play monkey animation" : "Pause monkey animation"}>{monkeyPaused ? "▶" : "Ⅱ"}</button>
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
          <button className="flex-none h-[48px]" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} id="bagb" type="button" aria-haspopup="dialog" aria-controls="bag">Bag<span className="cnt bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) text-[14px] h-[25px] ml-[7px] py-0 px-[6px] place-items-center" id="cnt">0</span></button>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto px-(--in) [scrollbar-width:none]">
            <a className="flex-none font-medium" href="/list">School list</a>
            <a className="flex-none font-medium" href="/shop/nursery">Nursery</a>
            <a className="flex-none font-medium" href="/shop/primary">Primary</a>
            <a className="flex-none font-medium" href="/shop/secondary">Secondary, O level</a>
            <a className="flex-none font-medium" href="/shop/alevel">A level</a>
            <a className="flex-none font-medium" aria-current="page" href="#">University and law</a>
            <a className="flex-none font-medium" href="/shop/stories">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionUniversityAndLaw />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]" />
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>751 items</span>
            <label id="bb-customSelect-UKpqf-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="a-comprehensive-textbook-of-midwifery-and-gynecological-nursing">
              <a className="cl [perspective:900px]" href="/product-page/a-comprehensive-textbook-of-midwifery-and-gynecological-nursing">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2641835b2ff27f25.avif" srcSet="/site-assets/2641835b2ff27f25.avif 1x, /site-assets/2641835b2ff27f25.avif 2x" alt="A Comprehensive Textbook of Midwifery and Gynecological Nursing" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Comprehensive Textbook of Midwifery and Gynecological Nursing</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Comprehensive Textbook of Midwifery and Gynecological Nursing to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="essentials-of-research-methodology-and-dissertation-writing">
              <a className="cl [perspective:900px]" href="/product-page/essentials-of-research-methodology-and-dissertation-writing">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d17f2470486909d3.avif" srcSet="/site-assets/d17f2470486909d3.avif 1x, /site-assets/b5578c0bb7695702.avif 2x" alt="Essentials of Research Methodology and Dissertation Writing" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Essentials of Research Methodology and Dissertation Writing</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="50000">UGX 50,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Essentials of Research Methodology and Dissertation Writing to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="source-book-of-ugandas-land-law">
              <a className="cl [perspective:900px]" href="/product-page/source-book-of-ugandas-land-law">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b6f1f667b4009109.avif" srcSet="/site-assets/b6f1f667b4009109.avif 1x, /site-assets/1f9418b0a2793735.avif 2x" alt="Source Book of Ugandas Land Law" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Source Book of Ugandas Land Law</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Source Book of Ugandas Land Law to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="revenue-law-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/revenue-law-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f734dc19ae6f41d3.avif" srcSet="/site-assets/f734dc19ae6f41d3.avif 1x, /site-assets/38b7089b5017374c.avif 2x" alt="Revenue Law in Uganda" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Revenue Law in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Revenue Law in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="learning-and-teaching-nursing">
              <a className="cl [perspective:900px]" href="/product-page/learning-and-teaching-nursing">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/7d361b4af34b2f8a.avif" srcSet="/site-assets/7d361b4af34b2f8a.avif 1x, /site-assets/a0305616e7fcc49c.avif 2x" alt="Learning and Teaching Nursing" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Learning and Teaching Nursing</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="150000">UGX 150,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Learning and Teaching Nursing to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="srb-s-manual-of-surgery">
              <a className="cl [perspective:900px]" href="/product-page/srb-s-manual-of-surgery">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3eb406581809689e.avif" srcSet="/site-assets/3eb406581809689e.avif 1x, /site-assets/6cf6282d079290b9.avif 2x" alt="SRB’s Manual of Surgery" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">SRB’s Manual of Surgery</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="167000">UGX 167,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add SRB’s Manual of Surgery to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="criminology-in-africa">
              <a className="cl [perspective:900px]" href="/product-page/criminology-in-africa">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/931e19da07cbc46a.avif" srcSet="/site-assets/931e19da07cbc46a.avif 1x, /site-assets/9e8d1e21e80a8385.avif 2x" alt="Criminology in Africa" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Criminology in Africa</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Criminology in Africa to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="handbook-on-decentralisation-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/handbook-on-decentralisation-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/28bbd45030171d0c.avif" srcSet="/site-assets/28bbd45030171d0c.avif 1x, /site-assets/37c2335cd28a69de.avif 2x" alt="Handbook on Decentralisation in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Handbook on Decentralisation in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Handbook on Decentralisation in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="textbook-of-oral-pathology">
              <a className="cl [perspective:900px]" href="/product-page/textbook-of-oral-pathology">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c8a901d784424935.avif" srcSet="/site-assets/c8a901d784424935.avif 1x, /site-assets/14319a62a07d8543.avif 2x" alt="Textbook of Oral Pathology" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Textbook of Oral Pathology</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="148000">UGX 148,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Textbook of Oral Pathology to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="maternal-and-neonatal-nursing-care-plans">
              <a className="cl [perspective:900px]" href="/product-page/maternal-and-neonatal-nursing-care-plans">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ab1fe979ca6f4b80.avif" srcSet="/site-assets/ab1fe979ca6f4b80.avif 1x, /site-assets/ab1fe979ca6f4b80.avif 2x" alt="Maternal and Neonatal Nursing Care Plans" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Maternal and Neonatal Nursing Care Plans</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="130000">UGX 130,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Maternal and Neonatal Nursing Care Plans to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="localised-or-localising-democracy">
              <a className="cl [perspective:900px]" href="/product-page/localised-or-localising-democracy">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c0c922528586b0fe.avif" srcSet="/site-assets/c0c922528586b0fe.avif 1x, /site-assets/a8c81d4e8e5e973b.avif 2x" alt="Localised or Localising Democracy" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Localised or Localising Democracy</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="8000">UGX 8,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Localised or Localising Democracy to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="nursing-administration">
              <a className="cl [perspective:900px]" href="/product-page/nursing-administration">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fdb4d20d49904d1c.avif" srcSet="/site-assets/fdb4d20d49904d1c.avif 1x, /site-assets/bcb32439d8cb6890.avif 2x" alt="Nursing Administration" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Nursing Administration</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="78000">UGX 78,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Nursing Administration to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="sociology-for-graduate-nurses">
              <a className="cl [perspective:900px]" href="/product-page/sociology-for-graduate-nurses">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/6e68d08098a5508e.avif" srcSet="/site-assets/6e68d08098a5508e.avif 1x, /site-assets/021c845dca9d9e1c.avif 2x" alt="Sociology for Graduate Nurses" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Sociology for Graduate Nurses</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Sociology for Graduate Nurses to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fighting-corruption-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/fighting-corruption-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/61097e2ef5837a63.avif" srcSet="/site-assets/61097e2ef5837a63.avif 1x, /site-assets/fe06f2de00d30900.avif 2x" alt="Fighting Corruption In Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fighting Corruption In Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Fighting Corruption In Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="srb-s-surgery-for-nurses-1">
              <a className="cl [perspective:900px]" href="/product-page/srb-s-surgery-for-nurses-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/940b923ab39796c4.avif" srcSet="/site-assets/940b923ab39796c4.avif 1x, /site-assets/bddbd75df2d11854.avif 2x" alt="SRB’s Surgery For Nurses" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">SRB’s Surgery For Nurses</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="140000">UGX 140,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add SRB’s Surgery For Nurses to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="company-law-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/company-law-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b88084b1060fd0fe.avif" srcSet="/site-assets/b88084b1060fd0fe.avif 1x, /site-assets/444ce04fbcaf4ff7.avif 2x" alt="Company Law in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Company Law in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Company Law in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-compendium-of-laws-on-banking-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/a-compendium-of-laws-on-banking-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c101d9b85feedf63.avif" srcSet="/site-assets/c101d9b85feedf63.avif 1x, /site-assets/d4fe5998aefc51b3.avif 2x" alt="A Compendium of Laws on Banking in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Compendium of Laws on Banking in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Compendium of Laws on Banking in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="textbook-of-ear-nose-and-throat-diseases">
              <a className="cl [perspective:900px]" href="/product-page/textbook-of-ear-nose-and-throat-diseases">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/934593aab2c58bf7.avif" srcSet="/site-assets/934593aab2c58bf7.avif 1x, /site-assets/64e381ab0e9de7c8.avif 2x" alt="Textbook of Ear Nose and Throat Diseases" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Textbook of Ear Nose and Throat Diseases</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="140000">UGX 140,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Textbook of Ear Nose and Throat Diseases to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-short-textbook-of-medical-microbiology-for-nurses-1">
              <a className="cl [perspective:900px]" href="/product-page/the-short-textbook-of-medical-microbiology-for-nurses-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3496442705c791dd.avif" srcSet="/site-assets/3496442705c791dd.avif 1x, /site-assets/3496442705c791dd.avif 2x" alt="The Short Textbook of Medical Microbiology for Nurses" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Short Textbook of Medical Microbiology for Nurses</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="120000">UGX 120,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Short Textbook of Medical Microbiology for Nurses to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="basic-concepts-of-nursing-procedures">
              <a className="cl [perspective:900px]" href="/product-page/basic-concepts-of-nursing-procedures">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/454510dc26f1ef7c.avif" srcSet="/site-assets/454510dc26f1ef7c.avif 1x, /site-assets/8687edc48b439c94.avif 2x" alt="Basic Concepts of Nursing Procedures" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Basic Concepts of Nursing Procedures</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="55000">UGX 55,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Basic Concepts of Nursing Procedures to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="principles-of-hospital-administration-and-planning-2nd-edition">
              <a className="cl [perspective:900px]" href="/product-page/principles-of-hospital-administration-and-planning-2nd-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/38e3fa92a5599c9d.avif" srcSet="/site-assets/38e3fa92a5599c9d.avif 1x, /site-assets/a7750cca74c3f4c3.avif 2x" alt="Principles of Hospital Administration and Planning 2nd Edition" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Principles of Hospital Administration and Planning 2nd Edition</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="78000">UGX 78,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Principles of Hospital Administration and Planning 2nd Edition to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="nursing-education">
              <a className="cl [perspective:900px]" href="/product-page/nursing-education">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/956982b710879a81.avif" srcSet="/site-assets/956982b710879a81.avif 1x, /site-assets/61fbfafdb439281f.avif 2x" alt="Nursing Education" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Nursing Education</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="50000">UGX 50,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Nursing Education to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="textbook-of-prosthodontics">
              <a className="cl [perspective:900px]" href="/product-page/textbook-of-prosthodontics">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/7b544bdb340d0090.avif" srcSet="/site-assets/7b544bdb340d0090.avif 1x, /site-assets/be95743c40879247.avif 2x" alt="Textbook of Prosthodontics" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Textbook of Prosthodontics</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="55000">UGX 55,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Textbook of Prosthodontics to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="basic-dental-materials">
              <a className="cl [perspective:900px]" href="/product-page/basic-dental-materials">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c3ddcb90f8436a7b.avif" srcSet="/site-assets/c3ddcb90f8436a7b.avif 1x, /site-assets/c3ddcb90f8436a7b.avif 2x" alt="Basic Dental Materials" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Basic Dental Materials</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="130000">UGX 130,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Basic Dental Materials to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="frequently-asked-questions-on-decentralisation-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/frequently-asked-questions-on-decentralisation-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/188375b08b8b297a.avif" srcSet="/site-assets/188375b08b8b297a.avif 1x, /site-assets/de899c77c7bfa4d0.avif 2x" alt="Frequently Asked Questions on Decentralisation in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Frequently Asked Questions on Decentralisation in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="8000">UGX 8,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Frequently Asked Questions on Decentralisation in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="manipal-manual-of-clinical-biochemistry">
              <a className="cl [perspective:900px]" href="/product-page/manipal-manual-of-clinical-biochemistry">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2602fbc29f885cc9.avif" srcSet="/site-assets/2602fbc29f885cc9.avif 1x, /site-assets/d157861ed65f05af.avif 2x" alt="Manipal Manual of Clinical Biochemistry" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Manipal Manual of Clinical Biochemistry</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="170000">UGX 170,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Manipal Manual of Clinical Biochemistry to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="principles-and-practice-of-pedodontics">
              <a className="cl [perspective:900px]" href="/product-page/principles-and-practice-of-pedodontics">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/59633a1a32e2c214.avif" srcSet="/site-assets/59633a1a32e2c214.avif 1x, /site-assets/976d4cc4a61f37b6.avif 2x" alt="Principles and Practice of Pedodontics" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Principles and Practice of Pedodontics</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="96000">UGX 96,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Principles and Practice of Pedodontics to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="leadership-and-management-in-nursing-practice-and-education">
              <a className="cl [perspective:900px]" href="/product-page/leadership-and-management-in-nursing-practice-and-education">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/5de383b8df1ac8ae.avif" srcSet="/site-assets/5de383b8df1ac8ae.avif 1x, /site-assets/5de383b8df1ac8ae.avif 2x" alt="Leadership and Management in Nursing Practice and Education" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Leadership and Management in Nursing Practice and Education</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="60000">UGX 60,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Leadership and Management in Nursing Practice and Education to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="democratic-decentralisation-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/democratic-decentralisation-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/5d7d397a67097040.avif" srcSet="/site-assets/5d7d397a67097040.avif 1x, /site-assets/b624b9ad2c48c277.avif 2x" alt="Democratic Decentralisation in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Democratic Decentralisation in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Democratic Decentralisation in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="textbook-of-nursing-foundations">
              <a className="cl [perspective:900px]" href="/product-page/textbook-of-nursing-foundations">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c0dc854fa1fce6c5.avif" srcSet="/site-assets/c0dc854fa1fce6c5.avif 1x, /site-assets/c0dc854fa1fce6c5.avif 2x" alt="Textbook of Nursing Foundations" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Textbook of Nursing Foundations</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="140000">UGX 140,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Textbook of Nursing Foundations to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="paniker-s-textbook-of-medical-parasitology">
              <a className="cl [perspective:900px]" href="/product-page/paniker-s-textbook-of-medical-parasitology">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/60f65fbeccbc9c8e.avif" srcSet="/site-assets/60f65fbeccbc9c8e.avif 1x, /site-assets/60f65fbeccbc9c8e.avif 2x" alt="Paniker’s Textbook of Medical Parasitology" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Paniker’s Textbook of Medical Parasitology</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="110000">UGX 110,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Paniker’s Textbook of Medical Parasitology to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="development-and-administration-of-education-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/development-and-administration-of-education-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/5108d3fc1679513f.avif" srcSet="/site-assets/5108d3fc1679513f.avif 1x, /site-assets/07c3c747e6030d0c.avif 2x" alt="Development and Administration of Education in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Development and Administration of Education in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Development and Administration of Education in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="inderbir-singh-s-textbook-of-human-neuroanatomy-fundamental-and-clinical">
              <a className="cl [perspective:900px]" href="/product-page/inderbir-singh-s-textbook-of-human-neuroanatomy-fundamental-and-clinical">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/117e6a797e3c1b85.avif" srcSet="/site-assets/117e6a797e3c1b85.avif 1x, /site-assets/117e6a797e3c1b85.avif 2x" alt="Inderbir Singh’s Textbook of Human Neuroanatomy (Fundamental and Clinical)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Inderbir Singh’s Textbook of Human Neuroanatomy (Fundamental and Clinical)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="100000">UGX 100,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Inderbir Singh’s Textbook of Human Neuroanatomy (Fundamental and Clinical) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="essentials-of-obstetrics">
              <a className="cl [perspective:900px]" href="/product-page/essentials-of-obstetrics">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/0d3b675a09f0c1cc.avif" srcSet="/site-assets/0d3b675a09f0c1cc.avif 1x, /site-assets/5c95e01e443b1ef7.avif 2x" alt="Essentials of Obstetrics" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Essentials of Obstetrics</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Essentials of Obstetrics to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="first-aid-for-nurses-1">
              <a className="cl [perspective:900px]" href="/product-page/first-aid-for-nurses-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fdae88e2ea0a4598.avif" srcSet="/site-assets/fdae88e2ea0a4598.avif 1x, /site-assets/fdae88e2ea0a4598.avif 2x" alt="First Aid for Nurses" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">First Aid for Nurses</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="100000">UGX 100,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add First Aid for Nurses to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="law-of-contract-in-uganda-1">
              <a className="cl [perspective:900px]" href="/product-page/law-of-contract-in-uganda-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1726fffbe0cbe87e.avif" srcSet="/site-assets/1726fffbe0cbe87e.avif 1x, /site-assets/5cafcf1a439b8757.avif 2x" alt="Law of Contract in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Law of Contract in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Law of Contract in Uganda to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 21</span>
            <a className="btn" href="?page=2" rel="next">Next</a>
          </nav>
          <div style={{ height: "clamp(48px, 7vw, 96px)" }} />
        </div>
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa bottom-[16px] [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] fixed right-[16px] z-25 [@media(width_<=_760px)]:h-[52px] [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Winners%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="493">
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
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedSectionUniversityAndLaw() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#087A5B", "--t": "#fff" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">University and law</h1>
        <p className="text-[18px]">Medicine, nursing, law and more</p>
      </div>
      <i className="items-end gap-[7px]" aria-hidden="true">
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "60px", "--o": "0.9", "--d": "0ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "96px", "--o": "0.5", "--d": "60ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "78px", "--o": "0.75", "--d": "120ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "128px", "--o": "0.35", "--d": "180ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "88px", "--o": "0.9", "--d": "240ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "112px", "--o": "0.5", "--d": "300ms" } as CSSProperties} />
        <u className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current h-(--h) w-[30px]" style={{ "--h": "70px", "--o": "0.75", "--d": "360ms" } as CSSProperties} />
      </i>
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
      <div className="in ft gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px] py-[clamp(40px,6vw,72px)] px-(--in)">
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
      <div className="in end text-[14px] mx-auto max-w-[1320px] px-(--in) [padding-block:0px_104px]">Winners’ Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
