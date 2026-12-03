# Original-site parity review
Reviewed 2026-12-02 against publicly accessible original pages and current repository source. This is not a certification of complete parity: the new preview could not be directly retrieved by the public web tool, and protected forms/payment systems have not been tested end to end.

| Area | Status | Evidence / action |
|---|---|---|
| Header donation | Restored | Original https://pratibhafoundation.org/ links to https://rzp.io/l/t3OSu3Qa8; same URL in CMS. Visible desktop and mobile. |
| Footer action | Restored | Original recurring donation and volunteering invitation, now shared on all pages. |
| Main pages | Present | Home, about, project, SKY, SWWA, COAT, gallery, team, volunteer, internship, contact; extra events, stories, partnership, donate and search pages. |
| Programmes | Main content represented | Original mission, learning models/activities, approach and objectives retained as edited prose. Not a verbatim text migration. |
| Impact and supporters | Present | Existing four counts and seven logos in settings; owner to verify figures and logo labels. |
| Gallery | Present | Original 15 albums / 82 photos migrated; gallery bulk upload supported. |
| Team photographs | Restored | All seven portraits mapped by the named original team-page widgets to the already migrated local WebP assets. Optional CMS images and testimonies remain editable. |
| Volunteer application | OPEN | Original https://pratibhafoundation.org/volunteer/ includes name, address, number, qualifications, organisation, availability and skills. Preview links to original form, with email fallback. Foundation-owned draft setup ready; activate and test before cutover. |
| Internship application | OPEN | Original https://pratibhafoundation.org/internship-program/ includes name, address, number, qualification, university, duration and start date. Preview links to original form; independent submission replacement still requires activation and testing. |
| Contact form | OPEN | Original https://pratibhafoundation.org/contact/ includes name, email, number and submission fields; preview links to original form and email until independent form configured. |
| Donation checkout | OPEN | Exact original URL retained, but recipient, live checkout and receipts not independently verified. No payment attempted. |
| Social media | IMPLEMENTED | Exact Facebook, Instagram, LinkedIn and X anchors recovered from original home/contact HTML on 3 December 2026 (audit run 47165420645); header/footer icons and CMS links added. Account ownership and platform-side availability still require owner confirmation. |
| Historic painting event | Intentional difference | Original homepage promotes 25 December 2025 competition; new site records it as past, no active registration. Confirm archive and whether new event is planned. |
| Slider and story imagery | REVIEW | Existing original images plus temporary illustrated test slides preserved per owner content freeze; verify remove test slides before production, and compare original story/slider imagery and copy in detail. |
| Search and responsive UI | Present | Automated site and browser tests; direct visual comparison and accessibility review remain pending. |
| Legal, privacy, consent | OPEN | Confirm notices, published image consent, form processing and refund policies. |
| Domain cutover | BLOCKED | Keep original site and DNS unchanged until functional parity gates and owner approval. |

Do not claim full parity while any OPEN or REVIEW item remains. Do not submit personal data to the repository or publish credentials. The approved Editorial theme and CMS are preserved.

## Form migration implementation
See [form activation guide](forms-activation.md). Original forms are temporarily linked from the preview; all three final public responder URLs are configurable through Pages CMS. Setup script creates unpublished Google Forms drafts under the foundation owner account. No applicant data, credentials or response links are committed. A same-domain guard prevents the original-form link from looping if accidentally served after cutover. All form, payment, policy, social and consent gates remain open pending owner verification.

## Owner decision — 2026-12-02
Defer Google Forms activation and any Excel/Google Sheets response integration to final integration. Keep the existing original-site application links and email fallback during the preview stage. The form creation script is retained but must not be executed or connected to a response spreadsheet now. Form submission testing remains a pre-cutover gate. Continue other website parity and design work independently.

## Final design refinement
Approved hybrid programme carousel replaces the image-only rotation; three existing programme photographs are used, temporary test artwork is no longer displayed in the active slider, and all previous assets remain archived. One optional campaign is disabled until an owner supplies valid dates and content. Social links, consent, form integration, payment verification and domain cutover remain final-integration tasks.

## Event management enhancement
One Events CMS entry manages event details, upcoming homepage area and optional promotions. The original historic event remains archived; no current event has been announced. External registration links and final forms remain owner-verified integration gates.

## Form integration resumed
Original public volunteer, internship and contact form fields reconfirmed on 2026-12-02. The original event registration linked to a historical Razorpay page, not a verified active form for a future event. The foundation-owned Apps Script creates three unpublished forms, plus an optional separate free-event template; actual provider activation and response/notification checks require the owner's Google/Razorpay account. No new responder URL has yet been configured. DNS remains unchanged.

Owner approved one master response workbook with distinct native Google Forms response tabs. Script updated; creation, authorization, permissions and real submission tests remain pending in the foundation account. This supersedes the earlier spreadsheet deferral.

The three permanent website forms have been changed to native theme-matched HTML and no longer redirect to the original website. A private direct-to-Sheets Apps Script backend is prepared; actual deployment, owner approval, privacy review and signed-out end-to-end submissions remain pending. No DNS changes.

## Current checkpoint — 2 December 2026
See [SESSION_HANDOFF.md](SESSION_HANDOFF.md) for authoritative current status. Permanent forms are now native HTML; no old-site redirects. Full browser tests and Pages deployment passed run 46929202678; actual backend activation and signed-out submission checks remain pending. All three promotion settings and homepage feature are enabled for the owner’s current test event, whose 2026 date still conflicts with 2025 title/description; confirm or archive before launch. This supersedes earlier statements about old-form links and archived event state above.
