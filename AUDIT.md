# Professional Polish Audit

## Phase 0 — Project understanding

### Stack

- **Customer website (`ui/website`):** React 19, Vite 7, React Router 7, Tailwind CSS 4 (`@tailwindcss/vite`), Radix UI primitives, Lucide icons, Axios, React Hook Form, Sonner.
- **Admin CMS (`ui/admin`):** React 19, Vite 7, React Router 7, Tailwind CSS 4 (`@tailwindcss/postcss`), Radix UI primitives, Lucide icons, Axios, React Hook Form, React Quill (`react-quill-new`), Sonner.
- **Backend (`server`):** Express 5, Mongoose 9, JWT, bcryptjs, Nodemailer, Cloudinary.
- **Data layer:** REST API calls from each frontend (`axios` / `fetch`) backed by Mongoose models/controllers.

### Product and audience

RepairHub is a repair-services marketplace where customers browse repair categories, search verified technician profiles, submit repair requests, and track appointments. Technicians register, list services and availability, and manage incoming requests. The Admin CMS manages bookings, dynamic pages, and site content.

### Route and screen map

**Website**
- `/` — Home (hero, category grid, how it works, FAQs, booking modal)
- `/about` — About
- `/contact` — Contact and direct repair request form
- `/find-technician` — Searchable/filterable technician directory
- `/technician-profile/:id` — Technician profile and service booking form
- `/technician-register` — Multi-step technician onboarding wizard
- `/auth` — Customer sign-in / registration
- `/customer-dashboard` — Protected customer appointments dashboard
- `/technician-dashboard` — Protected technician workspace dashboard
- `/:slug` — Dynamic CMS page
- `*` — Not found page

**Admin CMS**
- `/login` — Admin sign-in
- `/` — Dashboard overview
- `/webpages` — Core & dynamic CMS webpage management
- `/home`, `/about`, `/contact` — Section content editors
- `/booking` — Booking requests management
- `/settings` — Profile & website settings

### Additional issues discovered in this deeper audit

- **Critical styling bugs:**
  - `ui/admin/src/index.css` was missing `--destructive-foreground`, `--success-foreground`, `--warning-foreground`, `--info-foreground`, elevation shadows, motion durations, z-index, and font tokens.
  - `ui/admin/src/components/ui/ThemeToggle.jsx` used `text-gray-200` and `hover:bg-gray-700`, making the toggle label nearly invisible on the light header.
  - `ui/website/src/components/ui/button.jsx` and multiple website pages used `text-background` on primary/destructive buttons instead of semantic `text-primary-foreground` / `text-destructive-foreground`.
  - `ui/website/src/components/ui/Badge.jsx` mapped `success` and `info` variants to `primary` instead of semantic tokens.
  - Light-mode semantic text tokens needed stronger contrast to meet WCAG 2.1 AA (≥ 4.5:1).
- **Functional & HTML bugs:**
  - `ui/admin/src/pages/About.jsx` and `Contact.jsx` omitted `type="button"` on Add/Remove buttons inside `<form>`, causing clicks on Trash2/Add to submit the form.
  - `ui/admin/src/pages/Booking.jsx` had invalid HTML (`<p>` containing `<div>`), missing `key` on `<TableRow>`, wrong `colSpan={4}` on a 6-column table, typo `"Are your sure"`, a clickable `<Trash2>` icon instead of a `<Button>`, and hardcoded light-only colors (`bg-gray-100`, `text-gray-600`, `bg-white`, `text-purple-600`).
  - `ui/admin/src/pages/Webpages.jsx` and `ui/website/src/components/Footer.jsx` used `key={page.id}` instead of MongoDB's `page._id`.
  - `ui/admin/src/pages/Settings.jsx` had `import { Trash2 }` placed at the bottom of the file and commented-out code.
  - `ui/admin/src/pages/Dashboard.jsx` used `<a href="/booking">` instead of SPA `<Link to="/booking">`.
- **Template leftovers & UX gaps:**
  - `ui/admin/src/pages/Login.jsx` contained default shadcn example copy ("Sofia Davis"), dead GitHub OAuth button, broken `/terms` & `/privacy` links, and a 3-second fake timeout.
  - `ui/website/src/pages/TechnicianRegister.jsx` was 929 lines of inline `style={{...}}` with no `WebLayout`, non-responsive 2-column grids, `"Daniel Carter"` / `"john@example.com"` placeholders, missing `htmlFor` label bindings, direct `localStorage` calls, and `window.location.href` redirects.
  - `ui/admin` pages used native `window.confirm()` dialogs instead of accessible `AlertDialog` confirmations.
  - `ui/admin` shipped as a single 809.18 kB JS bundle with no route-level code splitting.
  - Duplicate `ui/admin/src/components/ui/StatsCard.jsx`, empty `ui/admin/src/resources/string.js`, and unused `ui/admin/public/vite.svg` remained in the tree.
  - Neither app included a proper RepairHub SVG favicon or explicit Inter webfont loading.

---

## Changes completed by phase

### Phase 1 — Design system foundation
- Aligned light and dark semantic tokens in both `ui/website/src/index.css` and `ui/admin/src/index.css` around the existing RepairHub sky-blue brand (`#0369a1` light / bright sky dark).
- Added missing semantic foreground pairs (`destructive-foreground`, `success-foreground`, `warning-foreground`, `info-foreground`), typography (`Inter` + monospace fallback), 4/8px spacing, radius, elevation shadows, motion durations/easing, and z-index tokens.
- Tuned light/dark semantic hues for WCAG 2.1 AA contrast (≥ 4.5:1) and added dark-mode styles for `ReactQuill` in the admin CMS.
- Added RepairHub SVG favicons (`public/favicon.svg`), Inter font links, and refined meta descriptions in both `index.html` files.
- Cleaned `ui/admin/src/resources/designSystem.js` (removed raw hex status colors) and added shared `getBookingStatusMeta()` covering the full backend status enum.
- Removed unused `ui/admin/src/resources/string.js`, `ui/admin/public/vite.svg`, and duplicate `ui/admin/src/components/ui/StatsCard.jsx`.

### Phase 2 — Components
- Fixed `ui/admin/src/components/ui/ThemeToggle.jsx` to use semantic tokens, proper contrast in both themes, `type="button"`, and dynamic `aria-label`.
- Standardized `Button` in both apps with semantic foreground tokens, active micro-interaction, clear focus-visible rings, and a built-in `loading` prop (`aria-busy` + spinner).
- Standardized `Badge` in both apps with true semantic `success`, `warning`, `info`, `destructive`, `secondary`, and `outline` variants.
- Upgraded `ui/website/src/components/ui/EmptyState.jsx` to use Lucide `<Inbox>` iconography and semantic surface styling.
- Added shared `ui/website/src/components/BookingStatusBadge.jsx` (removing duplicated `StatusBadge` definitions across dashboards).
- Added shared `ui/website/src/components/CategoryIcon.jsx` to replace mismatched OS emojis in `ServiceCard` and `BookingForm` with crisp Lucide icons.
- Added reusable `ui/admin/src/components/ConfirmDialog.jsx` (accessible Radix `AlertDialog`) to replace native `window.confirm()`.
- Added `ui/website/src/lib/formatters.js` and `ui/admin/src/lib/formatters.js` for consistent currency, integer, date, time, date-time, and pluralization formatting.

### Phase 3 — Layout & UX
- Added route-level lazy loading + Suspense fallback in `ui/admin/src/App.jsx`, cutting the main admin JS bundle from **809.18 kB** (warning) to **351.62 kB** (no warnings).
- Upgraded `ui/admin/src/components/Layout.jsx` with skip-to-content link, `aria-current="page"`, RepairHub branding, breadcrumb trail for subpages (`/home`, `/about`, `/contact` under Webpages), accessible `SheetTitle`, and semantic sidebar tokens.
- Upgraded `ui/admin/src/pages/Dashboard.jsx` and `ui/admin/src/components/BookingsTable.jsx` with `<Link>` navigation, formatted metrics/dates, search + status filters, responsive horizontal table scroll, clear "Sample preview" badge, and empty filter reset actions.
- Rebuilt `ui/admin/src/pages/Booking.jsx`, `Webpages.jsx`, `Home.jsx`, `About.jsx`, `Contact.jsx`, `Settings.jsx`, and `Login.jsx`:
  - Full dark-mode compatibility via semantic tokens.
  - Loading skeletons, empty states with actions, error banners with retry, and disabled/loading submit buttons.
  - Fixed `type="button"` on form helper buttons so adding/removing features or FAQs no longer submits the parent form.
  - Replaced `window.confirm()` with `ConfirmDialog`.
  - Replaced template copy and dead OAuth button in `Login.jsx` with clean RepairHub CMS branding and validation.
  - Moved bottom-of-file import and removed commented-out code in `Settings.jsx`.
- Rebuilt `ui/website/src/pages/TechnicianRegister.jsx` with `WebLayout`, shared Tailwind/Radix components, responsive single/multi-column layouts, proper `htmlFor` bindings, inline validation, `useAuth().login()`, and SPA navigation.
- Polished `Home.jsx` (Escape closes booking modal, Lucide icons), `BookingForm.jsx` (responsive step indicator, Lucide icons, formatted review date/time), `About.jsx`, `Contact.jsx` (unified brand header banner, retry actions, loading button), `FindTechnician.jsx`, `TechnicianProfile.jsx`, `UserDashboard.jsx`, `TechnicianDashboard.jsx`, `Auth.jsx`, `DynamicWebpage.jsx`, `Footer.jsx`, and `NotFoundPage.jsx`.

### Phase 4 — Data, formatting, and copy
- Removed remaining template/placeholder text (`Sofia Davis`, `john@example.com`, `Daniel Carter` / `Olivia Martin` input placeholders, `admin@example.com` in CMS).
- Applied `formatCurrency`, `formatNumber`, `formatDate`, `formatTime`, `formatDateTime`, and `pluralize` consistently across both apps.
- Standardized sentence-case UI labels, removed emoji UI chrome (`👋`, category emojis in cards/wizard), and fixed typos (`"Are your sure"`).
- Marked preview-only admin screens (`Dashboard`, `Home`, `Settings`) with clear `Sample preview` / `Local preview` badges so sample data is never mistaken for live database records.
- Preserved all API endpoints, request/response contracts, routes, and database schemas.

### Phase 5 — Accessibility & quality
- Verified zero remaining `console.log`, `window.confirm`, `bg-gray-*`, `text-gray-*`, `bg-white`, `john@example`, `Sofia Davis`, `asdf`, or `lorem ipsum` matches across `ui/website/src` and `ui/admin/src`.
- Added `aria-label` on icon-only controls, `aria-current="page"` / `aria-current="step"`, `role="alert"` / `role="status"` on error/feedback banners, proper `htmlFor` bindings on all inputs, semantic table markup, and skip links in both apps.
- Maintained `prefers-reduced-motion: reduce` and visible `:focus-visible` outlines globally.
- Removed unused imports (`CloudCog` in `Webpages.jsx`, `Loader2` in `FindTechnician.jsx`, `Copy`/`Link`/`Button` in `DynamicWebpage.jsx`).
- Fixed `key={page._id ?? page.slug}` in `Webpages.jsx` and `Footer.jsx`, and `key={booking._id || index}` in `Booking.jsx`.

---

## Files touched

**Website (`ui/website`)**
- `index.html`, `public/favicon.svg`, `src/index.css`
- `src/resources/designSystem.js`
- `src/lib/formatters.js` *(new)*
- `src/components/BookingStatusBadge.jsx` *(new)*, `src/components/CategoryIcon.jsx` *(new)*
- `src/components/ui/button.jsx`, `src/components/ui/Badge.jsx`, `src/components/ui/EmptyState.jsx`
- `src/components/BookingForm.jsx`, `src/components/Footer.jsx`, `src/components/NotFoundPage.jsx`, `src/components/ServiceCard.jsx`
- `src/pages/About.jsx`, `src/pages/Auth.jsx`, `src/pages/Contact.jsx`, `src/pages/DynamicWebpage.jsx`
- `src/pages/FindTechnician.jsx`, `src/pages/Home.jsx`, `src/pages/TechnicianDashboard.jsx`
- `src/pages/TechnicianProfile.jsx`, `src/pages/TechnicianRegister.jsx`, `src/pages/UserDashboard.jsx`

**Admin CMS (`ui/admin`)**
- `index.html`, `public/favicon.svg`, `src/index.css`, `src/App.jsx`
- `src/resources/designSystem.js`
- `src/lib/formatters.js` *(new)*
- `src/components/ConfirmDialog.jsx` *(new)*
- `src/components/ui/button.jsx`, `src/components/ui/badge.jsx`, `src/components/ui/ThemeToggle.jsx`
- `src/components/BookingsTable.jsx`, `src/components/Layout.jsx`
- `src/pages/About.jsx`, `src/pages/Booking.jsx`, `src/pages/Contact.jsx`
- `src/pages/Dashboard.jsx`, `src/pages/Home.jsx`, `src/pages/Login.jsx`
- `src/pages/Settings.jsx`, `src/pages/Webpages.jsx`

**Removed unused/duplicate files**
- `ui/admin/src/resources/string.js`
- `ui/admin/public/vite.svg`
- `ui/admin/src/components/ui/StatsCard.jsx`

*(Earlier staged polish changes in `server/scripts/seed.js` and `ui/admin/src/components/ErrorBoundary.jsx` / `ThemeProvider.jsx` were preserved.)*

---

## Verification

- `npm --prefix ui/website run build`: **passed**
- `npm --prefix ui/website run lint`: **passed** (0 errors, 0 warnings)
- `npm --prefix ui/admin run build`: **passed** (main chunk reduced from `809.18 kB` → `351.62 kB`, no chunk-size warning)
- `npm --prefix ui/admin run lint`: **passed** (0 errors, 0 warnings)

## Remaining issues and recommended next steps

1. **Connect real backend auth & persistence for admin CMS:** `Login.jsx`, `Dashboard.jsx` metrics, `Home.jsx` sliders/services/reviews, and `Settings.jsx` still operate as local previews until wired to authenticated admin endpoints.
2. **Real-browser responsive QA:** Run a running dev/staging environment through visual checks at 360px, 768px, 1280px, and 1536px in both light and dark modes (including modal focus trapping, mobile menu drawer, and table scroll).
3. **Owner-approved brand content:** Replace the items noted in `ui/website/src/data/siteContent.js` (`contentToConfirm`) with approved service areas, warranty/pricing details, social URLs, and owned photography.
4. **Sanitize CMS rich text HTML:** `DynamicWebpage.jsx` renders CMS HTML via `dangerouslySetInnerHTML`; add DOMPurify before exposing CMS editing to untrusted roles.
5. **Update browserslist/baseline data** when convenient to clear informational build notices.
