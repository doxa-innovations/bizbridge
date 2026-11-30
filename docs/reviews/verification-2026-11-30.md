# BizBridge local release verification

The work was verified against a separate localhost PostgreSQL database. No production database, DNS, secrets or storage were changed.

- Production build and TypeScript checks pass on the installed Next.js 15.5.18 / Node 22.23.4 environment.
- Nineteen focused tests pass: calculator arithmetic and unknowns, export safety, research briefs, report-file access, source-code conflicts, and foreign-investment threshold scope.
- Eleven local endpoint checks pass for report files: free files remain public; paid/draft files deny anonymous access; only a verified, unexpired request owner receives paid bytes. Wrong-owner, pending and expired requests are denied. Fixtures were removed afterward.
- Chrome checks verified mobile homepage, directory, data notes and research-request layout; no overflow or page errors. Actual calculator Markdown and brief/template downloads preserve their inputs and uncertainty.
- Five fresh-browser rounds verify typed café search, both matching detail pages, browser back and category navigation. Search completed in 485–501 ms with two matches. All 80 recorded RSC responses returned 200; no hydration errors, failed responses or horizontal overflow.

The navigation defect had two parts: per-request bookmark authentication conflicted with static sector-detail generation, and automatic route loading boundaries could strand client transitions after a successful RSC response. Detail pages now render dynamically; the two public sector loading boundaries were removed. Search keeps its current results visible until the next response is ready.

The bundled classification source contains 519 rows, 518 unique codes and two conflicting activities using code 21112. Fresh imports skip that conflict; 517 unambiguous active records were reviewed locally. Existing production records are preserved. This is not a claim that all classifications, authority names, fees or eligibility rules are current.

Hosting remains unverified: `biz.doxaplc.com` returned a Doxa-branded 404 through Cloudflare. GitHub has old failed Vercel deployments; the current intended Vercel project and access are still needed. No new Vercel check or preview appeared on the review branch during this session.

Production R2 delivery was not exercised. Existing payment screenshots and legacy custom-file references use public Media; see `DEPLOY-RECOVERY.md` for the retained limitation and separate migration requirement. The new public brief does not upload screenshots or accept payment.
