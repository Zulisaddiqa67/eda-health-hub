# EDA Health Hub - Frontend Documentation

This document provides a comprehensive overview of the frontend architecture, components, pages, and the associated state variables and methods used to drive functionalities within the EDAH-PHARMA application.

## 1. Technologies & Architecture
- **Framework & Build Tool:** React (TypeScript) + Vite
- **Routing:** `react-router-dom`
- **Styling UI:** Tailwind CSS, Framer Motion (animations), Lucide React (icons)
- **State Management:** React local state (`useState`, `useEffect`) and `@tanstack/react-query` configured at the app level.

## 2. Global Setup & Routing (`App.tsx`)
- **Variables/Config:** `queryClient` (React Query instantiation).
- **Functionality:** Wraps the app with `QueryClientProvider`, `TooltipProvider`, `Toaster`, and `Sonner`. Defines the core client-side routing structure.
- **Routes:**
  - `/` -> `<Index />` (Patient Dashboard)
  - `/pharmacies` -> `<Pharmacies />` 
  - `/orders` -> `<Orders />`
  - `/consult` -> `<Consult />`
  - `/profile` -> `<Profile />`
  - `/pharmacy-dashboard` -> `<PharmacyDashboard />`
  - `*` -> `<NotFound />`

## 3. Core Components

### `AppLayout.tsx`
- **Props:** `children`, `title`, `subtitle`, `headerActions`
- **Functionality:** Main wrapper for patient-facing pages. Includes the sidebar (`AppSidebar`), header with search and notifications, and global layout styling.
- **Dependencies:** `FloatingSpinner.tsx` and `AppSidebar.tsx`.

### `AppSidebar.tsx`
- **Variables (Static):**
  - `navItems`: Array defining sidebar navigation paths and icons.
- **Methods:**
  - Uses `useLocation()` for active state highlighting.
  - Uses `useNavigate()` to route the user when buttons are clicked.
- **Functionality:** Persistent sidebar navigation with emergency SOS button and user profile snippet.

## 4. Pages

### `Index.tsx` (Patient Home Dashboard)
- **Static Variables/Mock Data:**
  - `onDutyPharmacies`: Array of on-duty pharmacies with distance/rating.
  - `nearbyPharmacies`: Array of nearby pharmacies.
  - `actionCards`: Quick action links (Find Pharmacy, Order Medicine, Talk to Doctor).
  - `stats`: User statistics (Orders, Active prescriptions).
- **Functionality:** Welcome dashboard showing animated quick actions, stats, emergency banner, and lists of pharmacies using `framer-motion` for reveal effects (`fadeUp`).

### `Pharmacies.tsx` (Pharmacy Listing & Search)
- **State Variables:**
  - `activeFilter` (string): Current selected filter (e.g., "All", "Open Now").
  - `selectedPharmacy` (number | null): ID of the currently expanded/selected pharmacy.
- **Static Variables/Mock Data:**
  - `filters`: Available filter categories.
  - `pharmacies`: List of available pharmacies.
  - `topMedicines`: Core medicines available with pricing and OTC/Rx status.
- **Methods/Computed Variables:**
  - `filtered`: Dynamically computed list of pharmacies based on `activeFilter` and properties like `isOpen`, `isOnDuty`, and `distance`.
- **Functionality:** Displays searchable list of pharmacies, filtering capabilities via pills, and a pinned sidebar of popular medicines.

### `Orders.tsx` (Order Tracking & History)
- **State Variables:**
  - `selectedOrder` (Order | null): Currently detailed order in the expanded view.
  - `tab` ("active" | "history"): Current tab view.
- **Static Variables/Mock Data:**
  - `mockOrders`: Array of past and current orders.
  - `statusConfig`: UI configuration (`label`, `icon`, `color`) based on `status`.
  - `timelineSteps`: Array representing status phases in sequence.
- **Methods/Computed Variables:**
  - `activeOrders`: Automatically filters out "delivered" orders.
  - `historyOrders`: Automatically filters for "delivered" orders.
  - `displayOrders`: Toggles between active and history based on `tab` state.
  - `getStepIndex(status)`: Calculates step progress for the visual timeline.
- **Functionality:** Tracking interface bridging active and historic orders. Incorporates a dynamic status timeline and an OTP code display for delivery validation.

### `Consult.tsx` (Telemedicine & Doctor Booking)
- **State Variables:**
  - `phase` ("triage" | "select"): Controls display of symptom bot vs. doctor selection grid.
  - `messages` (TriageMessage[]): Transcript array of the automated chat system.
  - `input` (string): Controlled user text input.
  - `questionIdx` (number): Tracks predefined bot questions sequence.
  - `selectedDoctor` (string | null): ID/name of the highlighted doctor.
  - `selectedConsultType` (string | null): Audio, video, or text selection.
- **Static Variables/Mock Data:**
  - `triageQuestions`: Array of default AI triage queries.
  - `doctors`: Available medical professionals with ratings and fees.
  - `consultTypes`: Communication methods and associated supplementary costs.
- **Methods:**
  - `sendMessage()`: Appends user input, clears the field, and uses `setTimeout` to push the next bot response. Moves to `phase` "select" once questions are exhausted.
- **Functionality:** Interactive triage workflow funneling into a medical professional grid selection interface and checkout/booking.

### `Profile.tsx` (User Account)
- **Static Variables/Mock Data:**
  - `addresses`: Arrays configuring active and default locations.
  - `paymentMethods`: Wave, Orange Money, Cash on Delivery objects.
  - `recentActivity`: Log of historic user actions.
  - `menuItems`: Interface toggles for settings, notifications, security, etc.
- **Functionality:** Centralized portal managing personal details, saved shipping destinations, standard localized payment modules, and security parameters.

### `PharmacyDashboard.tsx` (Partner/Admin Portal)
- **State Variables:**
  - `orders` (Order[]): Live array mapping of inbound/outbound prescriptions for a partner.
  - `selectedOrder` (Order | null): Reference for the detailed split-view modal.
  - `inventory` (Item[]): Tracks fast-moving stock availability in the right sidebar.
- **Static Variables/Mock Data:**
  - `mockOrders`: Array of orders with attached boolean properties like `hasPrescription` and strings like `prescriptionUrl`.
  - `topMedicines`: `name` and `inStock` boolean tracking objects.
  - `columns`: Status mappings (`new`, `preparing`, `ready`).
- **Methods:**
  - `moveOrder(orderId, to)`: Migrates an order node from one column mapping to the next. If transitioning to "ready", issues a 4-digit random numeric `otpCode`.
  - `toggleStock(name)`: Swaps the boolean `inStock` flag for a specifically named local item list.
- **Functionality:** Kanban-style interface for pharmacists to process incoming requests, visually validating uploaded prescriptions in a split modal, assigning couriers, and keeping core local supply levels updated in real-time.

---

## Changelog

### May 21, 2026 — API Integration Updates

#### API Payload Changes
- **Auth Context (`chainId`):** The `UserResponse` returned upon login/registration now includes a `chainId` field. This can be used on the frontend to maintain context of the chain the user belongs to.
- **Product Variant Pricing:** The API now accepts `price` and `stockQuantity` directly at the root of the variant objects in the product creation payload (e.g. `request.variants[0].price`). 
  - *Context:* Previously, variant prices and stock were only saved if they were passed inside the `branchPricing` array (which happens when branches are explicitly selected in the UI). Now, passing them at the variant root ensures default prices/stocks are saved globally/chain-wide into `chain_product_details` even when branches aren't selected.

### May 5, 2026 — Logo Integration

#### Assets Added (`frontend/public/`)
- `logo-full.png` — Full horizontal logo (emblem + wordmark + tagline). Used as the primary logo across all layouts.
- `logo-emb.png` — Emblem/icon-only variant (for future use, e.g., favicons, compact spaces).
- `logo-txt.png` — Wordmark-only variant (for future use).

#### Components Updated

**`src/components/AppSidebar.tsx`**
- Replaced the manually built logo block (green "EP" rounded square + hardcoded "EDAH-PHARMA" text) with `<img src="/logo-full.png" />`.

**`src/components/AppLayout.tsx`**
- Replaced the mobile top-bar logo block ("EP" icon + text) with `<img src="/logo-full.png" />`.

**`src/components/BranchDashboard/Sidebar.tsx`**
- Replaced the Store icon + "EDAH PHARMA" / "Branch Portal" text block with `<img src="/logo-full.png" />`.

**`src/pages/Auth/AuthLayout.tsx`**
- Replaced the "+" icon + "EDAH-PHARMA" text block with `<img src="/logo-full.png" />`.
- Moved the logo out of the padded form column and into an `absolute` positioned container at `top-6 left-6` so it sits flush in the true top-left corner of the screen, unaffected by the form's internal padding (`p-8 sm:p-12 md:p-16 lg:p-24`).

**`src/pages/BranchDashboard.tsx`**
- Replaced the Package icon + "EDAH-PHARMA" / "Partner Dashboard" text block with `<img src="/logo-full.png" />`.

**`src/pages/DoctorPortal/Dashboard/Layout.tsx`**
- Replaced the Stethoscope icon + "EDAH-PHARMA" / "Physician Portal" text block with `<img src="/logo-full.png" />` inside the existing `<Link>` wrapper.

