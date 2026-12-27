import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.nursery.css?raw";

export const Route = createFileRoute("/shop_/nursery")({
  head: () => ({ meta: [{ title: "Nursery | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Nursery | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-awiVV-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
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
            <a className="flex-none font-medium" aria-current="page" href="#">Nursery</a>
            <a className="flex-none font-medium" href="/shop/primary">Primary</a>
            <a className="flex-none font-medium" href="/shop/secondary">Secondary, O level</a>
            <a className="flex-none font-medium" href="/shop/alevel">A level</a>
            <a className="flex-none font-medium" href="/shop/university">University and law</a>
            <a className="flex-none font-medium" href="/shop/stories">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionNursery />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]">
            <div className="chips gap-[8px] [@media(max-width:620px)]:mx-[calc(var(--in)*-1)] [@media(max-width:620px)]:overflow-x-auto [@media(max-width:620px)]:py-[4px] [@media(max-width:620px)]:px-(--in) [@media(max-width:620px)]:[scrollbar-width:none]" aria-label="Class">
              <a className="[@media(max-width:620px)]:flex-none" aria-current="true" href="#">All classes</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=Baby">Baby</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=Middle">Middle</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=Top">Top</a>
            </div>
            <div className="chips s gap-[8px] [@media(max-width:620px)]:mx-[calc(var(--in)*-1)] [@media(max-width:620px)]:overflow-x-auto [@media(max-width:620px)]:py-[4px] [@media(max-width:620px)]:px-(--in) [@media(max-width:620px)]:[scrollbar-width:none]" aria-label="Subject">
              <a className="[@media(max-width:620px)]:flex-none" aria-current="true" href="#">All subjects</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=English">English (103)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Mathematics">Mathematics (100)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Religious+Education">Religious Education (20)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Science">Science (9)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Literature">Literature (6)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Art">Art (5)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Social+Studies">Social Studies (3)</a>
            </div>
          </div>
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>667 items</span>
            <label id="bb-customSelect-4I80k-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="kobta-simplified-health-habits-learning-area-3-top-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-health-habits-learning-area-3-top-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c8acbc6ab1320ee1.avif" srcSet="/site-assets/c8acbc6ab1320ee1.avif 1x, /site-assets/ae539d4d40b8e42d.avif 2x" alt="Kobta simplified health habits, learning area 3 - top class" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified health habits, learning area 3 - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified health habits, learning area 3 - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="easy-way-to-readers-book-1">
              <a className="cl [perspective:900px]" href="/product-page/easy-way-to-readers-book-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3002071efe98e11c.avif" srcSet="/site-assets/3002071efe98e11c.avif 1x, /site-assets/3002071efe98e11c.avif 2x" alt="Easy Way to Readers Book 1" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Easy Way to Readers Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="17000">UGX 17,000</span>
                <button className="add" type="button" aria-label="Add Easy Way to Readers Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-language-development-top-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-language-development-top-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/75c61e5eee543119.avif" srcSet="/site-assets/75c61e5eee543119.avif 1x, /site-assets/5e44cc82d6e8d839.avif 2x" alt="Kobta simplified language development - top class" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified language development - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified language development - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="early-child-numbers-book-1">
              <a className="cl [perspective:900px]" href="/product-page/early-child-numbers-book-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/36be9d2589e1c254.avif" srcSet="/site-assets/36be9d2589e1c254.avif 1x, /site-assets/861274744b40c03c.avif 2x" alt="Early Child Numbers Book 1" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Early Child Numbers Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Early Child Numbers Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-reading-jolly-phonics-series-learning-area-5-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-reading-jolly-phonics-series-learning-area-5-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/6c9d7a63afa68783.avif" srcSet="/site-assets/6c9d7a63afa68783.avif 1x, /site-assets/2bb9c61b6963ed82.avif 2x" alt="Kobta simplified reading, jolly phonics series learning area 5 - middle class" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified reading, jolly phonics series learning area 5 - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified reading, jolly phonics series learning area 5 - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-numbers-top-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-numbers-top-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/efba9ecf20dba6e6.avif" srcSet="/site-assets/efba9ecf20dba6e6.avif 1x, /site-assets/8b1f9a106e1f1d04.avif 2x" alt="Kobta simplified numbers - top class" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified numbers - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified numbers - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-mathematical-concepts-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-mathematical-concepts-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/a6ace3e6af6cf707.avif" srcSet="/site-assets/a6ace3e6af6cf707.avif 1x, /site-assets/f8f6f8bca7f6c652.avif 2x" alt="Shine standard mathematical concepts middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard mathematical concepts middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard mathematical concepts middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-colour-me">
              <a className="cl [perspective:900px]" href="/product-page/mk-colour-me">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b02e31414f45bb68.avif" srcSet="/site-assets/b02e31414f45bb68.avif 1x, /site-assets/b02e31414f45bb68.avif 2x" alt="MK Colour Me" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Colour Me</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add" type="button" aria-label="Add MK Colour Me to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-reading-workbook-baby-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-reading-workbook-baby-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ef33570ba5b4dbce.avif" srcSet="/site-assets/ef33570ba5b4dbce.avif 1x, /site-assets/574e85baaedc078a.avif 2x" alt="Kobta reading workbook - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta reading workbook - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta reading workbook - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-language-development-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-language-development-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/590dc7579eea82c9.avif" srcSet="/site-assets/590dc7579eea82c9.avif 1x, /site-assets/2624e88f05fcfab9.avif 2x" alt="Shine standard language development middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard language development middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard language development middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-numbers-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-numbers-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4622c4fd6d043072.avif" srcSet="/site-assets/4622c4fd6d043072.avif 1x, /site-assets/5a94394dc6c4bf7e.avif 2x" alt="Kobta simplified numbers - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified numbers - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified numbers - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-language-development-top-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-language-development-top-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/87abfc24b74c1a47.avif" srcSet="/site-assets/87abfc24b74c1a47.avif 1x, /site-assets/cce95adc4f69eb1c.avif 2x" alt="Shine standard language development top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard language development top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard language development top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-health-habits-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-health-habits-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/5a0a94cd2840634a.avif" srcSet="/site-assets/5a0a94cd2840634a.avif 1x, /site-assets/e82ec563e4f65555.avif 2x" alt="Shine standard health habits middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard health habits middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard health habits middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-social-development-learning-area-1-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-social-development-learning-area-1-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f78f485e45f1f3cf.avif" srcSet="/site-assets/f78f485e45f1f3cf.avif 1x, /site-assets/b454974e7acdbeca.avif 2x" alt="Kobta simplified social development, learning area 1 - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified social development, learning area 1 - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified social development, learning area 1 - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-holiday-package-term-one-baby-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-holiday-package-term-one-baby-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1323cf3c3903ebef.avif" srcSet="/site-assets/1323cf3c3903ebef.avif 1x, /site-assets/043c7280f9bc6bb3.avif 2x" alt="Kobta holiday package term one - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta holiday package term one - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta holiday package term one - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-health-habits-top-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-health-habits-top-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/e96bc8e566b7eef8.avif" srcSet="/site-assets/e96bc8e566b7eef8.avif 1x, /site-assets/0d5e8f90a226e0ce.avif 2x" alt="Shine standard health habits top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard health habits top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard health habits top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-reading-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-reading-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/5028f104b5c21a46.avif" srcSet="/site-assets/5028f104b5c21a46.avif 1x, /site-assets/0b1f857ad1b6eced.avif 2x" alt="Shine standard reading baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard reading baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard reading baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-english-and-aptitude-workbook-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-english-and-aptitude-workbook-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fa5de6bee81301a4.avif" srcSet="/site-assets/fa5de6bee81301a4.avif 1x, /site-assets/99e18b4429521efc.avif 2x" alt="Kobta english and aptitude workbook - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta english and aptitude workbook - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta english and aptitude workbook - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-numbers-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-numbers-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f04d3aa16534a36d.avif" srcSet="/site-assets/f04d3aa16534a36d.avif 1x, /site-assets/0ef7be869f8bb03b.avif 2x" alt="Kobta simplified numbers - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified numbers - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified numbers - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-number-workbook-middle-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-number-workbook-middle-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/dfd47bad59e58e48.avif" srcSet="/site-assets/dfd47bad59e58e48.avif 1x, /site-assets/6716142291722681.avif 2x" alt="Kobta number workbook - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta number workbook - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta number workbook - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="early-child-english-book-1">
              <a className="cl [perspective:900px]" href="/product-page/early-child-english-book-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d20f602d80cced72.avif" srcSet="/site-assets/d20f602d80cced72.avif 1x, /site-assets/c470cfa2525215f4.avif 2x" alt="Early Child English Book 1" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Early Child English Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Early Child English Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-health-habits-learning-area-3-top-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-health-habits-learning-area-3-top-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c8acbc6ab1320ee1.avif" srcSet="/site-assets/c8acbc6ab1320ee1.avif 1x, /site-assets/ae539d4d40b8e42d.avif 2x" alt="Kobta simplified health habits, learning area 3 - top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified health habits, learning area 3 - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified health habits, learning area 3 - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-language-development-learning-area-2-baby-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-language-development-learning-area-2-baby-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/162fd04d8ee6f085.avif" srcSet="/site-assets/162fd04d8ee6f085.avif 1x, /site-assets/668eeb7ea75f9f14.avif 2x" alt="Kobta simplified language development, learning area 2 - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified language development, learning area 2 - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified language development, learning area 2 - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-reading-workbook-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-reading-workbook-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fbc459379c5e776d.avif" srcSet="/site-assets/fbc459379c5e776d.avif 1x, /site-assets/574e85baaedc078a.avif 2x" alt="Kobta reading workbook - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta reading workbook - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta reading workbook - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-mathematical-concepts-top-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-mathematical-concepts-top-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/08a5eb184284dd33.avif" srcSet="/site-assets/08a5eb184284dd33.avif 1x, /site-assets/41fcf920a406bfe5.avif 2x" alt="Shine standard mathematical concepts top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard mathematical concepts top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard mathematical concepts top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-health-habits-learning-area-3-baby-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-health-habits-learning-area-3-baby-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/599867937eb5fbdf.avif" srcSet="/site-assets/599867937eb5fbdf.avif 1x, /site-assets/da944586b2963bb2.avif 2x" alt="Kobta simplified health habits, learning area 3 - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified health habits, learning area 3 - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified health habits, learning area 3 - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-english-and-aptitude-workbook-middle-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-english-and-aptitude-workbook-middle-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fa5de6bee81301a4.avif" srcSet="/site-assets/fa5de6bee81301a4.avif 1x, /site-assets/99e18b4429521efc.avif 2x" alt="Kobta english and aptitude workbook - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta english and aptitude workbook - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta english and aptitude workbook - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-health-habits-learning-area-3-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-health-habits-learning-area-3-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/393d33a0ae371487.avif" srcSet="/site-assets/393d33a0ae371487.avif 1x, /site-assets/da944586b2963bb2.avif 2x" alt="Kobta simplified health habits, learning area 3 - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified health habits, learning area 3 - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified health habits, learning area 3 - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="early-child-numbers-book-2">
              <a className="cl [perspective:900px]" href="/product-page/early-child-numbers-book-2">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/9caa2c32a036d8e1.avif" srcSet="/site-assets/9caa2c32a036d8e1.avif 1x, /site-assets/ce5442ac60cedd39.avif 2x" alt="Early Child Numbers Book 2" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Early Child Numbers Book 2</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Early Child Numbers Book 2 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-language-development-baby-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-language-development-baby-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/75eb02edecd56893.avif" srcSet="/site-assets/75eb02edecd56893.avif 1x, /site-assets/3dd56b726320fdd0.avif 2x" alt="Shine standard language development baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard language development baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard language development baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-number-workbook-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-number-workbook-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3b0eb0c1f29bf3e2.avif" srcSet="/site-assets/3b0eb0c1f29bf3e2.avif 1x, /site-assets/6716142291722681.avif 2x" alt="Kobta number workbook - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta number workbook - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta number workbook - middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-number-workbook-baby-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-number-workbook-baby-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/3d1da30ed219360b.avif" srcSet="/site-assets/3d1da30ed219360b.avif 1x, /site-assets/7415d035fdba1995.avif 2x" alt="Kobta number workbook - baby class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta number workbook - baby class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta number workbook - baby class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-number-workbook-top-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-number-workbook-top-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/73beb470994e02f8.avif" srcSet="/site-assets/73beb470994e02f8.avif 1x, /site-assets/2105003d8aa38bbf.avif 2x" alt="Kobta number workbook - top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta number workbook - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta number workbook - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-language-development-top-class">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-language-development-top-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/75c61e5eee543119.avif" srcSet="/site-assets/75c61e5eee543119.avif 1x, /site-assets/5e44cc82d6e8d839.avif 2x" alt="Kobta simplified language development - top class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified language development - top class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified language development - top class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="shine-standard-reading-middle-class">
              <a className="cl [perspective:900px]" href="/product-page/shine-standard-reading-middle-class">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fe9a126eb6e842e7.avif" srcSet="/site-assets/fe9a126eb6e842e7.avif 1x, /site-assets/daea0bf2ccb77ce2.avif 2x" alt="Shine standard reading middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Shine standard reading middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add" type="button" aria-label="Add Shine standard reading middle class to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kobta-simplified-reading-jolly-phonics-series-learning-area-5-middle-class-1">
              <a className="cl [perspective:900px]" href="/product-page/kobta-simplified-reading-jolly-phonics-series-learning-area-5-middle-class-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible relative">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/6c9d7a63afa68783.avif" srcSet="/site-assets/6c9d7a63afa68783.avif 1x, /site-assets/2bb9c61b6963ed82.avif 2x" alt="Kobta simplified reading, jolly phonics series learning area 5 - middle class" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kobta simplified reading, jolly phonics series learning area 5 - middle class</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="16000">UGX 16,000</span>
                <button className="add" type="button" aria-label="Add Kobta simplified reading, jolly phonics series learning area 5 - middle class to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 19</span>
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
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="507">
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

function ImportedSectionNursery() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#FFC629", "--t": "#0B1F4B" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Nursery</h1>
        <p className="text-[18px]">Baby, Middle and Top Class</p>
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
