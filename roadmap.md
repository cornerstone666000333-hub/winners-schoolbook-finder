# Current work
- [x] Restore and verify the search-bar Scan list link and animated monkey across all 30 imported pages.
- [x] Restore and verify the original falling-book entrance and flying-book scroll scene, including low-data fallback.
- [x] Connect all departments, search, filters, sorting and pagination to the merged 29,450-item catalog.
- [ ] Provide every product page with original styling, options and quantity controls.
- Currency display and the header bag have been removed at the owner’s request.
- [ ] Verify animations, browsing, prices and bag on desktop and phone.
- [ ] Live payment checkout is outside this request and requires separate integration. School-list matching has been removed at the owner’s request.

## Catalog enrichment (current request)
- [x] Extract and validate all public source book details.
- [x] Preserve existing products and conservatively deduplicate source records with provenance.
- [x] Generate 24-item browse, compact search and bounded detail JSON shards; retain missing prices.
- [x] Verify shard readers, mappings, data integrity and existing preview.

## Shelf counts (current request)
- [x] Replace imported homepage shelf numbers and introduction total with merged catalog totals without changing the original design.
- [x] Verify all original records, partner records, department pages and shelf counts agree.

## Preview catalog loading (current request)
- [x] Forward the preview access cookie to same-origin catalog requests and log failures without exposing credentials.
- [x] Archive the legacy snapshot outside public/ and remove unused browse shards; public/ is now 11,942 files.
- [x] Verify all 29,450 records, every department, book details, production build and phone browsing.

## Direct browser catalog loading (current request)
- [x] Replace catalog server calls with cached browser reads of existing JSON shards.
- [x] Verify all departments, pagination, filters, search, details, missing books, and direct network requests on desktop and phone.

## Catalog loading speed (current request)
- [x] Keep the shop header, title, filters and sort control visible with static card placeholders while JSON loads.
- [x] Remove the manifest request from ordinary and filtered browsing; load search indexes together only when needed.
- [x] Keep department, class, search and homepage shelf navigation inside the app so Query can reuse cached shards.
- [x] Verify loading states, 24-book pages, search, navigation and phone layout in Chromium; all 17 app tests pass.

## Fresh Teacher’s Bookshop (current request)
- [x] Remove class and subject tag rows from all 11 shop pages.
- [x] Rebrand page headings, headers, footers and browser titles while preserving layout and catalog.
- [x] Check every department, all-books and school-list pages, homepage shelf navigation, and phone layout.
- [ ] Replace imported contact details once the owner supplies Fresh Teacher’s number, email and location.

## Header and School list cleanup
- [x] Remove the delivery/currency bar and header bag with its empty panel from every imported page.
- [x] Remove the School list monkey and imported status, phone-number buttons, address/map and opening hours.
- [x] Verify all 31 page headers and the School list layout on desktop and phone; all 17 existing tests pass.

## Homepage and school-list removal
- [x] Remove Just in and all school-list fields, links, camera shortcuts, monkeys and promotions; redirect old bookmarks to the shop.
- [x] Remove the visible book animation pause/play control and change the cover to Fresh Readers, preserving safeguards.
- [x] Verify all page headers, homepage, old-link redirect, desktop/phone layouts and animation.
