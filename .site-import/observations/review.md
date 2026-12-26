# Winners Bookshop import review

Imported routes: `/`, `/list`, `/shop/nursery`, `/shop/primary`, `/shop/secondary`.
Source and preview top views were inspected at 1280×1800 and 390×844. All five captures succeeded. The source uses horizontally scrolling department links on phones, not a hamburger menu. Original internal destinations, queries and fragments remain on the preview origin; external WhatsApp, telephone and map destinations are preserved.

## Repairs
- Removed capture-tool custom-select wrappers which duplicated the native currency and sorting controls and expanded the top bar.
- Restored interactive opening/closing of the home book jackets.
- Retained empty-bag opening and closing; added Escape focus return and focus on the bag close control.
- Preserved line breaks in the school-list example.

## Partial import limitations
- All five pages: search suggestions and search results are not connected; currency selection does not convert prices.
- Home and catalogue pages: Add buttons do not create a cart; checkout and the filled-cart next steps are not connected. Source observations of Add sometimes changed the count but still rendered an empty bag, so these are not proof of an operational source checkout.
- `/list`, both layouts: image selection is present, but photo reading, matching changed text, alternate item selection and putting results in the bag are not connected. Captured matching results are static examples, not live results.
- All three catalogue pages, both layouts: class and subject links preserve query destinations but do not change the captured products; sorting and page-two links do not load new products.
- Product detail routes, remaining departments and footer information pages were not imported. Their paths are preserved but they show the app's not-found page.
- Home: original CSS book-drop and book-opening motion remains; scroll-driven class-ladder and decorative book-row movement are not fully reproduced. Captured decorative positions remain static. No video or canvas playback controls were found in the imported pages.
- Source/preview initial screenshots include transient source fade-in states; settled preview content stays visible. No pinned sections were converted into normal flow.

This is a partial visual import, not a connected working store. Compilation passed after the final route edits and the existing routing test passed.

Final preview control replay passed on all five routes at both viewport sizes for empty-bag opening, Close, Escape with focus return, and preserved department link destinations. Home jacket toggling passed. Final fresh top screenshots confirm the repaired currency and sorting layouts. Footer visibility was checked after wheel input with a direct landmark scroll; continuous wheel-to-bottom replay was not completed reliably for every page, so that check remains partial.
