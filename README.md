# 🚀 RoastMySite AI — Enterprise AI Website Intelligence Platform

[![React Frontend](https://img.shields.io/badge/Frontend-React%2019-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![FastAPI Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![AI Engine](https://img.shields.io/badge/AI-Gemini%20%7C%20OpenAI-blueviolet?style=for-the-badge&logo=openai&logoColor=white)](#-ai-analysis-engine)
[![Security Protected](https://img.shields.io/badge/Security-Rate%20Limited-red?style=for-the-badge&logo=google-cloud-security&logoColor=white)](#-security--defensive-pipeline)

RoastMySite AI is an enterprise-grade AI-powered website intelligence platform engineered for advanced UI/UX diagnostics, visual website auditing, SEO inspection, responsiveness analysis, and AI-assisted design evaluation.

Unlike conventional website analyzers, RoastMySite AI combines screenshot rendering, HTML scraping, AI vision analysis, and intelligent reporting systems to generate detailed website intelligence reports with professional improvement suggestions and AI-generated UI roasting.

---

# 🧠 AI Analysis Pipeline

```text
Website URL
     ↓
Headless Browser Rendering
     ↓
Screenshot Capture
     ↓
HTML & Metadata Extraction
     ↓
AI Vision Analysis
     ↓
SEO & UX Diagnostics
     ↓
Smart Report Generation
```

---

# 🏛️ System Architecture Overview

```mermaid
graph TD
    User[Web Browser Client] --> ReactFrontend[React Frontend Dashboard]

    ReactFrontend --> FastAPI[FastAPI Backend API]

    FastAPI --> ScreenshotEngine[Playwright Screenshot Engine]
    FastAPI --> HTMLScanner[SEO & HTML Scanner]
    FastAPI --> VisionAI[AI Vision Analysis Engine]
    FastAPI --> MoodDetector[Website Mood Detection Engine]
    FastAPI --> ReportEngine[AI Report Generator]

    HTMLScanner --> TargetWebsite[Target Website]
    ScreenshotEngine --> TargetWebsite

    VisionAI --> OpenAI[Gemini / OpenAI APIs]

    ReportEngine --> Dashboard[Interactive Report Dashboard]
```

---

# ✨ Core Features

## 🤖 AI Website Roasting Engine
- Funny, savage, mentor-mode, or professional AI reviews
- Detects bad layouts, weak CTA sections, poor spacing, and inconsistent UI patterns
- AI-generated improvement suggestions

---

## 📸 Screenshot Intelligence Engine
- Full-page screenshot rendering
- Desktop, tablet, and mobile viewport analysis
- Visual hierarchy and readability detection

---

## 🔍 SEO & HTML Inspection Engine
- Meta tag analysis
- H1/H2 structure validation
- Missing alt text detection
- Semantic HTML diagnostics
- Broken SEO structure identification

---

## 🎨 UI/UX Detection System
- Color palette analysis
- Typography consistency checks
- Layout spacing diagnostics
- CTA visibility detection
- Accessibility estimation

---

## 🎭 Website Mood Classification
AI automatically detects website design styles such as:

- Modern
- Startup
- Luxury
- Minimal
- Gaming
- Corporate
- Outdated
- Crowded
- Scam-looking 😄

---

## 📱 Responsive Layout Scanner
- Mobile responsiveness diagnostics
- Overlapping component detection
- Navbar collapse analysis
- Button visibility checks

---

## ⚡ Performance Insights
- Heavy image detection
- Script overload estimation
- Loading optimization suggestions
- Lighthouse-ready architecture

---

# 📊 Smart Report Dashboard

Generated reports include:

- Overall Website Score
- AI Roast Section
- UI/UX Problems
- SEO Diagnostics
- Typography Review
- Color Analysis
- Mobile Responsiveness Issues
- Website Mood Detection
- AI Improvement Suggestions
- Screenshot Preview System

---

# 🛡️ Security & Defensive Pipeline

RoastMySite AI integrates strict backend protections to prevent abuse, malicious scans, and server overload.

## 🔐 Security Features

- URL validation system
- Async request throttling
- Rate-limiting middleware
- Screenshot sandbox protection
- Dangerous domain filtering
- Secure API environment variables
- CORS restrictions
- Request timeout protection

---

# ⚡ Performance & Scalability

The platform uses asynchronous processing pipelines for high-performance website analysis.

## 🚀 Optimization Features

- Async screenshot rendering
- Parallel AI analysis tasks
- Optimized image compression
- Cached report generation
- Lightweight API responses
- Modular backend architecture

---

# 🛠️ Tech Stack

## Frontend
- React
- Tailwind CSS
- Framer Motion
- Axios
- Recharts

## Backend
- FastAPI
- Uvicorn
- Playwright
- BeautifulSoup
- Pillow
- httpx
- Pydantic
- AsyncIO

## AI & Vision
- Gemini API
- OpenAI API
- Prompt Engineering
- Vision AI Analysis

---

# 📂 Repository Structure

```text
RoastMySite-AI/
├── frontend/               # React frontend dashboard
├── backend/                # FastAPI backend services
├── screenshots/            # Generated website screenshots
├── ai_engine/              # AI prompts & response systems
├── seo_scanner/            # HTML & metadata analysis
├── report_generator/       # Smart AI report builders
├── middleware/             # Security & rate-limit systems
├── utils/                  # Shared helper utilities
├── static/                 # Frontend static assets
├── .env                    # Environment variables
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/roastmysite-ai.git
cd roastmysite-ai
```

---

## 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 3️⃣ Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend directory:

```env
OPENAI_API_KEY=your_api_key
GEMINI_API_KEY=your_api_key
```

---

# 🧠 Example AI Prompt

```text
Analyze this website professionally.

Give:
1. UI problems
2. UX issues
3. Typography mistakes
4. Color palette problems
5. Mobile responsiveness issues
6. SEO diagnostics
7. Improvement suggestions
8. Final score
9. Funny roast review
```

---

# 🚀 Future Roadmap

## Upcoming Features

- AI Voice Roast
- Public Shareable Reports
- PDF Export Engine
- Competitor Website Comparison
- AI Redesign Generator
- Chrome Extension
- Live DOM Analysis
- Team Collaboration Dashboard

---

# 📌 Learning Objectives

This project is designed to master:

- React Dashboard Architecture
- FastAPI Backend APIs
- AI Integration Workflows
- Async Processing Systems
- Prompt Engineering
- Vision AI Analysis
- Web Scraping
- Production-Level SaaS Design

---

# 👨‍💻 Developer

Built by Suresh Polai 🚀

---

# 📄 License

This project is licensed under a Proprietary Commercial License.

Unauthorized copying, resale, redistribution, or commercial deployment is strictly prohibited.

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.