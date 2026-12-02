# Activate the foundation-owned online forms

The existing live forms are linked from the GitHub Pages preview during migration. They depend on the original WordPress hosting and must not be used as the permanent solution.

## One-time owner setup
1. Sign in at https://script.google.com/ with the foundation-controlled Google account (not a volunteer's personal account).
2. Create a project called Pratibha Foundation forms and paste the code from `scripts/create-foundation-forms.gs` into Code.gs. Save and run `createFoundationForms`.
3. Authorise the requested Forms access as the owner. Three draft forms are created; the execution log contains editor and responder links. Re-running a successful setup reuses the drafts.
4. Open each editor. Review field requirements, data collection purpose, privacy notice, retention and who will have access. Address is optional by design; confirm whether a full residential address is actually needed. Contact enquiry includes a message field, whose exact original label was not visible in the public extraction.
5. Publish each form and set responder access to anyone with the link if suitable. Keep editor access and responses restricted to authorised staff. Do not enable response summaries, public spreadsheets or unnecessary sign-in.
6. Test each responder link in a signed-out/incognito window; use dummy data only, confirm receipt in the Forms Responses tab, then delete the test response. Verify the actual staff workflow (including notifications if required).
7. In https://app.pagescms.org/github/byte-weavers/pratibha/main/file/settings, paste the three responder URLs in Volunteer application, Internship application and Contact enquiry. Never paste edit URLs, spreadsheet links, or credentials.
8. Save, verify deployment and repeat the three dummy submission tests through the preview website. Only then mark the form migration complete.

## Owner approval gates
- Verify payment page/recipient and receipt process in Razorpay; do not initiate a payment without permission.
- Supply confirmed social account URLs and approved privacy/terms/refund notices; configure existing CMS fields.
- Confirm consent for published photos, remove temporary slideshow test art if approved, check historic event archive and compare story media.
- Export old WordPress content, media and any form records securely; never copy applicant data into the public repository.
- Verify DNS/email settings and rollback plan. No cutover until approved.

Google Forms is proposed as the no-extra-hosting-cost default; it does not require a custom public form backend. Google account restrictions, storage and usage limits apply. The setup script has not been executed and does not create resources until the owner runs it. Do not share response data or personal information with the public website.

Reference: https://developers.google.com/apps-script/reference/forms

## Owner decision — 2026-12-02
Defer Google Forms activation and any Excel/Google Sheets response integration to final integration. Keep the existing original-site application links and email fallback during the preview stage. The form creation script is retained but must not be executed or connected to a response spreadsheet now. Form submission testing remains a pre-cutover gate. Continue other website parity and design work independently.

## Owner instruction — form integration resumed
The owner requested setup of the original volunteer, internship, contact and event registration forms. The earlier deferral of activation is superseded for form setup; production form activation still requires foundation-account authorization and signed-out submission checks. No response spreadsheet is necessary for initial activation. The existing live WordPress forms remain the transition fallback until actual responder links are configured.

### Email notifications (no additional spreadsheet required)
While signed into the confirmed foundation-controlled Gmail account, open each form editor, choose Responses → More (three dots) → Get email notifications for new responses. Notifications alert the account that enabled them; private responses are viewed in Forms. This is not a promise to send full applicant data by email. Check the recipient and dummy-response notification before launch. See https://support.google.com/docs/answer/139706.

### Event registration
The original homepage linked the 25 December 2025 painting competition to https://pages.razorpay.com/pl_Rna3PgSqMHqPcR/view. This is historical evidence, not a reusable registration destination: the checkout fields, amount and availability could not be verified. Do not attach it to a new event.

For free events, optionally run createFreeEventTemplate in the same Apps Script project. It creates an unpublished reusable template only. Duplicate it for each confirmed event, give it the correct title/date/venue and review event-specific questions, guardian consent where relevant, privacy/retention and permissions. Do not request IDs, financial details or unnecessary personal data. Publish the duplicate, enable notifications and copy its public responder link into the event's Registration link (HTTPS) field in https://app.pagescms.org/github/byte-weavers/pratibha/main/file/events.

For fee-based events, create and verify a new event-specific payment/registration page in the foundation's own Razorpay account instead. Never collect payments or card details in Google Forms. The website registration URL supports either provider; deadline logic hides the link but the owner must also close registration at the provider. The migrated CMS test entry still has a 2026 date and 2025 title/description; confirm real event details before publishing registration links.

### Activation checklist
- [ ] Confirm foundation-controlled account (original public website and current configuration show foundation.pratibha@gmail.com).
- [ ] Run createFoundationForms once, authorize and review three unpublished drafts.
- [ ] Publish approved forms with appropriate responder permissions; keep response summaries and editor access private.
- [ ] Enable native email notifications and verify three signed-out dummy submissions and actual receipt; delete dummy responses.
- [ ] Add the three public responder URLs in CMS settings, verify deployment and test website entry points.
- [ ] For a real event, publish a separate free-event form or verified paid registration page, configure the event URL and confirm cutoff at the provider.
- [ ] Only after all tests and other cutover gates pass, discontinue the legacy form links and original hosting.
