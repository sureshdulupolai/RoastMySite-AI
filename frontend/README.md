# 🚀 RoastMySite AI — Website Design Intelligence Platform

An enterprise-grade, highly modular React.js frontend for **"RoastMySite AI"** — an advanced visual auditing, responsiveness emulation, and style metrics SaaS platform. 

Designed for startups and developer agencies, the platform combines detailed structural audits (SEO indexing checklists, typography stacks, WCAG color grids) with customizable, savage AI critique logs.

---

## 🎨 Premium Dark SaaS Design Tokens

The styling architecture implements a premium dark glassmorphism system using **Tailwind CSS v4** and Google Fonts:
- **Heading Font**: **Outfit** (sharp, geometric, premium)
- **Body Font**: **Inter** (ultra-readable sans-serif)
- **Background**: `#020617` (deep space canvas)
- **Card Background**: `#0f172a` (translucent slate plate)
- **Borders**: `#1e293b` (slick divider stroke)
- **Primary Color**: `#8b5cf6` (neon purple branding accent)
- **Accent Highlight**: `#06b6d4` (electric cyan highlight)
- **Success Color**: `#10b981` (emerald green metrics index)

---

## 📂 Highly Modular Directory Architecture

The workspace strictly follows our clean, Django-like component-by-feature architecture rule. Absolutely no fake enterprise wrappers or empty directories are created:

```
src/
├── assets/             # Local images, SVG assets, logos
├── components/         # Reusable shared UI layout components
│   ├── common/         # Buttons, Inputs, Toasts, Empty states, GooglePickerModal
│   ├── layout/         # Navbar, Sidebar, Footer
│   ├── ui/             # GlassCard, Tabs, ScoreMeter
│   └── loaders/        # Skeleton loaders, futuristic ScanningAnimation
├── pages/              # Declarative routes views
│   ├── Home/           # Hero splash and interactive terminal preview
│   ├── Login/          # Normal login + Continue with Google picker flow
│   ├── Register/       # Standard account signup screen
│   ├── Analyze/        # Auditing scanning progress loaders screen
│   ├── Dashboard/      # Interactive score cards, 6 tabs selector, colors & typography grids
│   ├── Compare/        # Side-by-side Roast Battle comparison
│   ├── History/        # Saved audits table, query filters, delete actions
│   ├── Progress/       # Website score growth charts & regression lists
│   ├── Settings/       # AI provider API key connections and usage tracking
│   ├── Admin/          # Users management grid and aggregate latency logs
│   └── NotFound/       # Animated space-themed 404 page
├── services/           # Network & Data Services
│   ├── api/            # Centralized axios.js, authApi.js, reportApi.js, compareApi.js
│   └── mock/           # Prebuilt reportMock.js, mockAuth.js database
├── hooks/              # Custom React hooks (useAuth, useLocalStorage, useToast)
├── context/            # Global State Providers (Auth, Reports, Theme, Toasts)
├── routes/             # ProtectedRoute and AdminRoute controls
├── styles/             # Global Tailwind theme configurations
└── utils/              # LocalStorage safeStorage wrappers
```

---

## ⚡ Core SaaS Engineering Features

### 1. Mock Authentication & Role-Based Access Control
The application supports a complete client-side session engine driven by our custom context layers:
- **Roles**: Distinct `user` and `admin` accounts drove relative views and navigation routes.
- **Route Guards**:
  - `ProtectedRoute`: Secures `/dashboard`, `/analyze`, `/compare`, `/history`, `/progress`, and `/settings`.
  - `AdminRoute`: Restricts `/admin` paths to accounts holding administrative variables.
- **Mock Google SSO picker**: High-fidelity Google account selection modal matching ChatGPT/Notion styling. Links Google emails directly to your active profile in real-time.
- **Mock users database**:
  - Normal User: `user@roastmysite.ai` / `password123`
  - System Admin: `admin@roastmysite.ai` / `admin123`

### 2. User-Owned AI Providers & Key Connectivity
Empower clients to connect their custom credits to run website scans:
- **Connection manager**: Input panel in `/settings` allowing custom keys configurations for **Google Gemini**, **OpenAI (GPT-4)**, and **Claude**.
- **AI Request Source Selector**: Header widget allowing users to select whether to run audits using monthly Platform credits or their own connected credentials.
- **Usage tracking widgets**: Recharts dashboards tracking credit quotas, remaining estimates, connection status, and aggregate daily request logs.

### 3. Smart "Website Progress Tracking"
Coordinates consecutive audits of the same domain path:
- **Growth Curves**: Recharts Area charts plotting score adjustments over successive iterations.
- **Delta Matrices**: Automatically highlights fixed items (moved to active resolved list) and regressions (new performance drops or styling issues introduced).
- **Regression Alarms**: Prompts developers with notifications if page load benchmarks drop during audits.
- **Upgrade commentary**: Roast text adapts dynamically as visual scores improve, declaring *"Congratulations. Your website finally escaped 2016! 😭"*.

### 4. Interactive Components & Visual Auditing
- **6-Tab Dashboard**: Toggle overview gauges, semantic SEO heading tables, color palettes, custom typeface ratios, speed graphs, and code diff suggestions.
- **Responsiveness Emulator Mock**: Toggle desktop viewport screenshots vs a mobile phone shell mockup showing wrap issues.
- **Compare Battle**: Enter two domains side-by-side to watch them fight,declare a winner, and output competitive developer reviews.

---

## 🚀 Verification & Building

To launch the project locally:
```bash
# Run local dev server
npm run dev

# Bundle production build (Tested, Rolldown-compliant)
npm run build
```
Later, the API services inside `src/services/api/` can be connected directly to your custom FastAPI backend without requiring any structural changes to the page layouts or components!
