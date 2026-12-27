import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.faith.css?raw";

export const Route = createFileRoute("/shop_/faith")({
  head: () => ({ meta: [{ title: "Bibles and faith | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Bibles and faith | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-YbECj-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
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
            <a className="flex-none font-medium" href="/shop/university">University and law</a>
            <a className="flex-none font-medium" href="/shop/stories">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" aria-current="page" href="#">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionBiblesAndFaith />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]" />
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>45 items</span>
            <label id="bb-customSelect-K1P85-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="luganda-bible-ekitabo-ekitukuvu">
              <a className="cl [perspective:900px]" href="/product-page/luganda-bible-ekitabo-ekitukuvu">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f6b6a450d728ac0a.avif" srcSet="/site-assets/f6b6a450d728ac0a.avif 1x, /site-assets/f6b6a450d728ac0a.avif 2x" alt="Luganda Bible (Ekitabo Ekitukuvu)" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Luganda Bible (Ekitabo Ekitukuvu)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="50000">UGX 50,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Luganda Bible (Ekitabo Ekitukuvu) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="english-bible-kjv">
              <a className="cl [perspective:900px]" href="/product-page/english-bible-kjv">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b64bc955c8e41eff.avif" srcSet="/site-assets/b64bc955c8e41eff.avif 1x, /site-assets/b64bc955c8e41eff.avif 2x" alt="English Bible KJV" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">English Bible KJV</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add English Bible KJV to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="good-news-bible-with-deuterocanonical-books">
              <a className="cl [perspective:900px]" href="/product-page/good-news-bible-with-deuterocanonical-books">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2a58be9ed65328ba.avif" srcSet="/site-assets/2a58be9ed65328ba.avif 1x, /site-assets/2a58be9ed65328ba.avif 2x" alt="Good News Bible with Deuterocanonical Books" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Good News Bible with Deuterocanonical Books</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Good News Bible with Deuterocanonical Books to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="good-news-bible">
              <a className="cl [perspective:900px]" href="/product-page/good-news-bible">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4ca4605e5846fc53.avif" srcSet="/site-assets/4ca4605e5846fc53.avif 1x, /site-assets/4ca4605e5846fc53.avif 2x" alt="Good News Bible" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Good News Bible</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Good News Bible to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="runyankore-rukiga-bible">
              <a className="cl [perspective:900px]" href="/product-page/runyankore-rukiga-bible">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/21e81138fdd6506d.avif" srcSet="/site-assets/21e81138fdd6506d.avif 1x, /site-assets/21e81138fdd6506d.avif 2x" alt="Runyankore-Rukiga Bible" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Runyankore-Rukiga Bible</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="50000">UGX 50,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Runyankore-Rukiga Bible to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="english-bible-nkjv">
              <a className="cl [perspective:900px]" href="/product-page/english-bible-nkjv">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/2c3bcafad9ca7f10.avif" srcSet="/site-assets/2c3bcafad9ca7f10.avif 1x, /site-assets/2c3bcafad9ca7f10.avif 2x" alt="English Bible- NKJV" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">English Bible- NKJV</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add English Bible- NKJV to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="luganda-bible-big">
              <a className="cl [perspective:900px]" href="/product-page/luganda-bible-big">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1dd34e2178b40fdf.avif" srcSet="/site-assets/1dd34e2178b40fdf.avif 1x, /site-assets/1dd34e2178b40fdf.avif 2x" alt="Luganda Bible (Big)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Luganda Bible (Big)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="60000">UGX 60,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Luganda Bible (Big) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="prayer-mat-velvet-1">
              <a className="cl [perspective:900px]" href="/product-page/prayer-mat-velvet-1">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Prayer Mat (Velvet), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Prayer Mat (Velvet)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Prayer Mat (Velvet)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Prayer Mat (Velvet) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="acoli-bible">
              <a className="cl [perspective:900px]" href="/product-page/acoli-bible">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Acoli Bible, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Acoli Bible</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Acoli Bible</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Acoli Bible to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="good-news-bible-1">
              <a className="cl [perspective:900px]" href="/product-page/good-news-bible-1">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Good News Bible, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Good News Bible</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Good News Bible</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Good News Bible to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="book-of-common-prayer">
              <a className="cl [perspective:900px]" href="/product-page/book-of-common-prayer">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Book of Common Prayer, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Book of Common Prayer</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Anglican</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Book of Common Prayer</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Book of Common Prayer to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="luganda-bible-bayibuli">
              <a className="cl [perspective:900px]" href="/product-page/luganda-bible-bayibuli">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Luganda Bible (Bayibuli), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Luganda Bible (Bayibuli)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Luganda Bible (Bayibuli)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Luganda Bible (Bayibuli) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="king-james-version">
              <a className="cl [perspective:900px]" href="/product-page/king-james-version">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="King James Version, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">King James Version</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">King James Version</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add King James Version to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-holy-quran-pocket-size">
              <a className="cl [perspective:900px]" href="/product-page/the-holy-quran-pocket-size">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="The Holy Quran (Pocket Size), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">The Holy Quran (Pocket Size)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Holy Quran (Pocket Size)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Holy Quran (Pocket Size) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="niv-study-bible">
              <a className="cl [perspective:900px]" href="/product-page/niv-study-bible">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="NIV Study Bible, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">NIV Study Bible</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">NIV Study Bible</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="80000">UGX 80,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add NIV Study Bible to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="st-bernard-cre-book-1">
              <a className="cl [perspective:900px]" href="/product-page/st-bernard-cre-book-1">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="St. Bernard CRE Book 1, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">St. Bernard CRE Book 1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">St. Bernard</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">St. Bernard CRE Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add St. Bernard CRE Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="good-news-bible-sunrise-edition">
              <a className="cl [perspective:900px]" href="/product-page/good-news-bible-sunrise-edition">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Good News Bible (Sunrise Edition), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Good News Bible (Sunrise Edition)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Good News</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Good News Bible (Sunrise Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Good News Bible (Sunrise Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-holy-quran-english-arabic">
              <a className="cl [perspective:900px]" href="/product-page/the-holy-quran-english-arabic">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="The Holy Quran (English/Arabic), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">The Holy Quran (English/Arabic)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Holy Quran (English/Arabic)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Holy Quran (English/Arabic) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="christ-in-song-hymn-book">
              <a className="cl [perspective:900px]" href="/product-page/christ-in-song-hymn-book">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Christ in Song Hymn Book, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Christ in Song Hymn Book</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Christ in Song Hymn Book</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Christ in Song Hymn Book to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="good-news-bible-catholic-edition">
              <a className="cl [perspective:900px]" href="/product-page/good-news-bible-catholic-edition">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Good News Bible (Catholic Edition), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Good News Bible (Catholic Edition)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Good News</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Good News Bible (Catholic Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="45000">UGX 45,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Good News Bible (Catholic Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="quran-english-arabic">
              <a className="cl [perspective:900px]" href="/product-page/quran-english-arabic">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label={"Quran (English & Arabic), drawn jacket"}>
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Quran (English &amp; Arabic)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Quran (English &amp; Arabic)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="45000">UGX 45,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label={"Add Quran (English & Arabic) to bag"}>Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kjv-holy-bible-standard-black">
              <a className="cl [perspective:900px]" href="/product-page/kjv-holy-bible-standard-black">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="KJV Holy Bible (Standard Black), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">KJV Holy Bible (Standard Black)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">King James</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">KJV Holy Bible (Standard Black)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add KJV Holy Bible (Standard Black) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-cre-for-a-level-new-testament">
              <a className="cl [perspective:900px]" href="/product-page/mk-cre-for-a-level-new-testament">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="MK CRE for A-Level (New Testament), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">MK CRE for A-Level (New Testament)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">MK Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK CRE for A-Level (New Testament)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add MK CRE for A-Level (New Testament) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="st-bernard-cre-book-2">
              <a className="cl [perspective:900px]" href="/product-page/st-bernard-cre-book-2">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="St. Bernard CRE Book 2, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">St. Bernard CRE Book 2</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">St. Bernard</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">St. Bernard CRE Book 2</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add St. Bernard CRE Book 2 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="niv-thinline-bible-leather-like">
              <a className="cl [perspective:900px]" href="/product-page/niv-thinline-bible-leather-like">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="NIV Thinline Bible (Leather-Like), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">NIV Thinline Bible (Leather-Like)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Biblica</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">NIV Thinline Bible (Leather-Like)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="60000">UGX 60,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add NIV Thinline Bible (Leather-Like) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="st-bernard-cre-book-3">
              <a className="cl [perspective:900px]" href="/product-page/st-bernard-cre-book-3">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="St. Bernard CRE Book 3, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">St. Bernard CRE Book 3</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">St. Bernard</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">St. Bernard CRE Book 3</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="18000">UGX 18,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add St. Bernard CRE Book 3 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="tasbih-prayer-beads">
              <a className="cl [perspective:900px]" href="/product-page/tasbih-prayer-beads">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Tasbih (Prayer Beads), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Tasbih (Prayer Beads)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Tasbih (Prayer Beads)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Tasbih (Prayer Beads) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="golden-bells-hymn-book-1">
              <a className="cl [perspective:900px]" href="/product-page/golden-bells-hymn-book-1">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Golden Bells Hymn Book, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Golden Bells Hymn Book</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Golden Bells Hymn Book</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Golden Bells Hymn Book to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="qaida-noorani">
              <a className="cl [perspective:900px]" href="/product-page/qaida-noorani">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Qaida Noorani, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Qaida Noorani</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Qaida Noorani</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="3000">UGX 3,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Qaida Noorani to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="baibuli-entukuvu-luganda-bible">
              <a className="cl [perspective:900px]" href="/product-page/baibuli-entukuvu-luganda-bible">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Baibuli Entukuvu (Luganda Bible), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Baibuli Entukuvu (Luganda Bible)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Baibuli Entukuvu (Luganda Bible)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Baibuli Entukuvu (Luganda Bible) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="revised-standard-version-rsv">
              <a className="cl [perspective:900px]" href="/product-page/revised-standard-version-rsv">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Revised Standard Version (RSV), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Revised Standard Version (RSV)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bible Society</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Revised Standard Version (RSV)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="40000">UGX 40,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Revised Standard Version (RSV) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="an-introduction-to-the-holy-quran-1">
              <a className="cl [perspective:900px]" href="/product-page/an-introduction-to-the-holy-quran-1">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="An Introduction to the Holy Quran, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">An Introduction to the Holy Quran</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">An Introduction to the Holy Quran</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="27000">UGX 27,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add An Introduction to the Holy Quran to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="niv-study-bible-hardcover">
              <a className="cl [perspective:900px]" href="/product-page/niv-study-bible-hardcover">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="NIV Study Bible (Hardcover), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">NIV Study Bible (Hardcover)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Biblica</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">NIV Study Bible (Hardcover)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="85000">UGX 85,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add NIV Study Bible (Hardcover) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="prayer-mat-velvet">
              <a className="cl [perspective:900px]" href="/product-page/prayer-mat-velvet">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Prayer Mat (Velvet), drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Prayer Mat (Velvet)</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Prayer Mat (Velvet)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Prayer Mat (Velvet) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="yassarnal-quran">
              <a className="cl [perspective:900px]" href="/product-page/yassarnal-quran">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Yassarnal Quran, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Yassarnal Quran</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Yassarnal Quran</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="4000">UGX 4,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Yassarnal Quran to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="songs-of-praise-hymn-book">
              <a className="cl [perspective:900px]" href="/product-page/songs-of-praise-hymn-book">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Songs of Praise Hymn Book, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Songs of Praise Hymn Book</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Songs of Praise Hymn Book</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Songs of Praise Hymn Book to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 2</span>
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
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="522">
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

function ImportedSectionBiblesAndFaith() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#7A2E8E", "--t": "#fff" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Bibles and faith</h1>
        <p className="text-[18px]">Bibles, Quran and hymn books</p>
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
