# BiGSAM Global Logistics

A responsive logistics website and customer portal built with React, TypeScript,
Vite, Tailwind CSS, and Motion for React.

## Local development

Requirements: Node.js 22.12 or newer and npm 11.

```bash
npm ci
cp .env.example .env.development.local
npm run dev:local
```

Open `http://127.0.0.1:3001`. The address `0.0.0.0` is a listen address,
not a browser address.

To test from a phone or another computer on the same network, run
`npm run dev:lan` and open the Network URL printed by Vite. Keep the API at
`http://127.0.0.1:5120` on the development computer.

The tracking page is connected to the BiGSAM API. Customers can enter their
immutable `BGL…INV` invoice number and see only movements that staff reviewed
and published. The site does not receive or display the underlying MSC
container, bill-of-lading, or booking number.

The API owns every public event and customer-safe phrase. This website does not
call MSC directly and never exposes container, bill-of-lading, booking, draft,
or raw carrier data.

For local development, the Vite proxy sends `/api` to
`VITE_DEV_API_TARGET` (default `http://127.0.0.1:5120`). In production, set
`VITE_API_BASE_URL` to the public BiGSAM API origin, or serve the website and API
behind the same origin and leave it empty.

The website sends `X-BiGSAM-App-Environment` on API requests. Use `local`
locally and `production` for a production bundle; the backend rejects an
accidental cross-environment connection.

Development settings live only in `.env.development.local`. Production reads
`.env.production` (copied from `.env.production.example`) and never loads the
development proxy target.

## Release checks

```bash
npm run check
npm audit --omit=dev --audit-level=high
npm run preview:production
```

A reproducible Nginx container is included:

```bash
docker build -t bigsamgl-customer-web .
```

Customer sign-up, sign-in, email verification, password reset, session refresh,
profile changes, notification choices, shipment summary, and tracking use the
authoritative API. Registration safely links an exact existing client identity
or stops when ownership needs staff review. Access tokens stay in memory and
the rotating refresh token remains in an HttpOnly browser cookie. Never put MSC
or other private API credentials in client-side environment variables.

Team workflow and public-data boundaries are documented in `CONTRIBUTING.md`.
