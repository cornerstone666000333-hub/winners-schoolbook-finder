import type { CSSProperties } from "react";
import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import scanListCSS from "../styles/imported-scan-list.css?raw";
import capturedCSS from "../styles/pages/list.css?raw";

export const Route = createFileRoute("/list")({
  head: () => ({ meta: [{ title: "Snap your school list | Fresh Teacher’s Bookshop, Kampala" }, { name: "description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:title", content: "Snap your school list | Fresh Teacher’s Bookshop, Kampala" }, { property: "og:description", content: "School books, novels and stationery from Fresh Teacher’s Bookshop in Kampala." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const menuRoot0 = useRef<Element | null>(null);

  return (
    <>
      <style>{capturedCSS}</style>
      <style>{scanListCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <a className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" href="#main">Skip to the shop</a>
      <header className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.1)_0px_1px] sticky top-0 z-30 [view-transition-name:hd]" ref={node => { menuRoot0.current = node; }}>
        <div className="in top items-center gap-[clamp(10px,2vw,28px)] mx-auto max-w-[1320px] px-(--in)">
          <a aria-label="Fresh Teacher’s Bookshop, home" href="/">
            <img src="/fresh-teacher-bookshop.svg" alt="Fresh Teacher’s Bookshop" width="140" height="44" />
          </a>
          <form className="sf flex-1 mx-auto max-w-[640px] relative" role="search" action="/shop" method="get">
            <input className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[48px] w-full" id="q" name="q" type="search" placeholder="Search" aria-label="Search the shop" autoComplete="off" defaultValue="" />
            <Link className="cam" to="/list" aria-label="Scan a school list with your camera"><svg viewBox="0 0 48 40" aria-hidden="true"><path d="M17 5h14l4 6h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3h8z" fill="currentColor"></path><circle cx="24" cy="23" r="8" fill="var(--y)"></circle></svg><span>Scan list</span></Link>
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(11,31,75,0.5)_0px_24px_60px_-16px] max-h-[70vh] overflow-x-hidden overflow-y-auto z-5" id="sug" hidden />
          </form>
        </div>
        <nav className="dp" aria-label="Departments">
          <div className="in gap-[4px] mx-auto max-w-[1320px] overflow-x-auto px-(--in) [scrollbar-width:none]">
            <a className="flex-none font-medium" href="#">School list</a>
            <a className="flex-none font-medium" href="/shop/nursery">Nursery</a>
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
        <ImportedSectionSnapTheSchoolList />
      </main>
      <ImportedFooterClosedForTheNight />
      <a className="btn wa bottom-[16px] [box-shadow:rgba(0,0,0,0.533)_0px_10px_24px_-8px] fixed right-[16px] z-25 [@media(width_<=_760px)]:h-[52px] [@media(width_<=_760px)]:w-[52px]" aria-label="Ask on WhatsApp" href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20please%20help%20me%20find%20a%20book." id="wa">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 20l1.4-4.2A8.4 8.4 0 1 1 8.6 19zM8.5 10.5h7M8.5 13.8h4.5" />
        </svg>
        <span>Ask on WhatsApp</span>
      </a>
      <div className="h-px overflow-hidden absolute w-px [clip-path:inset(50%)]" id="say" role="status" aria-live="polite" />
    </>
  );
}

function ImportedSectionSnapTheSchoolList() {
  return (
    <section className="list bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) min-h-[72vh] py-[clamp(36px,5vw,76px)]">
      <div className="in items-start gap-[clamp(24px,5vw,64px)] mx-auto max-w-[1320px] px-(--in)">
        <div className="lf top-[150px]">
          <h1 className="text-[clamp(34px,5.4vw,60px)]">Snap the school list. We tick it off.</h1>
          <p style={{ fontSize: "18px", margin: "14px 0px 18px" }}>Take a photo of the paper from school. We read it, find what we stock and add up the price.</p>
          <label className="snap items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--y) cursor-pointer text-[21px] gap-[16px] justify-center min-h-[84px] py-[14px] px-[22px] relative" id="snap">
            <input className="cursor-pointer inset-0 absolute" type="file" id="ph" accept="image/*" multiple />
            <svg className="flex-none w-[46px]" viewBox="0 0 48 40" aria-hidden="true">
              <path d="M17 5h14l4 6h8a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3h8z" fill="currentColor" />
              <circle cx="24" cy="23" r="9" fill="var(--y)" />
              <circle cx="24" cy="23" r="4.5" fill="currentColor" />
            </svg>
            <b id="snt">Take a photo</b>
          </label>
          <div className="items-center gap-[18px] grid-cols-[92px_minmax(0px,1fr)] mt-[16px]" id="rd" hidden>
            <div className="pic bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white h-[116px] overflow-hidden relative">
              <img className="object-cover" id="pim" alt="Your list" />
              <i className="[box-shadow:rgba(226,24,59,0.6)_0px_0px_16px_5px]" />
            </div>
            <div>
              <b id="rt" role="status">Reading your list</b>
              <span className="br bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffff40] h-[10px] mt-[10px] overflow-hidden">
                <i id="rb" />
              </span>
            </div>
          </div>
          <p className="sm text-[15px]">Printed lists read best, laid flat in good light. The photo stays on your phone. Handwritten? <a href="https://wa.me/256701575379?text=Hello%20Fresh%20Teacher%E2%80%99s%20Bookshop%2C%20here%20is%20a%20photo%20of%20my%20school%20list.%20Please%20price%20it%20for%20me." id="wap">Send the photo on WhatsApp</a> and a person will price it.</p>
          <h2 className="or" id="orh">Or type or paste it</h2>
          <textarea className="[background:repeating-linear-gradient(rgb(255,255,255)_0px,rgb(255,255,255)_35px,rgb(185,211,255)_35px,rgb(185,211,255)_36px)_local] py-0 px-[18px] resize-y w-full" id="lt" aria-label="School list, one item on each line" spellCheck={false} defaultValue={"MK Primary Mathematics Book 5\nMK Primary English Book 5\nMK Integrated Primary Science Book 5\nCasio FX-991ES\nPoster colours\nMoran primary school atlas\n2 x Pencil HB"} />
        </div>
        <div id="out">
          <ul className="gap-[10px] list-none m-0 p-0" id="res">
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/b19c8ae49ddf8db5.avif" srcSet="/site-assets/b19c8ae49ddf8db5.avif 1x, /site-assets/217eab3edbf7a519.avif 2x" alt="MK Primary Mathematics Pupil’s Book 5" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/mk-primary-mathematics-pupil-s-book-5">MK Primary Mathematics Pupil’s Book 5</a>
                <small className="mt-[3px]">UGX 27,000 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/3e1cdc20571da187.avif" srcSet="/site-assets/3e1cdc20571da187.avif 1x, /site-assets/38ea25a83fcf64e8.avif 2x" alt="MK Primary English Pupil’s Book 5" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/mk-primary-english-pupil-s-book-5">MK Primary English Pupil’s Book 5</a>
                <small className="mt-[3px]">UGX 24,500 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/c50c0a68fbdeaeff.avif" srcSet="/site-assets/c50c0a68fbdeaeff.avif 1x, /site-assets/187a0162d9a63e6e.avif 2x" alt="MK Integrated Primary Science Pupil’s Book 5" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/mk-integrated-primary-science-pupil-s-book-5">MK Integrated Primary Science Pupil’s Book 5</a>
                <small className="mt-[3px]">UGX 27,000 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/47715b30b02030d9.avif" srcSet="/site-assets/47715b30b02030d9.avif 1x, /site-assets/eb806e507ab7be1e.avif 2x" alt="Casio FX-991ES Plus" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/casio-fx-991es-plus">Casio FX-991ES Plus</a>
                <small className="mt-[3px]">UGX 90,000 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/8e3eafe8bf2faf43.avif" srcSet="/site-assets/8e3eafe8bf2faf43.avif 1x, /site-assets/c4808370db25b4be.avif 2x" alt="Doms Poster Colours (12 Shades)" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/doms-poster-colours-12-shades">Doms Poster Colours (12 Shades)</a>
                <small className="mt-[3px]">UGX 25,000 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv ph items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white justify-center overflow-visible">
                <img className="shadow-none max-h-[64px] max-w-[48px]" src="/site-assets/65be00cecea1c00f.avif" srcSet="/site-assets/65be00cecea1c00f.avif 1x, /site-assets/6099317f471d17f9.avif 2x" alt="Moran Uganda Primary School Atlas" loading="lazy" decoding="async" />
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/moran-uganda-primary-school-atlas">Moran Uganda Primary School Atlas</a>
                <small className="mt-[3px]">UGX 22,000 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
            <li className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white gap-[14px] grid-cols-[52px_minmax(0px,1fr)_auto] leading-[1.35] min-h-[86px] pt-[10px] pr-[16px] pb-[10px] pl-[12px]">
              <span className="cv jk tag [box-shadow:rgba(0,0,0,0.533)_10px_0px_12px_-9px_inset,rgba(11,31,75,0.5)_0px_14px_22px_-10px] flex-col overflow-hidden pt-[24%] pr-[10%] pb-[10%] pl-[10%] text-left [container-type:inline-size]" style={{ "--k": "#5148E0", "--t": "#fff", "--a": "#FFC629" } as CSSProperties} role="img" aria-label="Evolution Pencil (HB), drawn jacket">
                <span className="jt font-extrabold tracking-[-0.02em] leading-[1.08] wrap-anywhere relative z-1 [hyphens:auto]">Evolution Pencil (HB)</span>
                <span className="jb font-medium leading-[1.2] mt-auto relative z-1">Bic</span>
              </span>
              <span>
                <a className="font-medium wrap-anywhere" href="/product-page/evolution-pencil-hb">Evolution Pencil (HB)</a>
                <small className="mt-[3px]">2 × UGX 500 <button className="min-h-[40px] underline" type="button">Not this one? Next</button></small>
              </span>
              <svg className="tick h-[32px] w-[32px]" viewBox="0 0 30 30" role="img" aria-label="Found">
                <path className="fill-none" d="M5 16l7 7L25 7" />
              </svg>
            </li>
          </ul>
          <div className="sum items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--v) bottom-0 flex-wrap gap-y-[10px] gap-x-[22px] sticky">
            <div className="mr-auto">
              <span id="ls">7 of 7 found</span>
              <b className="text-[26px] leading-[1.1]" data-p="216500" id="lp">UGX 216,500</b>
            </div>
            <button className="btn" id="la" type="button">Put them in the bag</button>
          </div>
        </div>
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
      <div className="in gap-y-[36px] gap-x-[clamp(24px,4vw,64px)] mx-auto max-w-[1320px] py-[clamp(40px,6vw,72px)] px-(--in)">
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
      <div className="in end text-[14px] mx-auto max-w-[1320px] px-(--in) [padding-block:0px_104px]">Fresh Teacher’s Bookshop, Kampala. You pay in Uganda shillings; other currencies are a guide. <a href="https://www.exchangerate-api.com">Rates by Exchange Rate API</a></div>
    </footer>
  );
}
