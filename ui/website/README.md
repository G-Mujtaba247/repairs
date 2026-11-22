# RepairHub website

RepairHub is a React website for browsing repair categories, finding technicians, and submitting repair requests. Customers can use the customer dashboard, while technicians can register and access a technician dashboard.

## Live demo

Not configured yet. Add the deployed website URL here when one is available.

## Screenshots

No approved screenshots are currently checked in. Capture real screenshots of:

- Home page at mobile and desktop widths
- Technician search, including loading, results, empty, and error states
- Repair request form and confirmation
- Light and dark themes

Store approved WebP captures under `public/screenshots/` and link them here.

## Features

- Browse mobile phone, computer, tablet, and appliance repair categories
- Search technician profiles and filter the directory
- Register and sign in as a customer or technician
- Submit repair requests from the home and contact pages
- View protected customer and technician dashboards
- Load About, Contact, and CMS page content from the API
- Switch between light and dark themes

## Tech stack

- React 19 and Vite 7
- React Router 7
- Tailwind CSS 4
- Radix UI components and Lucide icons
- Axios for API requests
- React Hook Form for contact form state

## Folder structure

```text
src/
  components/     Shared page components and UI primitives
  context/        Authentication and theme providers
  data/           Website copy and content awaiting owner confirmation
  layouts/        Shared website layout
  lib/            Validation and utility helpers
  pages/          Route-level pages
  resources/      Design tokens, repair categories, and API paths
  services/       API client
```

The backend is in the repository's `server/` directory.

## Updating website content

- Edit homepage and About/Contact copy in `src/data/siteContent.js`.
- Edit repair categories and issue lists in `src/resources/designSystem.js`.
- About, Contact, and dynamic CMS page content is fetched from the backend API.
- Do not add made-up testimonials, team identities, service guarantees, locations, or social URLs. The items still needing owner confirmation are listed in `src/data/siteContent.js`.

This is a repair-services marketplace, not a portfolio. There is no project gallery or project URL schema in this website.

## Setup

From this directory:

```sh
npm ci
npm run dev
```

The frontend defaults to `http://localhost:5000` for its API. To point it at another backend, set `VITE_SERVER_BASE_PATH` in a local `.env` file:

```dotenv
VITE_SERVER_BASE_PATH=http://localhost:5000
```

Do not commit credentials or secrets. Start and configure the backend separately; authenticated pages and API-backed content require a reachable server.

## Checks

```sh
npm run lint
npm run build
npm run preview
```

## Deployment

1. Set `VITE_SERVER_BASE_PATH` to the deployed API base URL (without the `/api/v1` suffix).
2. Run `npm ci` and `npm run build`.
3. Publish the generated `dist/` directory to a static host.
4. Configure the host to serve `index.html` for client-side routes such as `/about` and `/find-technician`.
5. Configure the backend for the deployed website origin, then verify registration, sign-in, technician search, repair requests, and CMS content against that environment.
