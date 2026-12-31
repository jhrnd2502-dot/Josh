# Joshua Hernandez | Portfolio redesign

This is a complete replacement website for the GitHub Pages repository `josh-portfolio25/Josh`. It is built with plain HTML, CSS and JavaScript. No package installation, build step, API key, or third-party dependency is required.

## Preview locally
1. Extract the ZIP into a folder.
2. Keep `index.html`, `styles.css`, `app.js`, `projects.js`, `views.js`, `views.json`, `assets/`, and `case-studies/` together.
3. Open `index.html` in Chrome, Edge, or another modern browser. Local preview uses the included static reel figures. After deployment the JSON file updates the displayed view figures automatically.

## Publish safely
1. Back up the current repository or create a new branch first. Your original uploaded archive remains unchanged.
2. Copy the contents of this folder into the root of the GitHub repository, replacing the old `index.html` and `views.json` and adding the new files/folders. Do not upload an extra containing folder above `index.html`.
3. Commit the changes to the branch configured under Settings > Pages. Do not change the existing Pages configuration unless needed.
4. Open your existing public URL and check the mobile menu, projects, video playback, certificates, contact email, and individual case study URLs. If you test on a branch before publishing, use a local preview or a separate Pages deployment.

## What changed
- Recruiter-focused hero, original portrait, editorial typography and warm dark color palette.
- Transparent statistics: the four per-reel counts in the original views.json add to 137,240. The original aggregate 157,000 did not reconcile; it is retained as `original_reported_total` only and is not displayed. Verify any additional platform views before including them in a larger aggregate.
- 16 project records, 6 featured initially, category filters, and dedicated case study pages with shareable relative URLs. Professional projects and personal samples are differentiated.
- Local MP4 video player and four-reel playlist navigation, carousel slide viewer, and 11 certificate viewers with original verification links.
- Brand names (text, not unauthorized logos), concise service offerings, biography, career timeline, credentials, and contact section.
- The previous mandatory intro and lengthy scroll-driven story are replaced by a short creative approach section that opens the original left-turn reel. The underlying 60 story frames, all seven video files, certificates, carousel assets and original social preview remain in the assets folder.
- Native dialogs with keyboard focus restoration, reduced-motion support, no autoplay on initial load, semantic HTML, responsive layouts and static case pages.

## Updating the content
- `views.json`: edit the four named reel counts and `updated` date. The homepage and the four video case pages derive the displayed total and individual counts when served over HTTP(S). If the JSON is missing or invalid, static original figures remain. The static fallback copy can be edited in index.html, projects.js and the corresponding case pages when making a larger content revision.
- `projects.js`: data for the case-study dialogs. The corresponding homepage cards in index.html and static case-study HTML pages should also be updated if changing project copy or non-view metrics.
- `styles.css`: all visual styling, responsive breakpoints and the color palette.
- `index.html`: homepage sections, experience, contact, credential cards and navigation.
- `case-studies/`: independently viewable project detail pages.

## Version 2 update and approval checklist
- Added the supplied LinkedIn URL in the contact section and downloadable resume in the hero and contact sections.
- The resume is included unmodified and contains a personal phone number, email address, employer and executive names, and work metrics. Review whether these can be public, or provide a public-safe resume before deploying.
- The current resume reports 24 social accounts across eight brands, 118 articles, 116 localized drafts, and 156,071 combined reel views (December 28, 2026). The four per-reel counts in the original portfolio total 137,240 (December 29, 2026). They may differ in reporting scope; do not combine or substitute the totals without checking the platform analytics. This version displays the smaller per-reel sum and uses the resume figures for account, article and local-draft counts. The 823-draft figure and state breakdown from the previous version are omitted pending confirmation of scope; they remain in the unchanged previous ZIP.
- Do not publish company logos or additional MELKpm media without permission. The existing portfolio also includes employer names, original brand-related reel files, detailed project figures, and a resume with employer-related information. Review the NDA and obtain approval for each retained asset, claim, and project where required. A public social post is not by itself permission to rehost it. If any material is not approved, remove it from both pages and the public repository, including its media assets.

## Before publication / missing material
- Confirm the current availability, job title, and employment dates.
- A LinkedIn URL and the original two-page resume PDF are now included. Testimonials, company logos, a separate showreel, and additional MELKpm videos or analytics are not included. Keep these out until permission or genuine material is available. Existing brand names are text only.
- Verify that any public employer projects, media and certificates remain approved for public sharing. The files already existed in the provided portfolio; this redesign does not verify publication permission or independently audit business results.
- Content was rewritten from the supplied source. Review the drafted case-study wording for accuracy, especially personal contributions and team work.
- Local rendering and interaction tests used Chromium with the exact HTML/CSS/JS and embedded copies of the local assets because direct file and HTTP navigation was blocked in the testing environment. Layouts checked at 320, 390, 650, 768, 1024, and 1440 pixels, no horizontal overflow observed. The tests covered project filters, expand/collapse, a reel playback sample, carousel navigation, certificate navigation and mobile navigation. Local file references checked. Live GitHub deployment, external social/credential destination availability, real network speed and cross-browser/device QA remain to be checked on publication.

## Version 3: Facebook performance report
- New homepage headline: 212,383 total Facebook page views, summed from the three page-wide All views dashboard screenshots for November 29–December 28, 2026. Combined 3-second views: 75,067. The new Results section lists the source figures, individual reported growth percentages and non-follower share. These are page-level figures, not unique reach, not necessarily organic, and not solely attributable to one employee.
- The 137,240 per-reel total remains separate and is never added to the page-wide total. The 156,071 figure from the resume still needs separate reconciliation.
- The raw dashboard screenshots are deliberately excluded from this public-site package, because the internal interface and analytics may be confidential. **Before deploying, obtain approval for the brand names and numerical results in the Results section and homepage, as well as all previously retained work and assets.** If permission is denied, remove the section and navigation link and replace the homepage metric with an approved result. Do not upload private screenshots to a public GitHub repository.
- The new dashboard figures are a fixed, dated snapshot; editing views.json does not change them. Update the new HTML section and headline together when new approved page-wide figures are available.

## Version 4: No paid post boosts
- Added the owner-confirmed absence of paid post boosts to the homepage and Results report. This is a self-reported publishing detail, not an independently verified paid/organic breakdown, nor a claim of zero overall ad spend.
- The newly supplied screenshots show the same Facebook data as Version 3, not Instagram. Totals remain unchanged; do not double-count them. Instagram reporting remains outstanding.
- Original dashboard screenshots remain excluded. Obtain permission for all employer-related metrics and assets before publication.

## Version 5: Instagram and cross-platform reporting
- Instagram Professional Dashboard screenshots: 111,770 views, 71,742 summed viewers, 1,591 interactions, 1,209 summed engaged accounts, 754 profile visits and 1,348 total followers across three accounts. Source selector: last 90 days; exact calendar dates not visible. Followers are existing totals, not new followers.
- Homepage and Results now show 324,153 combined reported views (212,383 Facebook + 111,770 Instagram), with distinct reporting periods. This is not a single 30-day or 90-day total and is not deduplicated reach. No paid post boosts is self-reported, not proof of zero total advertising spend. Individual reel counts remain separate to avoid duplication.
- Source screenshots are intentionally not included in this ZIP. Employer permission for public disclosure of the statistics, brand names, project details, resume and media is still outstanding. Review all files before uploading to a public repository.
- Update the homepage headline, cross-platform overview, individual platform sections and dates together when new approved figures are available. Do not combine different reporting windows without disclosing them.

## Version 7
Added the independent Built to Keep Moving footwear spec ad, original source footage, and a Commercials filter. The Nike disclaimer is displayed outside the video in the project card, viewer and full case study. No Nike client affiliation or campaign performance is implied.
