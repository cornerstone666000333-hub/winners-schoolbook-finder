import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/shop.secondary.css?raw";

export const Route = createFileRoute("/shop_/secondary")({
  head: () => ({ meta: [{ title: "Secondary, O level | Winners Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:title", content: "Secondary, O level | Winners Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Winners Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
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
          <span style={{ flex: "0 0 auto" }}><a className="hd" href="/help">Help and delivery</a>{" "}<label className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" htmlFor="cur" id="bb-customSelect-LXFgN-label">Show prices in</label><select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--n) min-h-[44px]" id="cur" defaultValue="UGX"><option value="UGX">UGX</option><option>USD</option><option>GBP</option><option>EUR</option><option>KES</option><option>TZS</option><option>RWF</option><option>AED</option><option>CAD</option></select></span>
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
            <a className="flex-none font-medium" aria-current="page" href="#">Secondary, O level</a>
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
        <ImportedSectionSecondaryOLevel />
        <div className="in mx-auto max-w-[1320px] px-(--in)">
          <div className="fl gap-[14px] [padding-block:24px_30px]">
            <div className="chips gap-[8px] [@media(max-width:620px)]:mx-[calc(var(--in)*-1)] [@media(max-width:620px)]:overflow-x-auto [@media(max-width:620px)]:py-[4px] [@media(max-width:620px)]:px-(--in) [@media(max-width:620px)]:[scrollbar-width:none]" aria-label="Class">
              <a className="[@media(max-width:620px)]:flex-none" aria-current="true" href="#">All classes</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=S1">S1</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=S2">S2</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=S3">S3</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?class=S4">S4</a>
            </div>
            <div className="chips s gap-[8px] [@media(max-width:620px)]:mx-[calc(var(--in)*-1)] [@media(max-width:620px)]:overflow-x-auto [@media(max-width:620px)]:py-[4px] [@media(max-width:620px)]:px-(--in) [@media(max-width:620px)]:[scrollbar-width:none]" aria-label="Subject">
              <a className="[@media(max-width:620px)]:flex-none" aria-current="true" href="#">All subjects</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=English">English (226)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Languages">Languages (194)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Entrepreneurship">Entrepreneurship (94)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Physics">Physics (90)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Mathematics">Mathematics (90)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Biology">Biology (81)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=History">History (81)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Geography">Geography (73)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Chemistry">Chemistry (71)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Agriculture">Agriculture (63)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Religious+Education">Religious Education (57)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Art">Art (21)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Computer+Studies">Computer Studies (16)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Literature">Literature (15)</a>
              <a className="[@media(max-width:620px)]:flex-none" href="?subject=Science">Science (6)</a>
            </div>
          </div>
          <div className="ct items-center flex-wrap font-semibold gap-[12px] justify-between mb-[26px]">
            <span>1,336 items</span>
            <label id="bb-customSelect-BGKg1-label">Sort by <select className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white min-h-[46px] py-0 px-[16px]" id="so" defaultValue=""><option value="">Our order</option><option value="low">Lowest price</option><option value="high">Highest price</option><option value="az">A to Z</option></select></label>
          </div>
          <div className="grid gap-y-[clamp(22px,3vw,38px)] gap-x-[clamp(14px,2vw,28px)] grid-cols-[repeat(auto-fill,minmax(min(200px,45%),1fr))]">
            <article className="card flex-col" data-s="all-about-food">
              <a className="cl [perspective:900px]" href="/product-page/all-about-food">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/1fba910583729b47.avif" srcSet="/site-assets/1fba910583729b47.avif 1x, /site-assets/f6fc654bf362cd7e.avif 2x" alt="All About Food" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">All About Food</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35900">UGX 35,900</span>
                <button className="add" type="button" aria-label="Add All About Food to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-english-student-s-book-2-second-edition">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-english-student-s-book-2-second-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/c9685010c85608d1.avif" srcSet="/site-assets/c9685010c85608d1.avif 1x, /site-assets/c9685010c85608d1.avif 2x" alt="MK Secondary English Student’s Book 2 (Second Edition)" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary English Student’s Book 2 (Second Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary English Student’s Book 2 (Second Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-geography-student-s-book-2-north-america">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-geography-student-s-book-2-north-america">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/bb4966cd4eed4213.avif" srcSet="/site-assets/bb4966cd4eed4213.avif 1x, /site-assets/1245d84bfb5289ca.avif 2x" alt="MK Secondary Geography Student’s Book 2: North America" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Geography Student’s Book 2: North America</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Geography Student’s Book 2: North America to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-biology-student-s-book-2-second-edition">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-biology-student-s-book-2-second-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/0d40c7243f238f7a.avif" srcSet="/site-assets/0d40c7243f238f7a.avif 1x, /site-assets/610a056c21b21243.avif 2x" alt="MK Secondary Biology Student’s Book 2 (Second Edition)" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Biology Student’s Book 2 (Second Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Biology Student’s Book 2 (Second Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-english-student-s-book-4-second-edition">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-english-student-s-book-4-second-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/289c472392007f19.avif" srcSet="/site-assets/289c472392007f19.avif 1x, /site-assets/289c472392007f19.avif 2x" alt="MK Secondary English Student’s Book 4 (Second Edition)" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary English Student’s Book 4 (Second Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary English Student’s Book 4 (Second Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-english-student-s-book-1-first-edition">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-english-student-s-book-1-first-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4bcd9407219ae68d.avif" srcSet="/site-assets/4bcd9407219ae68d.avif 1x, /site-assets/4bcd9407219ae68d.avif 2x" alt="MK Secondary English Student’s Book 1 (First Edition)" fetchPriority="high" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary English Student’s Book 1 (First Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary English Student’s Book 1 (First Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-english-student-s-book-3-second-edition">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-english-student-s-book-3-second-edition">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/4597115d7db5e869.avif" srcSet="/site-assets/4597115d7db5e869.avif 1x, /site-assets/6fb05f0fc71d0839.avif 2x" alt="MK Secondary English Student’s Book 3 (Second Edition)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary English Student’s Book 3 (Second Edition)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary English Student’s Book 3 (Second Edition) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="passing-o-level-geography">
              <a className="cl [perspective:900px]" href="/product-page/passing-o-level-geography">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/9fd92ac971af603c.avif" srcSet="/site-assets/9fd92ac971af603c.avif 1x, /site-assets/0d1dead38fbbea16.avif 2x" alt="Passing O’ Level Geography" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Passing O’ Level Geography</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add" type="button" aria-label="Add Passing O’ Level Geography to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-chinese-learner-s-book-2-competence-based">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-chinese-learner-s-book-2-competence-based">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/95e2993e40c6f71f.avif" srcSet="/site-assets/95e2993e40c6f71f.avif 1x, /site-assets/382e0dacffd6acf8.avif 2x" alt="MK Secondary Chinese Learner’s Book 2 (Competence Based)" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Chinese Learner’s Book 2 (Competence Based)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="24000">UGX 24,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Chinese Learner’s Book 2 (Competence Based) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-geograph-student-s-book-1">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-geograph-student-s-book-1">
                <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center my-0 mx-auto overflow-visible">
                  <img className="[box-shadow:rgba(11,31,75,0.5)_0px_14px_22px_-10px] max-h-full max-w-full" src="/site-assets/222c001ac4c1aa93.avif" srcSet="/site-assets/222c001ac4c1aa93.avif 1x, /site-assets/971dc6a1ce8990a7.avif 2x" alt="MK Secondary Geograph Student’s Book 1" loading="lazy" decoding="async" />
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Geograph Student’s Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Geograph Student’s Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="flys-never-take-chances-by-nicodemus-oketcho">
              <a className="cl [perspective:900px]" href="/product-page/flys-never-take-chances-by-nicodemus-oketcho">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="FLYS: Never Take Chances by Nicodemus Oketcho, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">FLYS: Never Take Chances by Nicodemus Oketcho</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">FLYS: Never Take Chances by Nicodemus Oketcho</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="7000">UGX 7,000</span>
                <button className="add" type="button" aria-label="Add FLYS: Never Take Chances by Nicodemus Oketcho to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fundamentals-of-economics-by-mwesigwa">
              <a className="cl [perspective:900px]" href="/product-page/fundamentals-of-economics-by-mwesigwa">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Fundamentals of Economics by Mwesigwa, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fundamentals of Economics by Mwesigwa</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fundamentals of Economics by Mwesigwa</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="28000">UGX 28,000</span>
                <button className="add" type="button" aria-label="Add Fundamentals of Economics by Mwesigwa to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="the-kind-gang-by-bob-kisiki">
              <a className="cl [perspective:900px]" href="/product-page/the-kind-gang-by-bob-kisiki">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="The Kind Gang by Bob Kisiki, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">The Kind Gang by Bob Kisiki</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">The Kind Gang by Bob Kisiki</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="10000">UGX 10,000</span>
                <button className="add" type="button" aria-label="Add The Kind Gang by Bob Kisiki to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longhorn-secondary-islamic-religious-education-teacher-s-guide-senior-1-1">
              <a className="cl [perspective:900px]" href="/product-page/longhorn-secondary-islamic-religious-education-teacher-s-guide-senior-1-1">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Longhorn Secondary Islamic Religious Education Teacher’s Guide Senior 1, drawn jacket">
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Longhorn Secondary Islamic Religious Education Teacher’s Guide Senior 1</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Longhorn Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longhorn Secondary Islamic Religious Education Teacher’s Guide Senior 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add" type="button" aria-label="Add Longhorn Secondary Islamic Religious Education Teacher’s Guide Senior 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-lugbarati-for-uganda-secondary-schools-learner-s-book-1-1">
              <a className="cl [perspective:900px]" href="/product-page/fountain-lugbarati-for-uganda-secondary-schools-learner-s-book-1-1">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 1, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 1</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="emma">
              <a className="cl [perspective:900px]" href="/product-page/emma">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0B1F4B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Emma, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Emma</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Vast Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Emma</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="17000">UGX 17,000</span>
                <button className="add" type="button" aria-label="Add Emma to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="ebitontome-ebisenekerevu">
              <a className="cl [perspective:900px]" href="/product-page/ebitontome-ebisenekerevu">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Ebitontome ebisenekerevu, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Ebitontome ebisenekerevu</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Ebitontome ebisenekerevu</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
                <button className="add" type="button" aria-label="Add Ebitontome ebisenekerevu to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-commerce-student-s-book-2-by-mukasa">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-commerce-student-s-book-2-by-mukasa">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="MK Secondary Commerce Student’s Book 2 by Mukasa, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">MK Secondary Commerce Student’s Book 2 by Mukasa</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">2</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">MK Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Commerce Student’s Book 2 by Mukasa</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Commerce Student’s Book 2 by Mukasa to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="active-physics-s-1-1">
              <a className="cl [perspective:900px]" href="/product-page/active-physics-s-1-1">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Active Physics S.1, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Active Physics S.1</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Active Physics S.1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add Active Physics S.1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="ordinary-level-chemistry-by-okwee-david">
              <a className="cl [perspective:900px]" href="/product-page/ordinary-level-chemistry-by-okwee-david">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label="Ordinary Level Chemistry by Okwee David, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Ordinary Level Chemistry by Okwee David</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Jescho Publishers Limited</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Ordinary Level Chemistry by Okwee David</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="28000">UGX 28,000</span>
                <button className="add" type="button" aria-label="Add Ordinary Level Chemistry by Okwee David to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longhorn-secondary-physics-book-3">
              <a className="cl [perspective:900px]" href="/product-page/longhorn-secondary-physics-book-3">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Longhorn Secondary Physics Book 3, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Longhorn Secondary Physics Book 3</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">3</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Longhorn Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longhorn Secondary Physics Book 3</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add Longhorn Secondary Physics Book 3 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="longhorn-secondary-history-and-political-education-tg-senior-4-by-ismail-ddumba">
              <a className="cl [perspective:900px]" href="/product-page/longhorn-secondary-history-and-political-education-tg-senior-4-by-ismail-ddumba">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Longhorn Secondary History and Political Education TG Senior 4 by Ismail Ddumba, drawn jacket">
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Longhorn Secondary History and Political Education TG Senior 4 by Ismail Ddumba</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">4</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Longhorn Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Longhorn Secondary History and Political Education TG Senior 4 by Ismail Ddumba</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add Longhorn Secondary History and Political Education TG Senior 4 by Ismail Ddumba to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mine-boy-2">
              <a className="cl [perspective:900px]" href="/product-page/mine-boy-2">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#0E7FA8", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Mine Boy, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Mine Boy</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Vast Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Mine Boy</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="15000">UGX 15,000</span>
                <button className="add" type="button" aria-label="Add Mine Boy to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="st-bernard-history-learners-book-4">
              <a className="cl [perspective:900px]" href="/product-page/st-bernard-history-learners-book-4">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="St Bernard History Learners book 4, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">St Bernard History Learners book 4</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">4</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">St. Bernard Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">St Bernard History Learners book 4</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add" type="button" aria-label="Add St Bernard History Learners book 4 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="madulo-co">
              <a className="cl [perspective:900px]" href="/product-page/madulo-co">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#E3173E", "--t": "#fff", "--a": "#FFB8D2" } as CSSProperties} role="img" aria-label={"Madulo & Co, drawn jacket"}>
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Madulo &amp; Co</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Vast Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Madulo &amp; Co</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="14000">UGX 14,000</span>
                <button className="add" type="button" aria-label={"Add Madulo & Co to bag"}>Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-physics-teacher-s-guide-book-2-second-edition-by-wabwire">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-physics-teacher-s-guide-book-2-second-edition-by-wabwire">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="MK Secondary Physics Teacher’s Guide Book 2 (Second Edition) by Wabwire, drawn jacket">
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">MK Secondary Physics Teacher’s Guide Book 2 (Second Edition) by Wabwire</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">2</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">MK Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary Physics Teacher’s Guide Book 2 (Second Edition) by Wabwire</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary Physics Teacher’s Guide Book 2 (Second Edition) by Wabwire to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-islamic-religious-education-for-uganda-sec-sch-learner-s-book-1-1">
              <a className="cl [perspective:900px]" href="/product-page/fountain-islamic-religious-education-for-uganda-sec-sch-learner-s-book-1-1">
                <span className="cv jk j4 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Fountain Islamic Religious Education for Uganda Sec Sch Learner’s Book 1, drawn jacket">
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Islamic Religious Education for Uganda Sec Sch Learner’s Book 1</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Islamic Religious Education for Uganda Sec Sch Learner’s Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add" type="button" aria-label="Add Fountain Islamic Religious Education for Uganda Sec Sch Learner’s Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="kiu">
              <a className="cl [perspective:900px]" href="/product-page/kiu">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Kiu, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Kiu</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Kiu</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12800">UGX 12,800</span>
                <button className="add" type="button" aria-label="Add Kiu to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="robinson-crusoe-1">
              <a className="cl [perspective:900px]" href="/product-page/robinson-crusoe-1">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Robinson Crusoe, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Robinson Crusoe</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Vast Publishers</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Robinson Crusoe</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="17000">UGX 17,000</span>
                <button className="add" type="button" aria-label="Add Robinson Crusoe to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="nzembimazze">
              <a className="cl [perspective:900px]" href="/product-page/nzembimazze">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FF7A3D", "--t": "#0B1F4B", "--a": "#fff" } as CSSProperties} role="img" aria-label="Nzembimazze, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Nzembimazze</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Nzembimazze</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="22000">UGX 22,000</span>
                <button className="add" type="button" aria-label="Add Nzembimazze to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="mk-secondary-cre-learner-s-book-1-competence-based">
              <a className="cl [perspective:900px]" href="/product-page/mk-secondary-cre-learner-s-book-1-competence-based">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="MK Secondary CRE Learner’s Book 1 (Competence Based), drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">MK Secondary CRE Learner’s Book 1 (Competence Based)</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Winners’ Bookshop</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">MK Secondary CRE Learner’s Book 1 (Competence Based)</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="19000">UGX 19,000</span>
                <button className="add" type="button" aria-label="Add MK Secondary CRE Learner’s Book 1 (Competence Based) to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-arabic-for-uganda-secondary-schools-learner-s-book-1-1">
              <a className="cl [perspective:900px]" href="/product-page/fountain-arabic-for-uganda-secondary-schools-learner-s-book-1-1">
                <span className="cv jk j1 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Fountain Arabic for Uganda Secondary Schools Learner’s Book 1, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Arabic for Uganda Secondary Schools Learner’s Book 1</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">1</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Arabic for Uganda Secondary Schools Learner’s Book 1</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="30000">UGX 30,000</span>
                <button className="add" type="button" aria-label="Add Fountain Arabic for Uganda Secondary Schools Learner’s Book 1 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="active-biology-s-3-1">
              <a className="cl [perspective:900px]" href="/product-page/active-biology-s-3-1">
                <span className="cv jk j3 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFB8D2", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Active Biology S.3, drawn jacket">
                  <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Active Biology S.3</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">3</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Oxford University Press</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Active Biology S.3</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="20000">UGX 20,000</span>
                <button className="add" type="button" aria-label="Add Active Biology S.3 to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="masomo-ya-msingi-wa-kiswahili-kitabu-cha-pili-by-m-rwabushaija">
              <a className="cl [perspective:900px]" href="/product-page/masomo-ya-msingi-wa-kiswahili-kitabu-cha-pili-by-m-rwabushaija">
                <span className="cv jk j2 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#FFC629", "--t": "#0B1F4B", "--a": "#E3173E" } as CSSProperties} role="img" aria-label="Masomo ya Msingi wa Kiswahili Kitabu Cha Pili by M. Rwabushaija, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Masomo ya Msingi wa Kiswahili Kitabu Cha Pili by M. Rwabushaija</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Brand</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Masomo ya Msingi wa Kiswahili Kitabu Cha Pili by M. Rwabushaija</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="12300">UGX 12,300</span>
                <button className="add" type="button" aria-label="Add Masomo ya Msingi wa Kiswahili Kitabu Cha Pili by M. Rwabushaija to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-physics-for-uganda-secondary-schools-learner-s-book-4-by-richard-oriada">
              <a className="cl [perspective:900px]" href="/product-page/fountain-physics-for-uganda-secondary-schools-learner-s-book-4-by-richard-oriada">
                <span className="cv jk [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Fountain Physics for Uganda Secondary Schools Learner’s Book 4 by Richard Oriada, drawn jacket">
                  <span className="jt s font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Physics for Uganda Secondary Schools Learner’s Book 4 by Richard Oriada</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">4</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Physics for Uganda Secondary Schools Learner’s Book 4 by Richard Oriada</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="35000">UGX 35,000</span>
                <button className="add" type="button" aria-label="Add Fountain Physics for Uganda Secondary Schools Learner’s Book 4 by Richard Oriada to bag">Add</button>
              </div>
            </article>
            <article className="card flex-col" data-s="fountain-lugbarati-for-uganda-secondary-schools-learner-s-book-4">
              <a className="cl [perspective:900px]" href="/product-page/fountain-lugbarati-for-uganda-secondary-schools-learner-s-book-4">
                <span className="cv jk j0 [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col my-0 mx-auto max-w-full overflow-hidden pt-[13%] pr-[9%] pb-[8%] pl-[15%] text-left [container-type:inline-size]" style={{ "--k": "#087A5B", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 4, drawn jacket">
                  <span className="jt m font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 4</span>
                  <span className="jn bottom-[13%] font-extrabold leading-[0.8] absolute right-[7%]">4</span>
                  <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Fountain Publishers Ltd</span>
                </span>
                <h3 className="line-clamp-3 text-[16px] font-medium overflow-hidden">Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 4</h3>
              </a>
              <div className="cb items-center flex-wrap gap-[8px] justify-between mt-auto">
                <span className="pr text-[17px] font-extrabold whitespace-nowrap" data-p="25000">UGX 25,000</span>
                <button className="add" type="button" aria-label="Add Fountain Lugbarati for Uganda Secondary Schools Learner’s Book 4 to bag">Add</button>
              </div>
            </article>
          </div>
          <nav className="pn items-center font-semibold gap-[12px] justify-center mt-[54px]" aria-label="Pages">
            <span>Page 1 of 38</span>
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
      <dialog data-import-mobile-style={"0"} hidden={openMenu0 === "observed-0" ? undefined : (true)} open={openMenu0 === "observed-0" ? true : (false)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? { transform: "translate(0px)" } : ({ transform: "translate(0px)", display: "none" })} id="bag" aria-labelledby="bh" data-site-import-observed-popup="" data-site-import-responsive="556">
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

function ImportedSectionSecondaryOLevel() {
  return (
    <section className="lh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--c) overflow-clip py-[clamp(28px,4.4vw,60px)] relative" style={{ "--c": "#E3173E", "--t": "#fff" } as CSSProperties}>
      <div className="in mx-auto max-w-[1320px] px-(--in)">
        <h1 className="text-[clamp(34px,5.4vw,60px)]">Secondary, O level</h1>
        <p className="text-[18px]">S1 to S4 and UCE</p>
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
