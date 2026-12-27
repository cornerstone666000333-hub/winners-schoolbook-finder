import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.reference.css?raw";

export const Route = createFileRoute("/shop_/reference")({
  head: () => ({ meta: [{ title: "Dictionaries and atlases | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Dictionaries and atlases | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-uzL8C-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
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
            <a className="flex-none" href="/list">School list</a>
            <a className="flex-none" href="/shop/nursery">Nursery</a>
            <a className="flex-none" href="/shop/primary">Primary</a>
            <a className="flex-none" href="/shop/secondary">Secondary, O level</a>
            <a className="flex-none" href="/shop/alevel">A level</a>
            <a className="flex-none" href="/shop/university">University and law</a>
            <a className="flex-none" href="/shop/stories">Stories and novels</a>
            <a className="flex-none" aria-current="page" href="#">Dictionaries and atlases</a>
            <a className="flex-none" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionDictionariesAndAtlases />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]" />
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>323 items</span>
            <label id="bb-customSelect-hI1vQ-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="atlas-moran-secondary-school-atlas">
              <a className="cl [perspective:900px]" href="/product-page/atlas-moran-secondary-school-atlas">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/0f1e47efe34f5a5c.avif" srcSet="/site-assets/0f1e47efe34f5a5c.avif 1x, /site-assets/0f1e47efe34f5a5c.avif 2x" alt="Atlas - Moran Secondary School Atlas" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Atlas - Moran Secondary School Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="34000">UGX 34,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Atlas - Moran Secondary School Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="luganda-english-phrase-book">
              <a className="cl [perspective:900px]" href="/product-page/luganda-english-phrase-book">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d07cb0d898ea241a.avif" srcSet="/site-assets/d07cb0d898ea241a.avif 1x, /site-assets/ae2e8c7c57d7e7b0.avif 2x" alt="Luganda-English Phrase Book" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Luganda-English Phrase Book</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Luganda-English Phrase Book to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-simplified-lugbara-english-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/a-simplified-lugbara-english-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1560a8e78632edd1.avif" srcSet="/site-assets/1560a8e78632edd1.avif 1x, /site-assets/ec35aa757f29fca8.avif 2x" alt="A Simplified Lugbara-English Dictionary" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Simplified Lugbara-English Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="8000">UGX 8,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Simplified Lugbara-English Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="comprehensive-primary-school-atlas-for-social-studies">
              <a className="cl [perspective:900px]" href="/product-page/comprehensive-primary-school-atlas-for-social-studies">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2e6f35db953bf05f.avif" srcSet="/site-assets/2e6f35db953bf05f.avif 1x, /site-assets/12d3b195388ca2c1.avif 2x" alt="Comprehensive primary School Atlas-for social studies" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Comprehensive primary School Atlas-for social studies</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Comprehensive primary School Atlas-for social studies to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longman-active-study-dictionary-1">
              <a className="cl [perspective:900px]" href="/product-page/longman-active-study-dictionary-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2ac5497bb6d62a3e.avif" srcSet="/site-assets/2ac5497bb6d62a3e.avif 1x, /site-assets/73ad83c6e036dda6.avif 2x" alt="Longman Active Study Dictionary" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longman Active Study Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="55000">UGX 55,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Longman Active Study Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="cambridge-learner-s-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/cambridge-learner-s-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d11f12ffb21b8d01.avif" srcSet="/site-assets/d11f12ffb21b8d01.avif 1x, /site-assets/482a482e0a23018f.avif 2x" alt="Cambridge Learner’s Dictionary" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Cambridge Learner’s Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Cambridge Learner’s Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="macmillan-essential-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/macmillan-essential-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ec570924f9452f1d.avif" srcSet="/site-assets/ec570924f9452f1d.avif 1x, /site-assets/ec570924f9452f1d.avif 2x" alt="Macmillan Essential Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Macmillan Essential Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Macmillan Essential Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="comprehensive-secondary-school-atlas">
              <a className="cl [perspective:900px]" href="/product-page/comprehensive-secondary-school-atlas">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/eb99990243b07799.avif" srcSet="/site-assets/eb99990243b07799.avif 1x, /site-assets/f964d0d331bc9a0c.avif 2x" alt="Comprehensive Secondary School Atlas" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Comprehensive Secondary School Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="45000">UGX 45,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Comprehensive Secondary School Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longman-active-study-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/longman-active-study-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2ac5497bb6d62a3e.avif" srcSet="/site-assets/2ac5497bb6d62a3e.avif 1x, /site-assets/73ad83c6e036dda6.avif 2x" alt="Longman Active Study Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longman Active Study Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="55000">UGX 55,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Longman Active Study Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="cambridge-advanced-learner-s-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/cambridge-advanced-learner-s-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f32e3a4444d2b47e.avif" srcSet="/site-assets/f32e3a4444d2b47e.avif 1x, /site-assets/db22e3bcd4f7179f.avif 2x" alt="Cambridge Advanced Learner’s Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Cambridge Advanced Learner’s Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="65000">UGX 65,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Cambridge Advanced Learner’s Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-concise-luganda-english-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/a-concise-luganda-english-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/8df5ad3135f64bd9.avif" srcSet="/site-assets/8df5ad3135f64bd9.avif 1x, /site-assets/a99bc678b23fd3af.avif 2x" alt="A Concise Luganda-English Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Concise Luganda-English Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="42000">UGX 42,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Concise Luganda-English Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longman-dictionary-of-contemporary-english">
              <a className="cl [perspective:900px]" href="/product-page/longman-dictionary-of-contemporary-english">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d0adb5ef49e14ac4.avif" srcSet="/site-assets/d0adb5ef49e14ac4.avif 1x, /site-assets/42563f98f437fedf.avif 2x" alt="Longman Dictionary of Contemporary English" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longman Dictionary of Contemporary English</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="65000">UGX 65,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Longman Dictionary of Contemporary English to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="concise-pocket-medical-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/concise-pocket-medical-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3120f5690faf2108.avif" srcSet="/site-assets/3120f5690faf2108.avif 1x, /site-assets/d2263271bb673fdd.avif 2x" alt="Concise Pocket Medical Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Concise Pocket Medical Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="56000">UGX 56,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Concise Pocket Medical Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="macmillan-english-dictionary-for-advanced-learners">
              <a className="cl [perspective:900px]" href="/product-page/macmillan-english-dictionary-for-advanced-learners">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Macmillan English Dictionary (For Advanced learners), drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Macmillan English Dictionary (For Advanced learners)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Macmillan English Dictionary (For Advanced learners)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="50000">UGX 50,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Macmillan English Dictionary (For Advanced learners) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="comprehensive-secondary-school-atlas-1">
              <a className="cl [perspective:900px]" href="/product-page/comprehensive-secondary-school-atlas-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/eb99990243b07799.avif" srcSet="/site-assets/eb99990243b07799.avif 1x, /site-assets/eb99990243b07799.avif 2x" alt="Comprehensive Secondary School Atlas" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Comprehensive Secondary School Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="45000">UGX 45,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Comprehensive Secondary School Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="moran-uganda-primary-school-atlas">
              <a className="cl [perspective:900px]" href="/product-page/moran-uganda-primary-school-atlas">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4598108d32ea40a7.avif" srcSet="/site-assets/4598108d32ea40a7.avif 1x, /site-assets/024ecde359cfafc3.avif 2x" alt="Moran Uganda Primary School Atlas" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Moran Uganda Primary School Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Moran Uganda Primary School Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longman-primary-atlas">
              <a className="cl [perspective:900px]" href="/product-page/longman-primary-atlas">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Longman primary atlas, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Longman primary atlas</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longman primary atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Longman primary atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="jaypee-s-dental-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/jaypee-s-dental-dictionary">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/9a5d49f64ba230e9.avif" srcSet="/site-assets/9a5d49f64ba230e9.avif 1x, /site-assets/9a5d49f64ba230e9.avif 2x" alt="Jaypee’s Dental Dictionary" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Jaypee’s Dental Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="167000">UGX 167,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Jaypee’s Dental Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longman-dictionary-of-american-english">
              <a className="cl [perspective:900px]" href="/product-page/longman-dictionary-of-american-english">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/a5ad3c325bce58cd.avif" srcSet="/site-assets/a5ad3c325bce58cd.avif 1x, /site-assets/d15138b7850f06fa.avif 2x" alt="Longman Dictionary of American English" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longman Dictionary of American English</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="45000">UGX 45,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Longman Dictionary of American English to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="pearson-secondary-atlas">
              <a className="cl [perspective:900px]" href="/product-page/pearson-secondary-atlas">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ff802323f2cf711c.avif" srcSet="/site-assets/ff802323f2cf711c.avif 1x, /site-assets/ff802323f2cf711c.avif 2x" alt="Pearson Secondary Atlas" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Pearson Secondary Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Pearson Secondary Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="world-atlas-school">
              <a className="cl [perspective:900px]" href="/product-page/world-atlas-school">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="World Atlas (School), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">World Atlas (School)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">World Atlas (School)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add World Atlas (School) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kamusi-ya-tashbihi">
              <a className="cl [perspective:900px]" href="/product-page/kamusi-ya-tashbihi">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Kamusi ya Tashbihi, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Kamusi ya Tashbihi</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kamusi ya Tashbihi</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="26800">UGX 26,800</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Kamusi ya Tashbihi to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-dictionary-of-oral-literature">
              <a className="cl [perspective:900px]" href="/product-page/a-dictionary-of-oral-literature">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="A Dictionary of Oral Literature, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">A Dictionary of Oral Literature</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Dictionary of Oral Literature</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Dictionary of Oral Literature to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="oxford-dictionary-of-current-english-1">
              <a className="cl [perspective:900px]" href="/product-page/oxford-dictionary-of-current-english-1">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Oxford Dictionary of Current English, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Oxford Dictionary of Current English</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Oxford Dictionary of Current English</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Oxford Dictionary of Current English to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="comprehensive-primary-school-atlas-for-social-studies-1">
              <a className="cl [perspective:900px]" href="/product-page/comprehensive-primary-school-atlas-for-social-studies-1">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Comprehensive Primary School Atlas for Social Studies, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Comprehensive Primary School Atlas for Social Studies</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Longhorn Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Comprehensive Primary School Atlas for Social Studies</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Comprehensive Primary School Atlas for Social Studies to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="map-of-fort-portal-city">
              <a className="cl [perspective:900px]" href="/product-page/map-of-fort-portal-city">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Map of Fort Portal City, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Map of Fort Portal City</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Map of Fort Portal City</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Map of Fort Portal City to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-junior-english-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/mk-junior-english-dictionary">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="MK Junior English Dictionary, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">MK Junior English Dictionary</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">MK Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Junior English Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add MK Junior English Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="wall-map-of-the-world">
              <a className="cl [perspective:900px]" href="/product-page/wall-map-of-the-world">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Wall Map of the World, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Wall Map of the World</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Wall Map of the World</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Wall Map of the World to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="advanced-learner-s-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/advanced-learner-s-dictionary">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Advanced Learner’s Dictionary, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Advanced Learner’s Dictionary</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Advanced Learner’s Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="90000">UGX 90,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Advanced Learner’s Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-lusoga-english-dictionary">
              <a className="cl [perspective:900px]" href="/product-page/fountain-lusoga-english-dictionary">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Fountain Lusoga English Dictionary, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Lusoga English Dictionary</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Lusoga English Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Fountain Lusoga English Dictionary to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kamusi-angaza-kwa-shule-za-msingi">
              <a className="cl [perspective:900px]" href="/product-page/kamusi-angaza-kwa-shule-za-msingi">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Kamusi Angaza kwa Shule za Msingi, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Kamusi Angaza kwa Shule za Msingi</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kamusi Angaza kwa Shule za Msingi</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="36000">UGX 36,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Kamusi Angaza kwa Shule za Msingi to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="uneb-uace-map-extreact-budadiri-2022">
              <a className="cl [perspective:900px]" href="/product-page/uneb-uace-map-extreact-budadiri-2022">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="UNEB UACE MAP Extreact (Budadiri 2022), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">UNEB UACE MAP Extreact (Budadiri 2022)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">UNEB</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">UNEB UACE MAP Extreact (Budadiri 2022)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add UNEB UACE MAP Extreact (Budadiri 2022) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="moran-primary-social-studies-atlas">
              <a className="cl [perspective:900px]" href="/product-page/moran-primary-social-studies-atlas">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Moran Primary social studies Atlas, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Moran Primary social studies Atlas</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Moran</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Moran Primary social studies Atlas</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Moran Primary social studies Atlas to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mosby-s-pocket-dictionary-of-medicine-nursing-health-professions-elsevier">
              <a className="cl [perspective:900px]" href="/product-page/mosby-s-pocket-dictionary-of-medicine-nursing-health-professions-elsevier">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label={"Mosby’s Pocket Dictionary of Medicine, Nursing & Health Professions (Elsevier), drawn jacket"}>
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Mosby’s Pocket Dictionary of Medicine, Nursing &amp; Health Professions (Elsevier)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Mosby’s Pocket Dictionary of Medicine, Nursing &amp; Health Professions (Elsevier)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label={"Add Mosby’s Pocket Dictionary of Medicine, Nursing & Health Professions (Elsevier) to bag"}>Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-dictionary-of-oral-literature-1">
              <a className="cl [perspective:900px]" href="/product-page/a-dictionary-of-oral-literature-1">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="A Dictionary of Oral Literature, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">A Dictionary of Oral Literature</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Dictionary of Oral Literature</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Dictionary of Oral Literature to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="a-concise-luganda-english-dictionary-1">
              <a className="cl [perspective:900px]" href="/product-page/a-concise-luganda-english-dictionary-1">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="A Concise Luganda English Dictionary, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">A Concise Luganda English Dictionary</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">A Concise Luganda English Dictionary</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add A Concise Luganda English Dictionary to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 9</span>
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
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="511">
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

function ImportedSectionDictionariesAndAtlases() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#0E7FA8", "--t": "#fff" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Dictionaries and atlases</h1>
        <p className="text-[18px]">Dictionaries, atlases, maps and globes</p>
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
