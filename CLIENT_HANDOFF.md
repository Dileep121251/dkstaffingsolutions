# DK IT Staffing Solutions — Client Handoff

## What was updated

- Rebuilt the visual palette around the supplied DK logo: deep navy, brand blue and orange.
- Added a logo-led opening animation with a reduced-motion fallback.
- Updated the navigation, hero, buttons, cards, page headers, forms and footer for one consistent visual system.
- Added relevant staffing, recruiting, candidate-guidance and consultation imagery without changing the original website copy.
- Connected the Apply Now, Book Consultation, Contact and newsletter forms to FormSubmit.
- Added validation, spam honeypots, confirmation redirects and a branded thank-you page.
- Added responsive layouts, a mobile menu, a skip link and a branded 404 page.
- Added Netlify and Vercel SPA rewrite configuration.

## Before the public launch

The original project contains placeholder business details. Replace these values in `src/utils/constants.ts`:

- `FORMSUBMIT_EMAIL`
- `SITE_PHONE`
- `SITE_EMAIL`
- `SITE_ADDRESS`
- `SITE_HOURS`
- `SOCIAL_LINKS`

FormSubmit requires a one-time activation. Submit any form once, then approve the verification email sent to `FORMSUBMIT_EMAIL`. After activation, submissions will be delivered normally.

## Run locally

```bash
npm install
npm run dev
```

## Production validation

```bash
npm run lint
npm run build
npm run preview
```

The deployable production output is in the `dist` folder.

## Personalized thank-you flow correction
- The existing FormSubmit redirect remains in place for all forms.
- Before submission, relevant form details are saved in session storage and then read by the website thank-you page after redirect.
- The thank-you page now greets applicants/contacts by first name when available.
- It displays a form-specific submission summary without exposing form data in the URL.
- Application, consultation, contact, and newsletter submissions each show different team ownership, support content, and next steps.
- Direct visits or storage-restricted browsers still receive the correct form-specific fallback message.

## Form thank-you redirect

- On the deployed website, forms use FormSubmit's standard POST and redirect through `_next` to `/thank-you?type=...`.
- On localhost (`localhost`, `127.0.0.1`, or IPv6 localhost), the app submits through FormSubmit's AJAX endpoint and redirects itself. This is required because FormSubmit may reject localhost as a custom `_next` destination.
- The submitted form values are stored only in browser `sessionStorage` for the personalized thank-you page and are not placed in the URL.

