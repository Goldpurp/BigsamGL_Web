# Contributing to the BiGSAM customer website

This site is the public customer experience. It may display only information
returned by public API endpoints and must not contain staff, finance, provider,
or raw carrier data.

## Start locally

Use Node.js 22.12 or newer and npm 11.

```bash
npm ci
cp .env.example .env.development.local
npm run dev
```

`VITE_USE_MOCK_TRACKING` must remain `false` for integrated and production
builds. Mock tracking exists only for an explicitly selected visual demo.

## Change workflow

1. Work on a short-lived branch and keep each pull request focused.
2. Confirm the public API response before changing a tracking view.
3. Test desktop and mobile layouts, keyboard navigation, loading, not-found,
   rate-limit, and service-unavailable states.
4. Run `npm run check` and `npm audit --omit=dev --audit-level=high`.
5. Require review for tracking, contact information, analytics, cookies,
   security headers, or dependency changes.

## Code boundaries

- `src/components` owns customer-facing views.
- `src/lib` owns public API access and safe response mapping.
- The site calls `GET /api/public/tracking/invoice/{invoiceNumber}`.
- The API controls customer-visible wording and publication.
- The site must never call MSC directly or reveal a container, bill of lading,
  booking reference, draft movement, internal note, or raw carrier payload.

Every `VITE_*` value is public browser code. Never add credentials, private
contact lists, mail-provider keys, or MSC credentials here.
