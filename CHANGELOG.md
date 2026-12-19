# Changelog

All notable changes to the **Surya Business Development Center (SBDC) Web Portal** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.2] - 2026-12-19

### 🌟 Added & Updated

- **Financial Literacy & Banking Awareness Session (`lib/data.ts`, `public/images/activities/`)**:
  - Added 9 curated, descriptively named photographs from the **Financial Literacy & Banking Awareness Session** held on 13 December 2026 at Hardik Hotel, Birgunj, Parsa (in collaboration with Helvetas Nepal), featuring bank representatives Bicky Kuwar, Rohit Karna, and Aakriti Patel.
  - Added `album-birgunj-financial-literacy` to `GALLERY_ALBUMS` (ordered sequentially from group portrait through session slides to interactive Q&A) and `act-birgunj-financial-literacy` to `ACTIVITIES`.
- **Business Registration & Legal Awareness Session (`lib/data.ts`, `public/images/activities/`)**:
  - Added 6 curated, descriptively named photographs from the **Business Registration & Legal Awareness Session** held on 13 December 2026 at Hardik Hotel, Birgunj, Parsa (in collaboration with Helvetas Nepal), guided by Suraj Sir from Gharelu Tatha Sana Udyog Karyalaya, Parsa.
  - Added `album-birgunj-business-registration` to `GALLERY_ALBUMS` and `act-birgunj-business-registration` to `ACTIVITIES`.
- Total curated 2026 event albums in `/gallery` increased from 5 to **7** (the Homepage preview continues to display the 4 most recent albums).

---

## [1.3.1] - 2026-12-10

### 🌟 Added & Updated

- **Birgunj SYOB/GED Orientation Programme (`lib/data.ts`, `public/images/activities/`)**:
  - Added 6 curated, descriptively named photographs from the **Orientation Programme on Business Development Services (SYOB/GED)** held on 4 December 2026 at Hardik Hotel, Birgunj (in collaboration with Helvetas Nepal).
  - Added `album-birgunj-syobged` to `GALLERY_ALBUMS` and `act-birgunj-syobged` to `ACTIVITIES` in `lib/data.ts`.
  - Updated `components/home/GalleryPreviewSection.tsx` to display `GALLERY_ALBUMS.slice(0, 4)` so the 4-column Homepage preview remains symmetrical while `/gallery` displays all 5 event albums.

---

## [1.3.0] - 2026-11-30

### 🌟 Added & Updated

- **Verified 2026 Event Albums & Interactive Gallery Carousel**:
  - Replaced placeholder 2024 demo data in `lib/data.ts` (`FEATURED_PROJECTS`, `ACTIVITIES`, `GALLERY_ALBUMS`) with SBDC's 4 real 2026 engagements:
    1. _Investment Readiness Training of Trainers (ToT)_ — CMT Resort, Bharatpur, Chitwan (Nov 2026)
    2. _Khadi Prakritik (Bio) Paint Training_ — KNHPI, Jaipur, India (Oct 2026)
    3. _Area Potential Survey (APS)_ — Diktel Rupakot Majhuwagadhi Municipality, Khotang (Sept 2026)
    4. _National Dialogue: The Bio Paint Story & Way Forward_ — Square Hotel, Kathmandu (18 Sept 2026)
  - Curated 18 descriptively named photographs in `public/images/activities/` (3–5 per event).
  - Refactored `app/gallery/page.tsx` and `components/home/GalleryPreviewSection.tsx` into 4 venue-based event cards with a `"View Photos"` hover overlay.
  - Built reusable `components/ui/GalleryCarouselModal.tsx` with arrow/keyboard navigation, thumbnail strip, and per-image title and short description.
- **Custom Branded 404 Page (`app/not-found.tsx`)**:
  - Created a brand-aligned 404 error view with direct navigation back to Home and Contact.
- **Government Schemes Emblem (`app/services/page.tsx`, `lib/data.ts`)**:
  - Replaced stock photo for _Government Schemes_ under _Domains & Opportunities_ with the official Nepal Government emblem (`public/images/nepal-government-emblem.svg`).

### 🔄 Changed & Removed

- **Temporary Route Hiding (`/projects`)**:
  - Commented out `Projects` from `NAV_LINKS` (`lib/constants.ts`), excluded `/projects` from `app/sitemap.ts`, gated `app/projects/page.tsx` with `notFound()`, updated `HeroSection.tsx` (_"Explore Our Work"_ → `/gallery`), and hid the _"View All Projects"_ link in `FeaturedProjectsSection.tsx`.
- **Asset Cleanup**:
  - Removed unused `public/favicon.png` (728 KB) and 8 redundant activity image files from `public/images/activities/`.

---

## [1.2.3] - 2026-09-24

### 🚀 Search Engine Automation & Real-Time Ingestion

- **Microsoft Bing IndexNow Protocol**: Deployed verification key file `public/bc8bb4e83ac94fefabf8f80baa5fcb5c.txt` to enable real-time automated URL ingestion and instant cache updating across Bing, Copilot, and participating search engines via the IndexNow protocol.

---

## [1.2.2] - 2026-09-22

### ⚡ Performance & Core Web Vitals Optimization

- **Asset Weight Reduction**: Switched site icons in `app/layout.tsx` from 728 KB `favicon.png` to lightweight 4.2 KB `favicon.ico` (saving ~724 KB on every page load).
- **LCP Accelerated Delivery**: Applied `fetchPriority="high"` and `decoding="async"` to the above-the-fold hero image in `HeroSection.tsx` for immediate priority discovery and rendering.
- **Dynamic Code Splitting (`next/dynamic`)**: Converted below-the-fold homepage sections (`FeaturedProjectsSection`, `StatsBarSection`, `TestimonialsSection`, `GalleryPreviewSection`, `PartnerLogosSection`, `CtaBannerSection`) to dynamic lazy-loaded imports, minimizing initial client bundle transfer.
- **Universal Image Lazy Loading**: Enforced native `loading="lazy"` and asynchronous decoding (`decoding="async"`) across all content images in home sections and sub-pages (`/about`, `/services`, `/projects`, `/impact`, `/gallery`, `/activities`).

### ♿ Accessibility Calibration (100 / 100)

- **Compliant Touch Targets (`target-size`)**: Refactored carousel navigation dots in `TestimonialsSection.tsx` with `p-2 min-w-[24px] min-h-[24px]` tap boundaries, satisfying WCAG 2.5.8 and clearing Lighthouse target-size audit.

---

## [1.2.1] - 2026-09-22

### 🌟 Added

- **Machine-Readable Entity Architecture & GEO (Generative Engine Optimization)**:
  - Injected Schema.org `Organization`, `LocalBusiness`, and `WebSite` JSON-LD structured data graph into `app/layout.tsx`.
  - Declares canonical entity metadata (`@id`, legal name, logo, Birgunj coordinates, phone, email, operating hours, social graph links, and leadership profiles for Atul Raut, Minakshi Nanda, and Rohit Srivastava).
  - Explicitly disambiguates Surya Business Development Center Pvt. Ltd. (Birgunj, Nepal) from unrelated legacy entities in Google AI Overviews, Microsoft Copilot, and Knowledge Graph crawlers.

---

## [1.2.0] - 2026-09-16

### 🌟 Added

- **Transactional Email Delivery System via Resend (`resend` `^6.28.1`)**:
  - **Secure Serverless Route Handler (`app/api/contact/route.ts`)**: Implemented a robust `POST /api/contact` endpoint for processing inquiries with comprehensive server-side input validation and error handling.
  - **Two-Email Transactional Workflow**:
    - **Internal Staff Alert**: Dispatched to `suryabusinessdc@gmail.com` with complete submitter details (name, email, phone, inquiry topic, full message, timestamp, and client IP) and `replyTo` mapped directly to the visitor's email for single-click reply capability.
    - **Visitor Auto-Confirmation**: Dispatched from `Surya BDC <noreply@suryabdc.com.np>` to the submitter containing a professional corporate receipt, reference summary, 24–48 hour turnaround commitment, Birgunj office contact channels, and WhatsApp quick link.
  - **Branded Email Template Engine (`lib/email-templates.ts`)**: Built responsive, table-based HTML email templates with inline styling adhering to SBDC brand tokens (`#3B1113`, `#F36A21`, `#FFFDFC`), full HTML-entity escaping (`escapeHtml`), and clean plaintext fallbacks for accessibility and maximum client deliverability.
  - **Anti-Bot & Abuse Protection**:
    - **Honeypot Trap**: Invisible `company_hp` input field silently rejecting spam bot submissions with an instant synthetic 200 OK.
    - **Sliding-Window In-Memory Rate Limiting**: Enforces a strict ceiling of 5 submissions per 10-minute window per IP address, protecting against floods and mail exhaustion with HTTP 429 Too Many Requests.
  - **Local Development Simulation**: Graceful fallback mode that logs formatted emails to the server console when `RESEND_API_KEY` is not detected, enabling frictionless offline and staging development without sending actual emails.
  - **Environment Configuration Template (`.env.example`)**: Added documented template for `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.

### 🔄 Changed

- **Contact Form UI & User Experience (`app/contact/page.tsx`)**:
  - Upgraded form submission flow from native `mailto:` fallback to asynchronous fetch against `/api/contact`.
  - Added real-time client-side field validation with contextual inline error indicators for name, email, phone, and message fields.
  - Integrated loading state with animated spinner (`Loader2`) and disabled buttons during active dispatch to prevent accidental duplicate submissions.
  - Enhanced success state with an on-screen confirmation card displaying the submitter's email and SLA expectation, alongside a reset action to send another message.
  - Added user-friendly banner alerts for server errors and rate-limiting throttling.
- **Documentation & Architecture Trees**:
  - Updated `README.md` with Resend in the Technology Stack matrix, environment setup guide, and updated file structure tree.

---

## [1.1.2] - 2026-09-13

### 🔄 Changed

- **Canonical Hostname Harmonization**:
  - Harmonized canonical production hostname to `https://www.suryabdc.com.np` across `SITE_METADATA` (`lib/data.ts`), aligning canonical tags, Open Graph URLs, XML sitemap URLs (`/sitemap.xml`), and `robots.txt` directly with Vercel's primary domain configuration.
  - Preserved apex domain redirect (`https://suryabdc.com.np` → 308 → `https://www.suryabdc.com.np`) without canonical/redirect mismatch for search engine indexation.

---

## [1.1.1] - 2026-09-13

### 🌟 Added

- **Production SEO & Indexing Architecture Overhaul**:
  - **Dynamic Sitemap Generator (`app/sitemap.ts`)**: Generates an automated, valid XML sitemap at `https://suryabdc.com.np/sitemap.xml` referencing all 12 verified public routes with weekly/monthly update frequencies and priorities.
  - **Search Engine Crawl Directives (`app/robots.ts`)**: Generates `https://suryabdc.com.np/robots.txt` allowing all search engines (`User-Agent: * Allow: /`) and pointing directly to the canonical sitemap.
  - **Centralized Metadata Source of Truth (`lib/data.ts`)**: Added `SITE_METADATA` and `PAGE_METADATA` configurations to eliminate hardcoded duplicate meta tags and synchronize page metadata with the sitemap.
  - **Canonical URL & Indexing Strategy**: Configured `metadataBase: new URL("https://suryabdc.com.np")`, explicit canonical `<link>` tags, and Googlebot directives across RootLayout and all pages.
  - **Dedicated Route Layouts for Client Components**: Added server layout wrappers for `/contact`, `/projects`, `/gallery`, and `/submit-requirement` to provide full server-rendered SEO titles, descriptions, and canonical links for `"use client"` pages.
- **Vercel Web Analytics**:
  - Integrated `@vercel/analytics` (`<Analytics />` from `@vercel/analytics/next`) in RootLayout for real-time privacy-friendly traffic and pageview telemetry.

### 🔄 Changed

- Standardized project package name to `"surya_bdc"` in `package.json`.
- Refactored all page routes (`about`, `services`, `activities`, `impact`, `disclaimer`, `privacy-policy`, `terms-of-service`) to consume centralized `PAGE_METADATA`.
- Updated `README.md` repository tree and architecture guide with the new SEO files.

---

## [1.1.0] - 2026-09-12

### 🌟 Added

- **Official Corporate Branding Assets**:
  - Corporate header banner (`/public/logos/SuryaBDC-banner.png`) embedded in `README.md` and branding documentation.
  - Vector-accurate brand logo (`/public/logos/SuryaBDC-logo.png`) and updated favicon (`/public/favicon.png`).
- **Verified Corporate Profile Integration**:
  - Standardized legal identity to **Surya Business Development Center Pvt. Ltd.** (Estd. 2083 B.S., Birgunj, Parsa, Madhesh Province, Nepal).
  - 5 Core Service Pillars: _Business Support & Advisory_, _Training & Capacity Building_, _Market Linkage & Networking_, _Access to Finance & Facilitation_, and _Technology & Digital Enablement_.
  - 9 Specialized Service Areas covering Incubation, Investment Readiness, Digital Transformation, and Compliance.
  - Official **6-Stage Operational Methodology**: `Understand` $\rightarrow$ `Assess` $\rightarrow$ `Plan` $\rightarrow$ `Implement` $\rightarrow$ `Document` $\rightarrow$ `Improve`.
  - Verified institutional partners: **Helvetas Nepal** and **NADA Automobiles Association of Nepal (Madhesh Pradesh)**.
- **Verified Leadership Team Profiles & Photography**:
  - High-resolution leadership portraits (`atul-raut.png`, `minakshi-nanda.png`, `rohit-srivastava.png`) in `/public/images/`.
  - Updated designations:
    - **Atul Raut** – Founder & Director
    - **Minakshi Nanda** – Head of Operations & Business Development
    - **Rohit Srivastava** – CTO – Head of Technology and Digital Operations
- **Changelog**: Initialized `CHANGELOG.md` adhering to Keep a Changelog standards.

### 🔄 Changed

- **Navigation Architecture**:
  - Refactored **"What We Do"** in the top navigation bar from a nested dropdown to a direct, frictionless link pointing directly to `/services`.
- **Iconography Overhaul**:
  - Installed `react-icons` and replaced generic SVG icons with official brand icons (`FaWhatsapp` from `react-icons/fa6`) across the Navbar, Footer, Contact Page, and Floating WhatsApp widget.
  - Standardized UI icons throughout all components to `lucide-react`.
- **Data Layer Synchronization**:
  - Updated `lib/constants.ts` and `lib/data.ts` to replace placeholder content with authentic corporate profile data.
  - Updated Next.js root layout metadata, page titles, and OpenGraph tags to reflect official corporate naming.
- **Documentation**:
  - Comprehensive rewrite of `README.md` with header banner, design system tokens, updated leadership structure, and verification instructions.

---

## [1.0.0] - 2026-08-31

### 🚀 Initial Release

- **Modern Web Platform**:
  - Built on Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.
  - Fully responsive layout with mobile drawer navigation and sticky header.
- **Brand Design System**:
  - 60-30-10 color scheme implementing Brand Orange (`#F36A21`), Deep Orange (`#D95516`), Deep Maroon (`#3B1113`), and Warm White (`#FFFDFC`).
  - Typography powered by Google Font `Plus Jakarta Sans`.
- **Core Page Ecosystem**:
  - **Home (`/`)**: Hero section, service highlights, process overview, verified impact counter, and founder testimonials.
  - **About Us (`/about`)**: Corporate mission, vision, values, and leadership bios.
  - **What We Do (`/services`)**: Comprehensive overview of services, target beneficiaries, and program types.
  - **Submit Requirement (`/submit-requirement`)**: Multi-step business intake wizard with dynamic reference ID generation (`SBDC-2026-XXXXXX`).
  - **Projects (`/projects`)**: Filterable project case studies.
  - **Activities (`/activities`)**: Workshop and event archive.
  - **Impact (`/impact`)**: Impact statistics and success metrics.
  - **Gallery (`/gallery`)**: Photo gallery with modal lightbox preview.
  - **Contact (`/contact`)**: Headquarters contact information, interactive inquiry form, and WhatsApp link.
  - **Governance & Legal**: Disclaimer, Privacy Policy, and Terms of Service.
- **Interactive Features**:
  - Floating quick-connect WhatsApp widget with pre-configured inquiry text.
  - Client-side form validation with accessible error states and confirmation modals.
