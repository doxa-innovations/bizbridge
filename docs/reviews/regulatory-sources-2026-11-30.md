# BizBridge Ethiopia: regulatory sources and scoped corrections

Checked 2026-11-30. This is a focused evidence review, not a validation of all 519 imported activities. No production records were modified.

## Availability and source provenance

The live `https://biz.doxaplc.com/` returned a Doxa-branded **404 / Service not found** in headless Chrome. Reading and corrections therefore used the local repository. This does not prove the underlying app or database is missing.

The bundled `docs/mor/MOR-Directive-17-2011-Revision-2.pdf` identifies the **Ministry of Trade and Industry**, not the Ministry of Revenues, as issuer. Its cover is dated **Sene 2011 E.C.** (June/July 2019). It supplies activity classifications and separate verification/licensing columns; it is not a universal fee schedule. The repository's historical `mor_code` field name does not establish the issuing ministry or current validity.

MoTRI also publishes a [classification PDF indexed as Directive 556/2013](https://www.motri.gov.et/sites/default/files/resource/556_2013_%E1%8B%A8%E1%8A%A2%E1%89%B5%E1%8B%AE%E1%8C%B5%E1%8B%AB_%E1%8B%A8%E1%8A%95%E1%8C%8D%E1%8B%B5_%E1%88%B5%E1%88%AB_%E1%8D%88%E1%89%83%E1%8B%B5_%E1%88%98%E1%88%B5%E1%8C%AB_%E1%88%98%E1%8B%B0%E1%89%A5_%E1%88%98%E1%88%98%E1%88%AA%E1%8B%AB1.pdf), also [listed by the Ministry of Justice](https://justice.gov.et/en/directives/guide-to-the-ethiopian-business-licensing-department-directive-number-556-2013/). Its scanned body/effective-date page still says Sene 2011 E.C. and lists historical agencies. **Do not infer a new effective date from the filename, or claim that this supersedes 17/2011 without confirmation.** The official PDF was retrieved for read-only inspection despite its server's expired TLS certificate. Public portal metadata alone does not resolve the relationship between these identifiers.

## Distinctions the product and film should preserve

Commercial registration, a business/trade licence, a sector competency certificate, an investment permit, company share capital, and a founder's operating budget are different things. A sector code identifies an activity; it does not itself grant permission to operate. Federal and regional jurisdiction, ownership and the exact activity affect the route.

- [MoTRI trade-licence service](https://www.motri.gov.et/en/service_category/trade-license/view) describes activity licensing, competency evidence and annual renewal. It does not support a universal fee or guaranteed processing time.
- [Commercial Registration and Business Licensing Proclamation 980/2016](https://www.motri.gov.et/sites/default/files/resource/proclamation-no-980_2016_0.pdf), Gazette 5 August 2016, is a core instrument. [MoJ's English listing for amendment 1150/2019](https://justice.gov.et/en/law/commercial-registration-and-business-licensing-amendment-proclamation/) should be read with it, not replaced by the older classification table.
- [business.gov.et's starting-business guidance](https://business.gov.et/business/need/946b03bf-ee08-47c8-9a28-c86129175782) supports a multi-agency journey and case-specific competency checks. Its wording about six-month licence renewal conflicts with MoTRI's annual wording. Do not present that page's deadline as verified law.
- [eTrade](https://etrade.gov.et/) is indexed as MoTRI's online trade-registration/licensing system. Its identity was verified from public indexing; authenticated application flows were not tested.

## Foreign investment: current EIC reference

[EIC's current requirements page](https://www.investinethiopia.gov.et/requirement) gives general project-capital baselines of **USD200,000 wholly foreign-owned / USD150,000 joint venture**. Its **USD100,000 / USD50,000** exceptions cover architectural/engineering work and related technical consultancy, technical testing/analysis, and publishing. These exceptions cannot be assigned to whole construction, business-service or community-service categories. EIC separately points to trade Directive1001/2024 and SEZ Proclamation1322/2024. The page also lists **USD50** for a new investment permit and free TIN service; these are EIC service charges, not all regional business-licence fees. No revision date is exposed; the date above is the check date.

The older [EIC FAQ](https://investethiopia.gov.et/faqs/) still gives a 600-birr investment-licence fee and an old dollar equivalent. Do not mix that older amount into the current portal schedule or call it a current universal charge.

Before: the app automatically labelled three broad categories “reduced tier,” stated ICT/management consultancy/advertising broadly qualified, included unsupported 2026 incentive claims, and showed a stale ETB conversion as a legal threshold.

After: every category returns only a **general-reference** USD200k/150k baseline. Narrow exceptions appear separately and require an activity-specific check. The card distinguishes foreign-investment capital from domestic budgets, fees and share capital; it links directly to the official requirements page. Suggest-page copy no longer gives a fixed ETB legal threshold or unsupported rent inflation example. No invented fees were added.

## Examples of current authority specificity

- [Ethiopian Communications Authority services](https://www.eca.et/services/) and its [Telecommunications Licensing Directive792/2021](https://www.eca.et/wp-content/uploads/2024/05/Telecommunications-Licensing-Directive-No.-792-2021-English.pdf) cover communications licensing. Do not send general telecom applicants to NBE merely because old copy pairs the names. The similarly abbreviated [Ethiopian Construction Authority](https://www.eca.gov.et/) is a different institution.
- [Ethiopian Capital Market Authority licensing](https://ecma.gov.et/licensing/) is its own regulatory route.
- NBE's [Banking Business Proclamation1360/2025](https://nbe.gov.et/wp-content/uploads/2025/03/Banking-Business-Proclamation-No.-13602025.pdf) is dated 12 March 2025. A 2024 banking draft announcement is not evidence that banking, insurance and microfinance were all opened in 2024. The blanket claim was removed; no replacement eligibility claim was guessed.
- The [Ministry of Health regulatory directorate](https://www.moh.gov.et/index.php/directorates/Health_and_Health_Related_Institutions_Regulatory) describes federal health-institution and competency work alongside regional regulators. [Health Service Administration and Regulation Proclamation1362/2025](https://www.moh.gov.et/sites/default/files/2025-05/Proc_1362_Health_Service_Administration_and_Regulation_Proclamation.pdf), Gazette20May2025, is a current reference. Historical FMHACA/HERQA/MOCT/MOWIE labels should not be silently presented as current office referrals.

## Product and video implications

Supported positioning: **“Explore business activities, prepare your questions, compare planning estimates, and export a starting brief. Confirm the current requirements with the issuing authority.”** AI guidance can organize a research workflow; it does not issue permits or replace that confirmation.

Show sources and check dates where they support a specific claim. Keep legacy classifications, official current requirements, and editorial estimates visibly distinct. Unknown fees should remain unknown, not zero. No blanket statement that every listing is current, exhaustive, verified or legally complete is supported by this review.

## Validation

`node --experimental-strip-types --test apps/web/src/seed/data/eic-thresholds.test.mjs`: 5 tests passed on Node22. Tests prevent broad categories from granting reduced thresholds, preserve general-reference status across all nine categories, and reject unknown categories/code-prefix/name matching. Full app typechecking/build is handled by the parent task.
