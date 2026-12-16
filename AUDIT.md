# Professional Polish Audit

## Phase 0 — Project understanding

### Stack

- **Customer website:** React 19, Vite 7, React Router 7, Tailwind CSS 4, Radix UI primitives, Lucide icons, Axios, React Hook Form, Sonner, and `next-themes`.
- **Admin CMS:** React 19, Vite 7, React Router 7, Tailwind CSS 4, Radix UI primitives, Lucide icons, Axios, React Hook Form, Moment, React Quill, and Sonner.
- **Backend:** Express 5, Mongoose 9, JWT, bcrypt, Nodemailer, Cloudinary, and local environment configuration.
- **Data layer:** REST API calls from each frontend plus Mongoose-backed server models/controllers.

### Product and audience

RepairHub is a repair-services marketplace where customers browse repair categories, find technicians, submit requests, and manage their account. Technicians can register and maintain a technician-facing dashboard. The admin CMS manages repair CMS content and booking operations. The primary audience is customers and technicians, with content administrators as a secondary audience.

### Route and screen map

**Website**

- `/` — Home
- `/about` — About
- `/contact` — Contact
- `/find-technician` — Technician search
- `/technician-profile/:id` — Technician profile
- `/technician-register` — Technician registration
- `/auth` — Sign-in/registration
- `/customer-dashboard` — Protected customer dashboard
- `/technician-dashboard` — Protected technician dashboard
- `/:slug` — Dynamic CMS page
- `*` — Not found

**Admin CMS**

- `/login` — Admin login
- `/` — Dashboard
- `/webpages` — CMS page management
- `/home`, `/about`, `/contact` — Section-specific content editors
- `/booking` — Booking management
- `/settings` — Settings

**Shared website components**

- `WebLayout`, `Navbar`, `Footer`
- `BookingForm`, `HeroSection`, `FAQSection`, `HowItWorksSection`, `ServiceCard`
- Loading, error boundary, protected route, not-found, and Radix-style UI primitives

**Shared admin components**

- `Layout`, `Sidebar`, `StatsCard`, `BookingsTable`
- Radix-style UI primitives for cards, dialogs, dropdowns, tables, tabs, forms, and feedback

### Baseline checks

- Website build passes.
- Website lint passes.
- Admin dependencies are not currently installed in `ui/admin/node_modules`, so baseline admin build and lint cannot start (`vite` and `eslint` are not recognized). Dependencies must be restored before validation.
- Git worktree was clean before the polish pass.

## Audit findings

### Visual inconsistencies

- The website and admin use two different token implementations and visual styles despite sharing a RepairHub brand.
- The admin combines old Tailwind-style utility components with newer Radix/`shadcn` primitives, producing different radii, colors, spacing, and interaction behavior.
- The admin dashboard is nested through `Layout`, but also renders its own legacy fixed `Sidebar` and `ml-64` wrapper, creating duplicated navigation and layout spacing.
- Several admin pages use plain white/gray utility colors and fixed shadows instead of semantic tokens.
- Emoji icons are used as interface iconography in some legacy admin screens, while Lucide icons are used elsewhere.
- Some surfaces have fixed widths/heights or fixed pixel spacing that can create mobile overflow and layout shift.

### UX friction

- Legacy admin navigation switches local section state rather than using the routed CMS pages consistently.
- The dashboard uses placeholder "New Booking" and "Coming soon" sections that do not expose complete workflows.
- Some data actions, especially table Edit actions and dashboard navigation items, lack clear destinations or confirmation/feedback.
- Loading, empty, error, and success states are not consistent across all pages.
- Forms need more consistent inline validation, save disabled states, and success feedback.
- Mobile menu behavior and modal behavior need stronger focus and keyboard handling.
- Breadcrumbs are missing on deep CMS and profile flows.

### Accessibility issues

- The admin shell and legacy dashboard contain icon-only or emoji-based controls without consistent accessible labels.
- The admin metadata is generic (`admin`, default Vite icon), and page titles are not route-specific.
- Contrast and focus visibility need to be checked for low-contrast gray text and legacy status badge combinations.
- Some tables need more robust responsive behavior and explicit scope/labels.
- Interactive elements need uniform `hover`, `focus-visible`, `active`, and `disabled` treatment.
- Images and avatars need meaningful/fallback alt text and stable dimensions.

### Placeholder, fake, or messy data

- `John Doe`, `Jane Smith`, `Bob Wilson`, `Alice Johnson`, Sarah Johnson, Michael Chen, Emily Davis, David Wilson, and matching demo activity appear in the legacy admin dashboard.
- Admin stats and booking values are hard-coded rather than clearly marked as demo or wired to data.
- Hard-coded status colors use raw hex values.
- No approved testimonials, team identities, social URLs, or service-area details should be invented; the website content file already flags items requiring owner confirmation.

### Responsiveness problems

- The legacy admin sidebar uses a fixed 256px rail and fixed left margin; it can conflict with the newer responsive sheet layout.
- Several admin grids and tables may overflow on small screens.
- The website has generally better responsive structure, but fixed hero imagery/modal sizing and long content should be audited at 360px.
- Some table filters and action areas wrap inconsistently.

### Dead/duplicate styles and code

- The website and admin each contain separate `designSystem.js` resources with inconsistent token definitions.
- Duplicate/legacy sidebar and dashboard implementations exist in the admin.
- The admin contains unused template assets such as `assets/react.svg` and template page sections.
- `App.css` appears to be legacy template CSS and may be unused.
- Raw CSS hard-coded values, emoji UI, and one-off status styles are present across both apps.

## Implementation plan

1. Consolidate each frontend's existing Tailwind/Radix approach into complete light/dark semantic tokens.
2. Remove the admin's nested legacy layout and route it through the existing responsive `Layout`.
3. Standardize core primitives and stateful components while preserving existing APIs.
4. Improve page shells, navigation, responsive grids, empty/error/loading states, and form feedback.
5. Replace obvious demo names and hard-coded status presentation with realistic domain-oriented sample content.
6. Improve metadata, focus handling, labels, contrast, motion preferences, and responsive table behavior.
7. Run restore/build/lint for both frontends after each phase and leave a final documented verification record.

## Phase changes

### Phase 0

- Mapped the stack, routes, shared components, product audience, and baseline build health.
- Identified the primary inconsistencies and risks that should be addressed incrementally.

