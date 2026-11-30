# OMNiGRC — MASTER PROJECT CONTEXT RECOVERY, CODEBASE AUDIT & FUTURE REFINEMENT BLUEPRINT

> **Document Type:** Master Architectural Blueprint & Codebase Truth Recovery  
> **Repository:** `d:\Projects\OMNiGRC\OMNiGRC_UI`  
> **Active Git Branch:** `anurag_v2.0`  
> **Latest Git Commit:** `d7fccc5` (`feat(lp): add SOC 2 campaign landing page and optimize compliance campaign workflows`)  
> **Audit Execution Date:** November 28, 2026  
> **Auditor Status:** Senior Software Architect, Enterprise SaaS UX Architect & Technical Auditor  
> **Audit Mode:** Read-Only Forensic Verification (Zero application files modified or deleted)

---

## TABLE OF CONTENTS
1. [Part 1: Project Identity & Product Understanding](#part-1--project-identity--product-understanding)
2. [Part 2: Complete Technical Architecture Audit](#part-2--complete-technical-architecture-audit)
3. [Part 3: Complete Website Route Inventory](#part-3--complete-website-route-inventory)
4. [Part 4: Forensic Verification of Previously Discussed Work](#part-4--forensic-verification-of-previously-discussed-work)
   - [4.A UTM and GCLID Attribution System](#4a-utm-and-gclid-attribution-system)
   - [4.B Homepage Refinements](#4b-homepage-refinements)
   - [4.C Become Our Partner Feature](#4c-become-our-partner-feature)
   - [4.D Compliance Campaign Pages (/lp/*)](#4d-compliance-campaign-pages-lp)
   - [4.E Product & Website Visual Refinements](#4e-product--website-visual-refinements)
5. [Part 5: Complete SaaS Product Audit](#part-5--complete-saas-product-audit)
6. [Part 6: Design System & Visual Consistency](#part-6--design-system--visual-consistency)
7. [Part 7: UI/UX & Product Visualization Opportunities](#part-7--uiux--product-visualization-opportunities)
8. [Part 8: Performance, SEO & Security Audit](#part-8--performance-seo--security-audit)
9. [Part 9: Git & Development History](#part-9--git--development-history)
10. [Part 10: Master Completion Matrix](#part-10--master-completion-matrix)
11. [Part 11: Master Future Development Roadmap (Phases 1–6)](#part-11--master-future-development-roadmap)
12. [Part 12: How Future AI Assistants Should Work on OMNiGRC](#part-12--how-future-ai-assistants-should-work-on-omnigrc)

---

# PART 1 — PROJECT IDENTITY & PRODUCT UNDERSTANDING

### 1.1 Product Positioning & Core Value Proposition
- **Product Name:** OMNiGRC
- **Parent Identity:** Arav Innovations (`/images/Powered-By-AravInnovation.png`)
- **Positioning Statement:** *"Connected GRC Operating Layer"*
- **Core Proposition:** Unified risk, asset, and control management for lean GRC teams, CISOs, compliance managers, and MSSP partners.
- **Primary Operational Philosophy:** *"Compliance Doesn't Fail on Frameworks, It Fails on Fragmentation."*
- **Operating Slogan:** *"Map Once. Satisfy Six Global Standards."*
- **AI Philosophy:** *"AI does the heavy lifting. You keep the final say."* (Advisory AI with zero retention, strict prompt scoping, and mandatory human ratification).

### 1.2 The Problem OMNiGRC Solves
Enterprise GRC is traditionally divided into two failed paradigms:
1. **Spreadsheet Fragmentation:** Teams track assets, risks, and controls in isolated spreadsheets, ad-hoc Jira tickets, and screenshot emails that immediately drift out of sync, leading to pre-audit panic 48 hours before an audit.
2. **Monolithic Legacy GRC Suites:** Bloated enterprise platforms (e.g. Archer, ServiceNow) that take 9–12 months to deploy, require dedicated consultants, and are too rigid for modern cloud SaaS architectures.

OMNiGRC bridges this chasm by acting as an **Operating Layer** connecting existing systems of record (AWS, GitHub, Okta, Jira) with cross-mapped frameworks, continuous 30/60/90-day evidence testing cadences, and automated workpaper generation.

### 1.3 Target Audience Personas
1. **Lean Security Teams (`/solutions/lean-security-teams`):** Resource-constrained teams (1–3 engineers) needing automated crosswalks and audit-ready workpapers without manual duplication.
2. **Security Leaders & CISOs (`/solutions/security-leaders`):** Executive leaders requiring calibrated 5x5 residual risk scoring, vendor exposure visibility, and defensible compliance postures.
3. **Compliance Managers (`/solutions/compliance-managers`):** Operators managing annual audit cycles across ISO 27001, SOC 2, HIPAA, and privacy regulations.
4. **Fast-Growing SaaS Organizations (`/solutions/saas-growing-organizations`):** Seed-to-Series B startups needing SOC 2 Type II or ISO 27001 to unlock enterprise sales deals.
5. **MSSP Partners (`/solutions/mssp` & `/become-a-partner`):** Managed Service Providers managing multi-client compliance environments through single-pane tenant context switching.

### 1.4 The 10 Product Pillars & How They Connect
The OMNiGRC architecture defines 10 interconnected pillars (`src/lib/pillars.ts`):
```
[Cloud / SaaS Assets] ──(Auto-bound)──> [Risk Register (5x5 Matrix)]
        │                                         │
        ▼                                         ▼
[Vulnerability Telemetry]                 [Control Mapping] ──(Crosswalk)──> [6 Compliance Frameworks]
        │                                         │
        ▼                                         ▼
[Remediation Workflows]                   [Evidence References]
        │                                         │
        ▼                                         ▼
[Vendor Risk Register] ─────────────────> [Compliance Board (30/60/90d)] ──> [Audits & Workpapers]
```

### 1.5 Marketing Claims vs. Actual Codebase Implementation Reality
| Feature Dimension | Marketing Website Promise | Actual Repository Reality | Status |
| :--- | :--- | :--- | :--- |
| **System Architecture** | Multi-tenant cloud SaaS with automated AWS/Okta connectors | High-performance public marketing website with interactive React demonstration mockups | `Marketing / Demo Layer` |
| **Operational GRC Modules** | 10 active cloud modules (Risk Register, Assets, Control Mapping, etc.) | Static showcase pages (`/products/*`) with client-side React mockups using in-memory state | `UI Mockup / Simulation` |
| **Database Tables** | Multi-tenant schema (`tenants`, `assets`, `risks`, `controls`, `evidence`) | Supabase PostgreSQL schema has only `demo_requests`, `partnership_enquiries`, `blog_posts`, and `admin_users` | `Lead / CMS Schema Only` |
| **AI Processing** | Tiered Model Router routing sanitized payloads to Gemini and Claude | Zero AI SDKs, API keys, or prompt pipelines in code; simulated with static JSON schemas | `Simulated Concept` |
| **Attribution Engine** | Google Ads GCLID and 5-point UTM tracking into CRM/DB | Production code in `middleware.ts`, `attribution.ts`, forms, and API routes; pending migration in DB | `Fully Implemented in Code` |
| **Editorial CMS** | Full blog publishing desk with Supabase Storage | Fully functional database-backed CMS with markdown rendering and authenticated admin desk | `Production Ready` |

---

# PART 2 — COMPLETE TECHNICAL ARCHITECTURE AUDIT

### 2.1 Core Frameworks & Dependencies (`package.json`)
- **Next.js:** `14.2.18` (App Router architecture, React Server Components + Client Components)
- **React:** `^18.3.1` / **React DOM:** `^18.3.1`
- **TypeScript:** `^5.6.3` (Strict mode configured, zero compiler errors verified)
- **Styling:** Tailwind CSS `^3.4.15` + PostCSS `^8.4.49` + Autoprefixer `^10.4.20`
- **Animation:** Framer Motion `^11.11.17`
- **Icons:** Lucide React `^0.460.0`
- **Validation:** Zod `^3.23.8` + React Hook Form `^7.53.2`
- **Utilities:** `clsx` `^2.1.1` + `tailwind-merge` `^2.5.4`
- **Supabase SDKs:** `@supabase/supabase-js` `^2.116.0` + `@supabase/ssr` `^0.12.7`
- **Testing DevDependencies:** Puppeteer `^25.10.0` + Axe Core `^4.13.0`

### 2.2 Frontend Architecture
- **Directory Structure:** Next.js App Router under `src/app/`.
- **Component Separation:**
  - `src/components/layout/`: Global Header, Footer, PageHero.
  - `src/components/sections/`: Homepage modular sections (Hero, SolarFramework, Problem, Audience, Architecture, Coverage, Deployment, FinalCta).
  - `src/components/3d/`: Canvas/SVG/WebGL interactive visualizations (`FrameworkOrrery`, `ControlMapping3DGraph`).
  - `src/components/workflows/`: Product simulation widgets (`RiskMatrix`, `ComplianceBoardInteractive`, `EvidenceTable`).
  - `src/components/partner/`: Become Our Partner modular components (`PartnerHero`, `PartnerOpportunities`, `PartnerProcess`, `PartnerWhy`, `PartnerForm`).
  - `src/components/lp/`: Dedicated campaign page components (`CampaignHeader`, `CampaignWorkflowVisual`, `CampaignChallenges`, `MobileStickyCta`, framework-specific forms).
  - `src/components/admin/`: Admin desk components (`AdminHeader`, `AdminRequestsTableClient`, `AdminPostsTableClient`, `AdminPostEditor`).
  - `src/components/blog/`: Blog rendering engine (`BlogListingClient`, `MarkdownRenderer`).
  - `src/components/ui/`: Base design system atoms (`Button`, `Card`, `Badge`).

### 2.3 Backend & API Route Architecture
All server-side code lives under `src/app/api/`:
1. `POST /api/demo-requests`: Public lead intake for demo requests, contact inquiries, and LP lead captures. Includes honeypot protection, sanitization, attribution extraction, and Supabase insertion.
2. `GET /api/demo-requests`: Protected admin endpoint for querying all demo requests.
3. `PATCH /api/demo-requests/[id]`: Protected admin endpoint for updating lead status (`NEW` -> `CONTACTED` -> `CLOSED`).
4. `POST /api/partnership-enquiries`: Public partnership application submission. Sanitizes inputs, blocks 30+ personal email domains, and persists to `public.partnership_enquiries`.
5. `GET /api/partnership-enquiries`: Protected admin endpoint for retrieving partnership applications.
6. `POST /api/admin/auth`: Admin login authentication endpoint setting `omnigrc_admin_supabase_token`.
7. `GET /api/admin/auth`: Session status verification.
8. `POST /api/admin/upload`: Uploads blog cover images to Supabase Storage bucket `blog-images`.
9. `GET /api/posts` & `POST /api/posts`: Public blog listing and admin post creation.
10. `GET /api/posts/[id]`, `PUT /api/posts/[id]`, `DELETE /api/posts/[id]`: Single post operations.

### 2.4 Supabase & Database Architecture
- **Server Client (`src/lib/supabase-server.ts`):** Implements `createSupabaseServerClient()` using `@supabase/ssr` with cookie stores, and `getSupabaseServiceRoleClient()` using `@supabase/supabase-js` with `SUPABASE_SERVICE_ROLE_KEY`.
- **Public Client (`src/lib/supabase-client.ts`, `src/lib/supabase.ts`):** Browser-safe client using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Fallback Mode:** If Supabase credentials are not set during static builds, `supabase-server.ts` returns a safe placeholder client to prevent build-time crashes.
- **Storage:** Supabase Storage bucket `blog-images` configured for CMS assets.

### 2.5 Environment Variables Matrix
| Variable | Environment | Purpose | Required in Prod |
| :--- | :--- | :--- | :---: |
| `NEXT_PUBLIC_SUPABASE_URL` | Public / Server | Supabase project endpoint | **YES** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public / Client | Public JWT client key for anon access | **YES** |
| `SUPABASE_SERVICE_ROLE_KEY` | Server Only | Privileged JWT service key for admin API | **YES** |
| `NEXT_PUBLIC_SITE_MODE` | Server / Middleware | Set to `admin` on `admin.omnigrc.co` | Optional |
| `NEXT_PUBLIC_ADMIN_URL` | Server / Middleware | Target URL for admin redirects (e.g. `https://admin.omnigrc.co`) | Optional |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Client | Google Ads Tag ID (`AW-18503231155`) | Optional |

---

# PART 3 — COMPLETE WEBSITE ROUTE INVENTORY

Forensic line-by-line inspection of all 59 compiled routes in `src/app`:

| Route | Purpose | Current Status | UI Quality | Backend Integration | Pending Work |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Main Homepage | **Production** | Exceptional | None (Static) | None |
| `/about-us` | Company story & mission | **Production** | High | None (Static) | None |
| `/admin` | Admin dashboard redirect | **Production** | High | Auth Guard | Connects to `/admin/requests` |
| `/admin/login` | Admin login portal | **Production** | High | `POST /api/admin/auth` | Fix auth bypass bug in fallback |
| `/admin/posts` | Blog post management table | **Production** | High | Supabase `blog_posts` | None |
| `/admin/posts/new` | Markdown post authoring | **Production** | High | `POST /api/posts` | None |
| `/admin/posts/[id]/edit` | Markdown post editor | **Production** | High | `PUT /api/posts/[id]` | None |
| `/admin/requests` | Demo lead management table | **Production** | High | Supabase `demo_requests` | Needs partnership tab |
| `/become-a-partner` | Dedicated Partner Landing Page | **Production** | Exceptional | `POST /api/partnership-enquiries` | Apply DB migration in Supabase |
| `/blog` | Primary Blog Listing | **Production** | High | Supabase `blog_posts` / Seed | Redundant with `/resources/blog` |
| `/contact-us` | Direct inquiry form | **Production** | High | `POST /api/demo-requests` | None |
| `/demo` | Dedicated Demo Booking Page | **Production** | High | `POST /api/demo-requests` | Needs calendar picker option |
| `/frameworks` | Compliance Frameworks index | **Production** | High | Static metadata | None |
| `/frameworks/iso-27001` | Canonical ISO 27001 guide | **Production** | High | Static metadata | None |
| `/frameworks/iso-42001` | Canonical ISO 42001 AI guide | **Production** | High | Static metadata | None |
| `/frameworks/soc-2` | Canonical SOC 2 Type II guide | **Production** | High | Static metadata | None |
| `/frameworks/gdpr` | Canonical GDPR guide | **Production** | High | Static metadata | None |
| `/frameworks/dpdp` | Canonical DPDP Act 2023 guide | **Production** | High | Static metadata | None |
| `/frameworks/hipaa` | Canonical HIPAA Security guide | **Production** | High | Static metadata | None |
| `/frameworks/[slug]` | Dynamic fallback framework guide | **Production** | High | Static metadata | None |
| `/get-a-demo` | Shortcut redirect | **Redirect** | N/A | Redirects to `/demo` (307) | None |
| `/how-it-works` | 4-Stage GRC Architecture Walkthrough | **Production** | Exceptional | Client-side interactive schemas | None |
| `/lp/dpdp-compliance` | India DPDP Act Paid Search LP | **Production** | High | `POST /api/demo-requests` | Middleware redirect conflict |
| `/lp/iso-27001` | ISO 27001 Paid Search LP | **Production** | Exceptional | `POST /api/demo-requests` | Middleware redirect conflict |
| `/lp/soc-2` | SOC 2 Type II Paid Search LP | **Production** | Exceptional | `POST /api/demo-requests` | Middleware redirect conflict |
| `/pricing` | Deployment tiers & scoping | **Production** | High | Static pricing tiers | None |
| `/privacy-policy` | Legal privacy policy | **Production** | High | None (Static) | None |
| `/products/asset-inventory` | Asset Inventory Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/audits` | Audit Workpapers Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/compliance-board` | 30/60/90-day Board Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/control-mapping` | AI Control Crosswalk Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/evidence` | Evidence Governance Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/policies` | Policy Governance Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/remediation` | Vulnerability SLA Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/risk-register` | 5x5 Risk Matrix Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/vendors` | Vendor Risk Showcase | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/vulnerabilities` | Vulnerability Management | **Prototype** | Exceptional | In-memory React simulation | Needs real database integration |
| `/products/[slug]` | Dynamic product route fallback | **Prototype** | High | In-memory React simulation | None |
| `/resources` | Resource Hub index | **Production** | High | Static guides & whitepapers | None |
| `/resources/blog` | Secondary Blog Listing | **Production** | High | Supabase `blog_posts` | Consolidate with `/blog` |
| `/resources/blog/[slug]` | Individual Blog Post Reader | **Production** | Exceptional | Supabase `blog_posts` | None |
| `/solutions/compliance-managers` | Persona Landing Page | **Production** | High | Static | None |
| `/solutions/lean-security-teams` | Persona Landing Page | **Production** | High | Static | None |
| `/solutions/mssp` | MSSP Partner Solution Page | **Production** | Exceptional | Static + link to Partner page | None |
| `/solutions/saas-growing-organizations`| Persona Landing Page | **Production** | High | Static | None |
| `/solutions/security-leaders` | Persona Landing Page | **Production** | High | Static | None |
| `/solutions/[slug]` | Dynamic solutions fallback | **Production** | High | Static | None |
| `/terms-of-service` | Legal terms of service | **Production** | High | None (Static) | None |
| `/thank-you` | Post-submission confirmation | **Production** | High | None (Static) | None |
| `/trust` | Trust & Security Architecture | **Production** | Exceptional | Static specifications | None |
| `/trust-vault` | Shortcut redirect | **Redirect** | N/A | Redirects to `/trust` (307) | None |

---

# PART 4 — FORENSIC VERIFICATION OF PREVIOUSLY DISCUSSED WORK

### 4.A UTM and GCLID Attribution System
**Verification Status: IMPLEMENTED IN APPLICATION CODE / PENDING DATABASE MIGRATION**

1. **Parameters Captured:** `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`. Verified in `src/lib/attribution.ts` (`CAMPAIGN_PARAM_KEYS`).
2. **Cookie Persistence:** 90-day cookie `omnigrc_attribution` (`ATTRIBUTION_COOKIE_MAX_AGE = 7776000s`), secure, httpOnly false (for client Google Tag read access), SameSite `Lax`. Verified in `src/lib/attribution.ts`.
3. **Form Integration:**
   - Demo form (`src/app/demo/page.tsx`): Reads from cookie/URL and submits all 6 params.
   - Contact form (`src/app/contact-us/page.tsx`): Submits all 6 params.
   - Partner form (`src/components/partner/PartnerForm.tsx`): Submits all 6 params.
   - LP Forms (`Soc2LeadForm.tsx`, `IsoLeadForm.tsx`, `DpdpLeadForm.tsx`): Submit all 6 params.
4. **API Insertion:** Both `src/app/api/demo-requests/route.ts` (lines 131–136) and `src/app/api/partnership-enquiries/route.ts` (lines 282–287) extract attribution from request body and cookies and insert them into Supabase.
5. **Admin Records View:** Verified in `src/components/admin/AdminRequestsTableClient.tsx` (lines 326, 450–480). Shows traffic source badge ("Google Ads" or campaign name) and expands to display full UTM parameters.
6. **DATABASE STATUS & RECENT ERROR:**
   - Production error encountered: `Failed to persist request to database: Could not find the 'gclid' column of 'demo_requests' in the schema cache`.
   - **Root Cause:** The base table `public.demo_requests` was created without attribution columns. PostgREST rejects insertions containing `gclid` and `utm_*` until `supabase_utm_gclid_migration.sql` is run in the production Supabase SQL Editor.
7. **CRITICAL MIDDLEWARE CONFLICT IDENTIFIED:**
   - In `src/middleware.ts` (lines 100–115):
     ```typescript
     // When arriving at any non-/demo page with campaign parameters:
     // Capture attribution in cookie and redirect to /demo
     const redirectUrl = new URL("/demo", request.url);
     return NextResponse.redirect(redirectUrl, 307);
     ```
   - **Severity: CRITICAL CONVERSION BUG.**
   - **Effect:** If a Google Ads campaign points visitors to `/lp/soc-2?utm_source=google&gclid=123`, the middleware intercepts the request and **forces an HTTP 307 redirect to `/demo`**, completely bypassing the dedicated SOC 2 landing page!
   - **Required Fix:** Exclude `/lp/*` and `/become-a-partner` from the forced redirect so landing page visitors remain on their intended landing pages while still setting the attribution cookie.

---

### 4.B Homepage Refinements
**Verification Status: COMPLETED & VERIFIED IN SOURCE**

1. **Framework Ecosystem Globe / Orrery (`src/components/3d/FrameworkOrrery.tsx`):**
   - Automatic 60fps rotation through all six frameworks (ISO 27001, ISO 42001, SOC 2, GDPR, DPDP, HIPAA).
   - Dynamic synchronization of the right-side framework cards with iris-wipe transitions.
   - Interactive drag-to-spin and click-to-focus functionality (`seekToFramework`).
   - Accessible ARIA live-region announcements (`aria-live="polite"`).
2. **Comparator Redesign (`src/components/sections/ProblemSection.tsx`):**
   - Fragmented Workstreams vs. OMNiGRC Operating Layer.
   - Dual-view interactive switcher (`"fragmented" | "connected"`).
   - Desktop layout displays both columns with high-contrast comparison styling.
3. **Facebook Social Icon in Shared Footer (`src/components/layout/Footer.tsx`):**
   - Verified present on line 418: Official Facebook logo linking to `https://www.facebook.com/profile.php?id=61594671235032`.
4. **Typography & Styling:**
   - Global Inter font (`var(--font-sans)`) and IBM Plex Mono (`var(--font-ibm-mono)`) preserved cleanly throughout.

---

### 4.C Become Our Partner Feature
**Verification Status: IMPLEMENTED IN CODE / PENDING DATABASE EXECUTION**

1. **Route (`src/app/become-a-partner/page.tsx`):** Dedicated page with full SEO metadata, breadcrumbs, and Open Graph tags.
2. **Components (`src/components/partner/`):**
   - `PartnerHero.tsx`: Value proposition for Advisory, Technology, Channel, and MSSP partners.
   - `PartnerOpportunities.tsx`: Detailed breakdown of the 4 partnership categories.
   - `PartnerProcess.tsx`: 4-step onboarding timeline.
   - `PartnerWhy.tsx`: Revenue share, co-marketing, and platform advantages.
   - `PartnerForm.tsx`: Dedicated form with anti-spam honeypot, corporate email domain validator (blocking personal domains like `@gmail.com`), country selector, customer base estimate, and attribution tracking.
3. **API Integration (`src/app/api/partnership-enquiries/route.ts`):** Complete server-side validation, sanitization, diagnostic categorization, and insertion into `public.partnership_enquiries`.
4. **SQL Migration (`supabase_partnership_enquiries_migration.sql`):** Creates table, RLS policies, performance indexes, and schema comments.
5. **Database Status & Previous Production Error:**
   - Production error encountered: `Failed to persist partnership enquiry to database: Invalid API key`.
   - **Root Cause:** A new opaque API key (`sb_secret_...`) was used instead of the legacy JWT `service_role` key (`eyJ...`). PostgREST strictly requires a JWT in the `Authorization: Bearer` header.
   - **Pending Production Actions:** Set valid JWT `service_role` key in Vercel environment variables, and run `supabase_partnership_enquiries_migration.sql` in Supabase.
6. **Pending Admin UI Work:** Currently, `GET /api/partnership-enquiries` exists, but there is no admin table screen in `/admin` to view partnership submissions (only demo requests are shown).

---

### 4.D Compliance Campaign Pages (`/lp/*`)
**Verification Status: IMPLEMENTED & VERIFIED**

1. **Routes Inspected:**
   - `/lp/soc-2`: AICPA SOC 2 Type II examination workspace landing page.
   - `/lp/iso-27001`: ISO 27001:2022 ISMS transition & surveillance audit page.
   - `/lp/dpdp-compliance`: India DPDP Act 2023 compliance architecture page.
2. **Components Built:**
   - `CampaignHeader.tsx`: Minimal, conversion-focused header without distracting global navigation links.
   - `CampaignWorkflowVisual.tsx`: Framework-specific workflow diagram (e.g. SOC 2 Common Criteria CC1–CC9, ISO 93 Annex A controls).
   - `CampaignChallenges.tsx`: "Why SaaS teams fail audits" breakdown.
   - `MobileStickyCta.tsx`: Smooth sticky bottom bar for mobile conversions.
   - Framework-specific lead forms: `Soc2LeadForm.tsx`, `IsoLeadForm.tsx`, `DpdpLeadForm.tsx`.
   - Framework-specific FAQs: `Soc2Faq.tsx`, `IsoFaq.tsx`, `DpdpFaq.tsx`.
3. **Pending Work:** Fix middleware redirect bug described in Section 4.A so paid traffic is not redirected to `/demo`.

---

### 4.E Product & Website Visual Refinements
**Verification Status: IMPLEMENTED IN FRONTEND PROTOTYPES**

1. **Interactive Risk Matrix (`src/components/workflows/RiskMatrix.tsx`):**
   - 5x5 Likelihood x Impact interactive grid.
   - Clickable risk cells updating detailed residual risk telemetry.
2. **Compliance Board (`src/components/workflows/ComplianceBoardInteractive.tsx`):**
   - 30/60/90-day cadence columns with drag/hover state.
3. **Control Mapping 3D Graph (`src/components/3d/ControlMapping3DGraph.tsx`):**
   - Interactive node crosswalk with human ratification modal.
4. **Evidence Reference Table (`src/components/workflows/EvidenceTable.tsx`):**
   - Non-binary external proof index linking to AWS, Okta, Jira, and GitHub workpapers.

---

# PART 5 — COMPLETE SAAS PRODUCT AUDIT

### 5.1 Reality of the SaaS Product in this Codebase
The current repository `OMNiGRC_UI` is a **high-end marketing website, lead-capture engine, and editorial CMS with embedded client-side product prototype widgets**.

The actual multi-tenant SaaS application (with tenant registration, user management, live AWS/Okta connectors, automated background compliance scans, and relational GRC records) is **not present in this repository**.

### 5.2 Module-Wise Status Matrix
| SaaS Module | UI Prototype Screen | Interactive User Actions | API Route Exists | Database CRUD | Operational Status |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Asset & Inventory** | `/products/asset-inventory` | Category filter, asset inspection | No | None | `UI Prototype Only` |
| **Risk Register** | `/products/risk-register` | 5x5 matrix cell selection | No | None | `UI Prototype Only` |
| **Control Mapping** | `/products/control-mapping` | Node selection, ratification modal | No | None | `UI Prototype Only` |
| **Compliance Board** | `/products/compliance-board` | 30/60/90d filter, card details | No | None | `UI Prototype Only` |
| **Evidence Governance** | `/products/evidence` | Evidence search, source filter | No | None | `UI Prototype Only` |
| **Audits & Workpapers** | `/products/audits` | Auditor view simulation | No | None | `UI Prototype Only` |
| **Policy Management** | `/products/policies` | Policy revision inspection | No | None | `UI Prototype Only` |
| **Vulnerability Mgmt** | `/products/vulnerabilities` | SLA severity filtering | No | None | `UI Prototype Only` |
| **Remediation SLAs** | `/products/remediation` | Workflow stage tracker | No | None | `UI Prototype Only` |
| **Vendor Risk Register** | `/products/vendors` | Vendor tier classification | No | None | `UI Prototype Only` |
| **Lead Capture Desk** | `/admin/requests` | Status updates, search, filters | Yes | Full CRUD | **Production Ready** |
| **Editorial Blog CMS** | `/admin/posts` | Markdown edit, publish, images | Yes | Full CRUD | **Production Ready** |
| **Partner Engine** | `/become-a-partner` | Full application submission | Yes | Insert/Get | **Production Ready** *(needs DB run)* |

---

# PART 6 — DESIGN SYSTEM & VISUAL CONSISTENCY

### 6.1 Verified Brand Color Palette
Defined in `tailwind.config.ts` and `src/app/globals.css`:
- **Primary Brand Orange:** `#F15E1C` (`orange.DEFAULT`) — Primary CTAs, key accents, focus rings.
- **Accessible Dark Orange:** `#D4521A` (`orange.600`) — Used for high-contrast small text labels.
- **Secondary Teal / Green:** `#2E936F` (`green.DEFAULT`) — Success states, secondary accents, badges.
- **Warm Peach Surface:** `#F7D7B0` (`peach.DEFAULT`) — Card backgrounds, warm subtle glows.
- **Golden Yellow:** `#FAB60A` — Accent fills and warning highlights.
- **Light Yellow:** `#FFEC69` — Soft accent fills.
- **Navy Deep Canvas:** `#16233F` (`navy.900`) / Dark Background: `#0A111F` (`navy.950`).
- **Light Background:** Pure White (`#FFFFFF`) with `#FAF6F2` warm cream accents.

### 6.2 Typography Hierarchy
- **Body & Headlines Sans-Serif:** `Inter` (`var(--font-sans)`, `system-ui`, `sans-serif`)
  - Headlines: ExtraBold (`font-extrabold`, 800) / Black (`font-black`, 900)
  - Subheadings: Bold (`font-bold`, 700)
  - Body: Medium (`font-medium`, 500) and Regular (400)
- **Monospace & Metadata:** `IBM Plex Mono` (`var(--font-ibm-mono)`, `monospace`)
  - Used for framework clauses (e.g. `ISO 27001 A.9.4.2`), status badges, dates, and JSON schema identifiers.

### 6.3 Components & Visual Consistency Observations
- **Buttons (`src/components/ui/Button.tsx`):** Highly consistent with `primary` (`#F15E1C`), `secondary` (`#2E936F`), `outline`, and `ghost` variants with rounded `rounded-2xl` corners.
- **Cards:** Rounded borders (`rounded-2xl` / `rounded-3xl`), border `border-slate-200/80` in light mode, `border-navy-700/80` in dark mode.
- **Inconsistencies Identified:**
  1. `/lp/*` pages use `stone-` color scale (e.g. `text-stone-800`), whereas the main website uses `slate-` and `navy-`. Recommend aligning campaign pages to the standard `slate-` palette for brand cohesion.
  2. Blog listing exists at two separate URLs (`/blog` and `/resources/blog`) with slightly different hero treatments.

---

# PART 7 — UI/UX & PRODUCT VISUALIZATION OPPORTUNITIES

12 high-impact visual opportunities that preserve truth in marketing without overpromising unbuilt features:

1. **Interactive Risk Heatmap (`/products/risk-register`):**
   - *Current:* Static SVG grid with click handlers.
   - *Opportunity:* Add animated scatter points representing real-world SaaS risks (e.g. S3 public bucket, stale API tokens) that dynamically migrate across likelihood/impact zones when mitigation controls are toggled.
2. **Connected GRC Crosswalk Sankey Diagram (`/products/control-mapping`):**
   - *Current:* 3D particle canvas.
   - *Opportunity:* Interactive SVG Sankey diagram showing how a single security control (e.g. "FIDO2 Multi-Factor Authentication") branches into SOC 2 CC6.1, ISO 27001 A.9.4.2, and HIPAA §164.312(a)(2)(i).
3. **Auditor Workpaper Export Flow (`/products/audits`):**
   - *Current:* Static mockup cards.
   - *Opportunity:* Interactive "Generate Auditor Workpaper Bundle" button that triggers a realistic animated progress drawer outputting verified ZIP workpapers with cryptographic checksums.
4. **30/60/90-Day Cadence Timeline (`/products/compliance-board`):**
   - *Current:* 3-column kanban board.
   - *Opportunity:* Add a horizontal calendar scrubbing bar that lets compliance managers slide between Q1, Q2, Q3, and Q4 to preview upcoming recurring evidence tasks.
5. **Zero-Retention Advisory AI Explainer (`/trust`):**
   - *Current:* Bulleted text.
   - *Opportunity:* Animated data-flow diagram showing telemetry being anonymized in the browser, sent to the model router, and immediately wiped post-response with zero model training retention.
6. **Integration Ecosystem Interactive Grid (`/products/asset-inventory`):**
   - *Current:* Static logo lists.
   - *Opportunity:* Searchable grid of 40+ enterprise integrations (AWS, Azure, GCP, GitHub, Okta, Jira, Jamf) filtering by asset classification (Identity, Cloud, SaaS, Code).
7. **Interactive Framework Coverage Calculator (`/pricing`):**
   - *Current:* Static 3-tier cards.
   - *Opportunity:* Interactive framework selector where users check off frameworks (e.g. SOC 2 + ISO 27001) and organization size to calculate scoping complexity.
8. **Live Trust Center Preview (`/trust`):**
   - *Current:* Text specifications.
   - *Opportunity:* Embed an interactive miniature "OMNiGRC Public Trust Center" widget demonstrating real-time compliance status badges and NDA-gated auditor access.
9. **Scroll-Based Storytelling on Homepage (`/`):**
   - *Current:* Distinct stacked sections.
   - *Opportunity:* Sticky scroll container for the 3-step transition: "1. Asset Ingestion -> 2. AI Crosswalk -> 3. Continuous Audit Readiness".
10. **Evidence Telemetry Inspector (`/products/evidence`):**
    - *Current:* Table view.
    - *Opportunity:* Click-to-expand drawer displaying raw cryptographic proof headers (SHA-256 hashes, timestamp signatures, source API response headers).
11. **MSSP Multi-Tenant Switcher Simulation (`/solutions/mssp`):**
    - *Current:* Text descriptions.
    - *Opportunity:* Interactive UI mockup showing an MSSP operator toggling between 5 client workspaces (Acme Corp, Beta Health, FinTech Ltd) with distinct framework requirements.
12. **Campaign Hero Interactive Scorecard (`/lp/*`):**
    - *Current:* Static lead capture form.
    - *Opportunity:* 30-second 3-question audit readiness quiz that calculates a personalized "Audit Readiness Score" before submitting for the detailed report.

---

# PART 8 — PERFORMANCE, SEO & SECURITY AUDIT

### 8.1 Production Build & Compiler Health
- **`npx tsc --noEmit`:** **PASSED (0 errors).** Strict TypeScript types enforced across all files.
- **`npm run build`:** **PASSED (0 errors).** Successfully compiled all 59 static and dynamic routes.
- **Shared JavaScript Bundle Size:** First Load JS shared by all routes: **`92.4 kB`** (Exceptionally light and fast).
- **Middleware Size:** **`27.4 kB`**.

### 8.2 Security Vulnerabilities Identified in Code
1. **CRITICAL AUTH BYPASS IN ADMIN API (`src/app/api/admin/auth/route.ts`):**
   - Lines 32–35:
     ```typescript
     // Fallback dev admin check
     if (username === "admin" || username === "admin@omnigrc.co") {
       token = `session-${Date.now()}`;
     }
     ```
   - **Vulnerability:** If Supabase credentials are missing or fail, any visitor submitting username `admin` or `admin@omnigrc.co` with **ANY password** (or empty password) is authenticated as an administrator!
   - **Remediation:** Remove this hardcoded development fallback immediately in production.
2. **UNAUTHENTICATED POST DELETION VULNERABILITY (`src/app/api/posts/[id]/route.ts`):**
   - Line 54:
     ```typescript
     const isAdmin = isAuthenticatedAdmin(); // Missing 'await'!
     if (!isAdmin) {
       return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
     }
     ```
   - **Vulnerability:** `isAuthenticatedAdmin()` returns `Promise<boolean>`. In JavaScript, an un-awaited Promise is truthy! Therefore `!isAdmin` evaluates to `false`, allowing **any unauthenticated visitor to issue an HTTP DELETE and wipe blog posts**.
   - **Remediation:** Change to `const isAdmin = await isAuthenticatedAdmin();`.
3. **HTTP 307 CAMPAIGN REDIRECT BUG (`src/middleware.ts`):**
   - Lines 100–115: Any visitor landing on `/lp/*` or `/become-a-partner` with UTM parameters is redirected to `/demo`.
   - **Remediation:** Add exception paths to `src/middleware.ts`.

### 8.3 SEO & Metadata Audit
- **Canonical URLs:** Configured cleanly on main routes.
- **Open Graph & Twitter Cards:** Configured with `summary_large_image` on homepage, blog, and partner pages.
- **Robots / Indexing:**
  - Paid campaign routes (`/lp/soc-2`, `/lp/iso-27001`, `/lp/dpdp-compliance`) correctly have `robots: { index: false, follow: false }` to prevent PPC duplicate content cannibalization.
- **Form Anti-Spam:** Honeypot fields (`hp_field`, `website`) implemented across all forms.

---

# PART 9 — GIT & DEVELOPMENT HISTORY

### 9.1 Git State
- **Current Branch:** `anurag_v2.0`
- **Remote Tracking:** `origin/anurag_v2.0` (Up to date)
- **Latest Pushed Commits:**
  1. `d7fccc5`: `feat(lp): add SOC 2 campaign landing page and optimize compliance campaign workflows`
  2. `9ecd7af`: `feat(omnigrc): add become our partner page and enquiry integration`
  3. `239ea12`: `feat(omnigrc): implement framework interactions, attribution tracking and UI refinements`
  4. `135a0ec`: `Add corporate email and mandatory phone validation`
  5. `76b75a9`: `fix(header): preserve natural logo proportions and aspect ratio on mobile viewports`
- **Working Tree Status:** Clean working directory with 2 unstaged migration refinements:
  - `supabase_demo_requests_migration.sql` (added `admin_users` existence safety + `service_role` policy)
  - `supabase_utm_gclid_migration.sql` (added `NOTIFY pgrst, 'reload schema'`)

---

# PART 10 — MASTER COMPLETION MATRIX

| Feature / Requirement | Status | Evidence | Relevant Files / Routes | Pending Tasks | Priority |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Framework Globe Interaction** | **COMPLETED** | 60fps rotation, synchronized cards, drag-to-spin | `src/components/3d/FrameworkOrrery.tsx` | None | P3 |
| **Homepage Comparator Section** | **COMPLETED** | Dual-column layout, state switching | `src/components/sections/ProblemSection.tsx` | None | P3 |
| **Footer Facebook Icon** | **COMPLETED** | Verified line 418 in Footer | `src/components/layout/Footer.tsx` | None | P4 |
| **UTM & GCLID Extraction** | **COMPLETED** | Cookie parsing, sanitization, forms | `src/lib/attribution.ts` | None | P1 |
| **Demo Request Lead Storage** | **COMPLETED** | Form validation, API route | `src/app/api/demo-requests/route.ts` | Run SQL migrations in Supabase | **P1** |
| **Campaign Pages (/lp/*)** | **COMPLETED** | Dedicated SOC 2, ISO, DPDP pages | `src/app/lp/soc-2`, `iso-27001`, `dpdp-compliance` | Fix middleware redirect conflict | **P1** |
| **Become Our Partner Page** | **COMPLETED** | Hero, why, process, form, API | `src/app/become-a-partner/page.tsx` | Run SQL migration in Supabase | **P1** |
| **Admin Demo Requests Desk** | **COMPLETED** | Status updates, filters, search, UTM | `src/app/admin/requests/page.tsx` | None | P2 |
| **Admin Partnership Desk** | **NOT STARTED** | API GET exists, but no UI table | `src/app/admin/` | Build Partnership enquiries table | P2 |
| **Admin Auth Security Fixes** | **BLOCKED** | Verified hardcoded bypass in API | `src/app/api/admin/auth/route.ts:33` | Remove bypass fallback | **CRITICAL** |
| **Blog Delete Security Fix** | **BLOCKED** | Verified missing `await` in API | `src/app/api/posts/[id]/route.ts:54` | Add `await` to `isAuthenticatedAdmin` | **CRITICAL** |
| **Database Migrations Applied** | **NEEDS VERIFICATION**| Migrations exist locally as SQL | `supabase_*.sql` | Execute in Supabase SQL Editor | **CRITICAL** |
| **Core Multi-Tenant SaaS App** | **NOT STARTED** | UI prototypes only | `src/app/products/*` | Requires full SaaS backend | Future Scope |

### Overall Completion Estimate Methodology
- **Marketing Website, Information Architecture & SEO:** **95% Completed**
- **Lead Capture, Attribution & Partner Engine:** **90% Completed** (Pending SQL execution in Supabase)
- **Editorial Blog CMS:** **95% Completed** (Pending delete authorization fix)
- **Admin Management Portal:** **75% Completed** (Demo requests done; partnership requests view pending)
- **Core Cloud GRC SaaS Engine:** **0% Implemented in this repo** (Pure UI prototypes)

---

# PART 11 — MASTER FUTURE DEVELOPMENT ROADMAP

### PHASE 1 — Critical Security & Bug Fixes (Immediate)
1. **Task 1.1: Eliminate Admin Authentication Bypass**
   - *Target:* `src/app/api/admin/auth/route.ts` (line 33).
   - *Action:* Remove `if (username === "admin" || username === "admin@omnigrc.co")` hardcoded fallback. Require valid Supabase auth.
   - *Priority:* **CRITICAL**.
2. **Task 1.2: Fix Unauthenticated Blog Deletion**
   - *Target:* `src/app/api/posts/[id]/route.ts` (line 54).
   - *Action:* Change `const isAdmin = isAuthenticatedAdmin();` to `const isAdmin = await isAuthenticatedAdmin();`.
   - *Priority:* **CRITICAL**.
3. **Task 1.3: Fix Middleware Paid Campaign Redirect Loop**
   - *Target:* `src/middleware.ts` (line 100).
   - *Action:* Exclude `/lp/*` and `/become-a-partner` from forced `/demo` redirect.
   - *Priority:* **CRITICAL**.

### PHASE 2 — Database & Production Configuration Reliability
1. **Task 2.1: Execute `demo_requests` Schema Migrations**
   - *Action:* Run `supabase_demo_requests_migration.sql` followed by `supabase_utm_gclid_migration.sql` in Supabase SQL Editor.
2. **Task 2.2: Execute `partnership_enquiries` Migration**
   - *Action:* Run `supabase_partnership_enquiries_migration.sql` in Supabase SQL Editor.
3. **Task 2.3: Correct Production Environment API Key**
   - *Action:* Ensure Vercel environment variables use the standard JWT `service_role` key (`eyJ...`) rather than an opaque `sb_secret_...` string.

### PHASE 3 — Admin Portal Enhancements
1. **Task 3.1: Build Admin Partnership Enquiries Desk**
   - *Target:* `src/app/admin/partnerships/page.tsx` or tab inside `src/app/admin/requests/page.tsx`.
   - *Action:* Create data table displaying partnership applications with category filtering, customer base estimates, and status updates.

### PHASE 4 — Route & Content Consolidation
1. **Task 4.1: Consolidate Duplicate Blog Routes**
   - *Target:* `/blog` vs. `/resources/blog`.
   - *Action:* Redirect `/blog` to `/resources/blog` (or vice-versa) to prevent split indexation and broken `/blog/[slug]` links.

### PHASE 5 — UI/UX & Interactive Visualizations
1. **Task 5.1: Implement Interactive Control Crosswalk Sankey Diagram**
   - *Target:* `/products/control-mapping`.
2. **Task 5.2: Implement Real-World Risk Migration Simulation**
   - *Target:* `/products/risk-register`.
3. **Task 5.3: Add Mobile Sticky CTA to Remaining High-Intent Pages**
   - *Target:* `/pricing`, `/how-it-works`.

---

# PART 12 — HOW FUTURE AI ASSISTANTS SHOULD WORK ON OMNIGRC

To maintain code stability, brand fidelity, and architectural rigor, all future AI assistants working in this repository must strictly follow these principles:

1. **Always Inspect Current Code First:** Never rely on memory or previous chat transcripts as proof of implementation. Check the actual files in `src/`.
2. **Preserve Existing Working Functionality:** OMNiGRC has extensive, finely tuned animations and custom SVG/Canvas elements. Never rewrite working files from scratch.
3. **Never Assume a Mock UI is a Production Backend:** The pages under `/products/*` are client-side prototypes. Do not promise or document them as live database-backed systems without building the underlying tables and API routes.
4. **Preserve the Brand Palette & Typography:** Always use the verified colors (`#F15E1C`, `#2E936F`, `#F7D7B0`, `#16233F`) and fonts (`Inter` for prose, `IBM Plex Mono` for clauses and code). Never introduce arbitrary CSS frameworks or conflicting color schemes.
5. **Never Commit, Push, or Deploy Without Explicit User Approval:** Always perform changes in working memory or staged files, run `npx tsc --noEmit` and `npm run build`, and present the diff for review before executing Git push or deployment commands.
6. **Verify Every Change with Strict Compiler Checks:** Always execute `npx tsc --noEmit` to ensure zero type regressions.
