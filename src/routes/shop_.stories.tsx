import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.stories.css?raw";

export const Route = createFileRoute("/shop_/stories")({
  head: () => ({ meta: [{ title: "Stories and novels | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Stories and novels | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-2ADM8-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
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
            <a className="flex-none font-medium" aria-current="page" href="#">Stories and novels</a>
            <a className="flex-none font-medium" href="/shop/reference">Dictionaries and atlases</a>
            <a className="flex-none font-medium" href="/shop/stationery">Stationery and more</a>
            <a className="flex-none font-medium" href="/shop/faith">Bibles and faith</a>
            <a className="flex-none font-medium" href="/shop/more">More finds</a>
          </div>
        </nav>
      </header>
      <main id="main">
        <ImportedSectionStoriesAndNovels />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]" />
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>3,149 items</span>
            <label id="bb-customSelect-Qjdbw-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="supply-chain-and-liberalisation-of-the-milk-industry-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/supply-chain-and-liberalisation-of-the-milk-industry-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/9e236b1db701439a.avif" srcSet="/site-assets/9e236b1db701439a.avif 1x, /site-assets/73eb8aa2fc78fe33.avif 2x" alt="Supply Chain and Liberalisation of the Milk Industry in Uganda" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Supply Chain and Liberalisation of the Milk Industry in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Supply Chain and Liberalisation of the Milk Industry in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="africas-inland-fisheries-the-management-challenge">
              <a className="cl [perspective:900px]" href="/product-page/africas-inland-fisheries-the-management-challenge">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/86a96b3e4f50d645.avif" srcSet="/site-assets/86a96b3e4f50d645.avif 1x, /site-assets/67d2cb585f33f3bd.avif 2x" alt="Africas Inland Fisheries: The Management Challenge" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Africas Inland Fisheries: The Management Challenge</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Africas Inland Fisheries: The Management Challenge to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="apollo-milton-obote-what-others-say-1">
              <a className="cl [perspective:900px]" href="/product-page/apollo-milton-obote-what-others-say-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b7155b14e1c0babe.avif" srcSet="/site-assets/b7155b14e1c0babe.avif 1x, /site-assets/ab6f84166e702d3f.avif 2x" alt="Apollo Milton Obote: What Others Say" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Apollo Milton Obote: What Others Say</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Apollo Milton Obote: What Others Say to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="do-i-have-to-kneel">
              <a className="cl [perspective:900px]" href="/product-page/do-i-have-to-kneel">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d146a8efdde3e8a4.avif" srcSet="/site-assets/d146a8efdde3e8a4.avif 1x, /site-assets/7ccd7aeac118ed01.avif 2x" alt="Do I Have to Kneel?" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Do I Have to Kneel?</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="6000">UGX 6,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Do I Have to Kneel? to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="womens-violent-crime-in-uganda-more-sinned-against-than-sinning">
              <a className="cl [perspective:900px]" href="/product-page/womens-violent-crime-in-uganda-more-sinned-against-than-sinning">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d64742e1e821a5da.avif" srcSet="/site-assets/d64742e1e821a5da.avif 1x, /site-assets/353d692ece24a5ca.avif 2x" alt="Womens Violent Crime in Uganda:More Sinned Against than Sinning" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Womens Violent Crime in Uganda:More Sinned Against than Sinning</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Womens Violent Crime in Uganda:More Sinned Against than Sinning to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="aboke-girls-children-abducted-in-northern-uganda">
              <a className="cl [perspective:900px]" href="/product-page/aboke-girls-children-abducted-in-northern-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/585c8e62b017496c.avif" srcSet="/site-assets/585c8e62b017496c.avif 1x, /site-assets/51786f99c577d465.avif 2x" alt="Aboke Girls: Children Abducted In Northern Uganda" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Aboke Girls: Children Abducted In Northern Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Aboke Girls: Children Abducted In Northern Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="memoirs-of-a-mother-1998">
              <a className="cl [perspective:900px]" href="/product-page/memoirs-of-a-mother-1998">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f5349a3ab42714ec.avif" srcSet="/site-assets/f5349a3ab42714ec.avif 1x, /site-assets/03ef39830d15d583.avif 2x" alt="Memoirs of a Mother (1998)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Memoirs of a Mother (1998)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Memoirs of a Mother (1998) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="sour-honey">
              <a className="cl [perspective:900px]" href="/product-page/sour-honey">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d0f56704452a65fc.avif" srcSet="/site-assets/d0f56704452a65fc.avif 1x, /site-assets/37534d4954083608.avif 2x" alt="Sour Honey" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Sour Honey</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Sour Honey to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="no-time-to-mourn-2020">
              <a className="cl [perspective:900px]" href="/product-page/no-time-to-mourn-2020">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/0da30f4d51bc0ee8.avif" srcSet="/site-assets/0da30f4d51bc0ee8.avif 1x, /site-assets/39c82bef72ea5ed7.avif 2x" alt="No Time to Mourn (2020)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">No Time to Mourn (2020)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add No Time to Mourn (2020) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="apollo-milton-obote-what-others-say">
              <a className="cl [perspective:900px]" href="/product-page/apollo-milton-obote-what-others-say">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b7155b14e1c0babe.avif" srcSet="/site-assets/b7155b14e1c0babe.avif 1x, /site-assets/ab6f84166e702d3f.avif 2x" alt="Apollo Milton Obote: What Others Say" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Apollo Milton Obote: What Others Say</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Apollo Milton Obote: What Others Say to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="of-saints-and-scarecrows">
              <a className="cl [perspective:900px]" href="/product-page/of-saints-and-scarecrows">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/8f50824bce34d6d8.avif" srcSet="/site-assets/8f50824bce34d6d8.avif 1x, /site-assets/8f50824bce34d6d8.avif 2x" alt="Of Saints and Scarecrows" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Of Saints and Scarecrows</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="7500">UGX 7,500</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Of Saints and Scarecrows to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="east-african-doctors-a-history-of-the-modern-profession">
              <a className="cl [perspective:900px]" href="/product-page/east-african-doctors-a-history-of-the-modern-profession">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d9bb87f8923736c3.avif" srcSet="/site-assets/d9bb87f8923736c3.avif 1x, /site-assets/4315ce3c2f0e2687.avif 2x" alt="East African Doctors: A History of the Modern Profession" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">East African Doctors: A History of the Modern Profession</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add East African Doctors: A History of the Modern Profession to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="recipe-for-disaster">
              <a className="cl [perspective:900px]" href="/product-page/recipe-for-disaster">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/fd91457c75a57fd3.avif" srcSet="/site-assets/fd91457c75a57fd3.avif 1x, /site-assets/f280f1661bc4422b.avif 2x" alt="Recipe For Disaster" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Recipe For Disaster</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Recipe For Disaster to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="tears-of-hope-2003">
              <a className="cl [perspective:900px]" href="/product-page/tears-of-hope-2003">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/32cda388306eb8f9.avif" srcSet="/site-assets/32cda388306eb8f9.avif 1x, /site-assets/4a88f433d10791f1.avif 2x" alt="Tears Of Hope (2003)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Tears Of Hope (2003)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Tears Of Hope (2003) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="changing-uganda">
              <a className="cl [perspective:900px]" href="/product-page/changing-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/455255877bb1f9d0.avif" srcSet="/site-assets/455255877bb1f9d0.avif 1x, /site-assets/be71ea5ed7212daf.avif 2x" alt="Changing Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Changing Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Changing Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="uganda-at-a-glance">
              <a className="cl [perspective:900px]" href="/product-page/uganda-at-a-glance">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f7dbd2e9de5f1bd3.avif" srcSet="/site-assets/f7dbd2e9de5f1bd3.avif 1x, /site-assets/5f8762c326f88647.avif 2x" alt="Uganda at a Glance" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Uganda at a Glance</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="4500">UGX 4,500</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Uganda at a Glance to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="informal-and-formal-social-protection-systems-in-sub-saharan-africa">
              <a className="cl [perspective:900px]" href="/product-page/informal-and-formal-social-protection-systems-in-sub-saharan-africa">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/f6e0e7629a7ff49d.avif" srcSet="/site-assets/f6e0e7629a7ff49d.avif 1x, /site-assets/d66242eff7372221.avif 2x" alt="Informal and Formal Social Protection Systems in Sub-Saharan Africa" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Informal and Formal Social Protection Systems in Sub-Saharan Africa</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Informal and Formal Social Protection Systems in Sub-Saharan Africa to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="conversations-for-a-dreamer-of-the-dawn">
              <a className="cl [perspective:900px]" href="/product-page/conversations-for-a-dreamer-of-the-dawn">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/88e96b21a5ac451c.avif" srcSet="/site-assets/88e96b21a5ac451c.avif 1x, /site-assets/b93f7fd1bf3f89e3.avif 2x" alt="Conversations for a Dreamer of the Dawn" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Conversations for a Dreamer of the Dawn</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Conversations for a Dreamer of the Dawn to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="governing-uganda-british-colonial-rule-and-its-legacy">
              <a className="cl [perspective:900px]" href="/product-page/governing-uganda-british-colonial-rule-and-its-legacy">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1d0e4da9a77402ab.avif" srcSet="/site-assets/1d0e4da9a77402ab.avif 1x, /site-assets/2bd7a1e6cf15172d.avif 2x" alt="Governing Uganda: British Colonial Rule and its Legacy" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Governing Uganda: British Colonial Rule and its Legacy</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Governing Uganda: British Colonial Rule and its Legacy to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="slavery-in-the-great-lakes-region-of-east-africa">
              <a className="cl [perspective:900px]" href="/product-page/slavery-in-the-great-lakes-region-of-east-africa">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/721eadf81ac04ea5.avif" srcSet="/site-assets/721eadf81ac04ea5.avif 1x, /site-assets/6b8e296a968e5040.avif 2x" alt="Slavery in the Great Lakes Region of East Africa" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Slavery in the Great Lakes Region of East Africa</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="70000">UGX 70,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Slavery in the Great Lakes Region of East Africa to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-kind-gang">
              <a className="cl [perspective:900px]" href="/product-page/the-kind-gang">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/87011be66a889e8e.avif" srcSet="/site-assets/87011be66a889e8e.avif 1x, /site-assets/97d68d662d7b564d.avif 2x" alt="The Kind Gang" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Kind Gang</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="9000">UGX 9,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Kind Gang to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="peoples-and-cultures-of-uganda">
              <a className="cl [perspective:900px]" href="/product-page/peoples-and-cultures-of-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/48792af4ef045fbe.avif" srcSet="/site-assets/48792af4ef045fbe.avif 1x, /site-assets/41f7815ae478c794.avif 2x" alt="Peoples and Cultures of Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Peoples and Cultures of Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="6000">UGX 6,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Peoples and Cultures of Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-first-daughter">
              <a className="cl [perspective:900px]" href="/product-page/the-first-daughter">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/85894e8f4a9b53c7.avif" srcSet="/site-assets/85894e8f4a9b53c7.avif 1x, /site-assets/a7a48ef3aaf59208.avif 2x" alt="The First Daughter" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The First Daughter</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="6000">UGX 6,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The First Daughter to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-invisible-weevil-1998">
              <a className="cl [perspective:900px]" href="/product-page/the-invisible-weevil-1998">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/02a567718571b234.avif" srcSet="/site-assets/02a567718571b234.avif 1x, /site-assets/828168f1a5b1746c.avif 2x" alt="The Invisible Weevil (1998)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Invisible Weevil (1998)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Invisible Weevil (1998) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-defence-of-lawino">
              <a className="cl [perspective:900px]" href="/product-page/the-defence-of-lawino">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ac9df529828cda98.avif" srcSet="/site-assets/ac9df529828cda98.avif 1x, /site-assets/7925b1ac5bff7420.avif 2x" alt="The Defence of Lawino" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Defence of Lawino</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Defence of Lawino to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-alien-woman">
              <a className="cl [perspective:900px]" href="/product-page/the-alien-woman">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/d16b0b568ccf8d29.avif" srcSet="/site-assets/d16b0b568ccf8d29.avif 1x, /site-assets/c67d6e167575ceee.avif 2x" alt="The Alien Woman" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Alien Woman</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Alien Woman to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="footprints-of-the-outsider">
              <a className="cl [perspective:900px]" href="/product-page/footprints-of-the-outsider">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/737328020b65834b.avif" srcSet="/site-assets/737328020b65834b.avif 1x, /site-assets/fd1460a4c0574407.avif 2x" alt="Footprints of The Outsider" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Footprints of The Outsider</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="6000">UGX 6,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Footprints of The Outsider to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="remembering-the-future">
              <a className="cl [perspective:900px]" href="/product-page/remembering-the-future">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1e0527685c213686.avif" srcSet="/site-assets/1e0527685c213686.avif 1x, /site-assets/e36c9f442cc790a8.avif 2x" alt="Remembering The Future" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Remembering The Future</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Remembering The Future to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-official-wife">
              <a className="cl [perspective:900px]" href="/product-page/the-official-wife">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/ee3f322be7ded9eb.avif" srcSet="/site-assets/ee3f322be7ded9eb.avif 1x, /site-assets/cdee522a91ab7d01.avif 2x" alt="The Official Wife" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Official Wife</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Official Wife to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="words-from-a-granary-2001">
              <a className="cl [perspective:900px]" href="/product-page/words-from-a-granary-2001">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/04b8ed70425ca367.avif" srcSet="/site-assets/04b8ed70425ca367.avif 1x, /site-assets/16a3e4edcb406559.avif 2x" alt="Words From A Granary (2001)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Words From A Granary (2001)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Words From A Granary (2001) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-ankole-kingship-controversy">
              <a className="cl [perspective:900px]" href="/product-page/the-ankole-kingship-controversy">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4597d9ef7ef71e0e.avif" srcSet="/site-assets/4597d9ef7ef71e0e.avif 1x, /site-assets/0365d9a26c792814.avif 2x" alt="The Ankole Kingship Controversy" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Ankole Kingship Controversy</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Ankole Kingship Controversy to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-womens-movement-in-uganda-history-challenges-and-prospects">
              <a className="cl [perspective:900px]" href="/product-page/the-womens-movement-in-uganda-history-challenges-and-prospects">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/33b10921376ba0d0.avif" srcSet="/site-assets/33b10921376ba0d0.avif 1x, /site-assets/0f5c86a57c03f9dd.avif 2x" alt="The Womens Movement in Uganda: History Challenges and Prospects" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Womens Movement in Uganda: History Challenges and Prospects</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add The Womens Movement in Uganda: History Challenges and Prospects to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="psychiatry-for-primary-health-care-in-uganda">
              <a className="cl [perspective:900px]" href="/product-page/psychiatry-for-primary-health-care-in-uganda">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1f65cc72051f2b72.avif" srcSet="/site-assets/1f65cc72051f2b72.avif 1x, /site-assets/156e82f559cf0e96.avif 2x" alt="Psychiatry for Primary Health Care in Uganda" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Psychiatry for Primary Health Care in Uganda</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Psychiatry for Primary Health Care in Uganda to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="aida-hurray-for-somo-and-other-stories">
              <a className="cl [perspective:900px]" href="/product-page/aida-hurray-for-somo-and-other-stories">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/0a2caf2e36562b1c.avif" srcSet="/site-assets/0a2caf2e36562b1c.avif 1x, /site-assets/9ffff720ef7ae245.avif 2x" alt="Aida, Hurray for Somo and other stories" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Aida, Hurray for Somo and other stories</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add Aida, Hurray for Somo and other stories to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="how-to-be-a-ugandan">
              <a className="cl [perspective:900px]" href="/product-page/how-to-be-a-ugandan">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/b99c87f52e699a41.avif" srcSet="/site-assets/b99c87f52e699a41.avif 1x, /site-assets/1d7cdc8f54da6d1a.avif 2x" alt="How to be a Ugandan" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">How to be a Ugandan</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12000">UGX 12,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add How to be a Ugandan to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="rs-common-english-similes-and-idioms-1">
              <a className="cl [perspective:900px]" href="/product-page/rs-common-english-similes-and-idioms-1">
                <span className="cv jk aspect-[3/4] [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="RS Common English Similes and Idioms, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">RS Common English Similes and Idioms</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">RS Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">RS Common English Similes and Idioms</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="5000">UGX 5,000</span>
                <button className="add items-center min-h-[44px] no-underline" type="button" aria-label="Add RS Common English Similes and Idioms to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 88</span>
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
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="494">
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

function ImportedSectionStoriesAndNovels() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#FFB8D2", "--t": "#0B1F4B" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Stories and novels</h1>
        <p className="text-[18px]">Readers, novels and plays in many languages</p>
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
