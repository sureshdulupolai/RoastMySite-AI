/**
 * Detailed Mock Reports and Website Data
 */

export const MOCK_REPORTS = {
  "apple.com": {
    url: "apple.com",
    score: 89,
    previousScore: 88,
    improvement: "+1",
    scannedAt: "2026-05-26T14:30:00Z",
    mood: "Ultra-Minimalist Flex",
    roast: "A 5000-pixel tall image of an iPhone titanium curve. We get it, you are rich and minimalist. The navbar items are so tiny they require surgical precision to tap. And congratulations on making your footer look like a terms-and-conditions document. 😭",
    screenshot: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=380&q=80",
    seoIssues: [
      { id: "seo-1", type: "minor", title: "Heavy image payloads without modern AVIF format", description: "Hero images are high-resolution PNGs instead of next-gen web formats." },
      { id: "seo-2", type: "minor", title: "Missing H1 on localized product splash", description: "Secondary language splash pages skip straight to H2 tags." }
    ],
    fixedIssues: [
      { id: "fixed-1", title: "Adding descriptive ARIA labels to product grids" },
      { id: "fixed-2", title: "Consolidating duplicate script bundles" }
    ],
    regressions: [],
    uxIssues: [
      { id: "ux-1", type: "critical", title: "Text contrast ratio in dark specs footer", description: "Gray text on black background is #666 on #000, failing WCAG AA (requires 4.5:1)." },
      { id: "ux-2", type: "minor", title: "Navbar tap targets are only 24px wide", description: "Mobile layout links are too clustered, leading to accidental misclicks." }
    ],
    responsiveIssues: [
      { id: "resp-1", type: "minor", title: "Horizontal overflow on iPhone SE grid", description: "Pricing columns wrap poorly at 320px viewport." }
    ],
    colors: [
      { hex: "#000000", name: "Solid Black", usage: "60%" },
      { hex: "#f5f5f7", name: "Apple Off-White", usage: "30%" },
      { hex: "#0066cc", name: "Link Blue", usage: "10%" }
    ],
    typography: {
      headingFont: "SF Pro Display",
      bodyFont: "SF Pro Text",
      score: 92,
      analysis: "Outstanding typographic hierarchy, but relies heavily on system-level proprietary apple fonts, causing fallback shifts on Windows/Linux."
    },
    performance: {
      loadTime: "0.8s",
      fcp: "0.4s",
      fid: "12ms",
      cls: "0.01",
      history: [
        { name: "09:00", load: 0.9, score: 88 },
        { name: "10:00", load: 0.85, score: 88 },
        { name: "11:00", load: 0.8, score: 89 },
        { name: "12:00", load: 0.8, score: 89 }
      ]
    }
  },

  "google.com": {
    url: "google.com",
    score: 95,
    previousScore: 95,
    improvement: "0",
    scannedAt: "2026-05-25T10:15:00Z",
    mood: "Boring Functional",
    roast: "A blank white screen with a single input box. Peak minimalism, or peak laziness? The 'I'm Feeling Lucky' button is a relics of 1998 that nobody clicks anymore. Your page loads fast because there is literally nothing on it to load! 😭",
    screenshot: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&h=380&q=80",
    seoIssues: [
      { id: "seo-1", type: "minor", title: "Vague anchor tags in help footer", description: "Footer links use generic terms like 'More' or 'Learn' instead of descriptive text." }
    ],
    fixedIssues: [
      { id: "fixed-1", title: "Optimizing landing payload compressions" }
    ],
    regressions: [],
    uxIssues: [
      { id: "ux-1", type: "minor", title: "Search dropdown keyboard trapping", description: "Tabbing through recommended terms gets stuck on visual chips occasionally." }
    ],
    responsiveIssues: [],
    colors: [
      { hex: "#ffffff", name: "Plain White", usage: "85%" },
      { hex: "#4285f4", name: "Google Blue", usage: "5%" },
      { hex: "#ea4335", name: "Google Red", usage: "4%" },
      { hex: "#fbbc05", name: "Google Yellow", usage: "3%" },
      { hex: "#34a853", name: "Google Green", usage: "3%" }
    ],
    typography: {
      headingFont: "Product Sans",
      bodyFont: "Roboto",
      score: 94,
      analysis: "Highly optimized font payloads, though standard Arial fallbacks look rather plain on generic desktop clients."
    },
    performance: {
      loadTime: "0.3s",
      fcp: "0.15s",
      fid: "4ms",
      cls: "0.00",
      history: [
        { name: "09:00", load: 0.32, score: 95 },
        { name: "10:00", load: 0.3, score: 95 },
        { name: "11:00", load: 0.3, score: 95 }
      ]
    }
  },

  // example.com VERSION 1 (Old analysis)
  "example.com_v1": {
    url: "example.com",
    score: 58,
    previousScore: 58,
    improvement: "0",
    scannedAt: "2026-05-10T12:00:00Z",
    mood: "Boring Academic template",
    roast: "This is literally the default domain used in documentation manuals. It has exactly zero CSS. The layout looks like it was handwritten in a cave on a CRT monitor. Your footer copyright date isn't even dynamic, it's just static text that feels abandoned. 😭",
    screenshot: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&h=380&q=80",
    seoIssues: [
      { id: "seo-1", type: "critical", title: "Missing Meta Description tag", description: "Search engines have to scrape body copy which leads to horrible search snippets." },
      { id: "seo-2", type: "critical", title: "Heading hierarchy jumps from H1 to H3", description: "Skips H2, confusing accessibility screen readers." },
      { id: "seo-3", type: "minor", title: "No viewport settings", description: "Makes rendering on mobile scale incorrectly." }
    ],
    fixedIssues: [],
    regressions: [],
    uxIssues: [
      { id: "ux-1", type: "critical", title: "Absolutely no visual styling or layout hierarchy", description: "Plain black text on pure white background spans 100% of viewport, leading to poor line-length readability." },
      { id: "ux-2", type: "critical", title: "No clickable call-to-action button", description: "Links are simply plain blue underlined text with no hover effects." }
    ],
    responsiveIssues: [
      { id: "resp-1", type: "critical", title: "Completely unresponsive layout", description: "Font size is tiny on smartphones and containers fail to adjust relative to width." }
    ],
    colors: [
      { hex: "#ffffff", name: "Raw White", usage: "90%" },
      { hex: "#000000", name: "Ink Black", usage: "9%" },
      { hex: "#0000ee", name: "Pure Blue Link", usage: "1%" }
    ],
    typography: {
      headingFont: "Times New Roman",
      bodyFont: "Times New Roman",
      score: 30,
      analysis: "Default serif font makes the website look like a tax return document. Poor line spacing."
    },
    performance: {
      loadTime: "1.9s",
      fcp: "1.2s",
      fid: "48ms",
      cls: "0.22",
      history: [
        { name: "Old", load: 1.9, score: 58 }
      ]
    }
  },

  // example.com VERSION 2 (New analysis after fixes!)
  "example.com_v2": {
    url: "example.com",
    score: 81,
    previousScore: 58,
    improvement: "+23",
    scannedAt: "2026-05-27T08:50:00Z",
    mood: "Modern Startup Wannabe",
    roast: "Congratulations! Your website finally escaped 2016. Your navbar stopped fighting with itself and you actually added a card layout. Still, your primary button has a massive purple glow that could trigger solar eclipses, and your hero subtitle is a generic SaaS buzzword soup. But hey, at least you are responsive now! 😭",
    screenshot: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&h=380&q=80",
    seoIssues: [
      { id: "seo-3", type: "minor", title: "No viewport settings", description: "Makes rendering on mobile scale incorrectly." }
    ],
    fixedIssues: [
      { id: "fixed-1", title: "Added a beautiful Meta Description tag" },
      { id: "fixed-2", title: "Fixed heading hierarchy (H1 -> H2)" },
      { id: "fixed-3", title: "Built interactive hover states on all navigations" }
    ],
    regressions: [
      { id: "regr-1", type: "minor", title: "Heavy background script wrapper imported", description: "You added a custom animation bundle that introduced a 180ms delay to First Contentful Paint." }
    ],
    uxIssues: [
      { id: "ux-2", type: "minor", title: "CTA button glow has poor dark contrast", description: "Purple neon glow on dark backgrounds can make the text slightly blurry to read." }
    ],
    responsiveIssues: [],
    colors: [
      { hex: "#0b0f19", name: "Deep Navy Blue", usage: "70%" },
      { hex: "#1e293b", name: "Slate Card Color", usage: "20%" },
      { hex: "#8b5cf6", name: "Primary Neon Purple", usage: "8%" },
      { hex: "#06b6d4", name: "Cyan Highlight", usage: "2%" }
    ],
    typography: {
      headingFont: "Outfit",
      bodyFont: "Inter",
      score: 85,
      analysis: "Massive upgrade! Changed Times New Roman to Outfit and Inter. Readability is outstanding."
    },
    performance: {
      loadTime: "0.6s",
      fcp: "0.3s",
      fid: "8ms",
      cls: "0.02",
      history: [
        { name: "Scan 1 (Old)", load: 1.9, score: 58 },
        { name: "Scan 2 (New)", load: 0.6, score: 81 }
      ]
    }
  }
};

// Returns standard list of default reports
export const INITIAL_HISTORY = [
  {
    id: "hist-1",
    url: "apple.com",
    score: 89,
    previousScore: 88,
    mood: "Ultra-Minimalist Flex",
    scannedAt: "2026-05-26T14:30:00Z"
  },
  {
    id: "hist-2",
    url: "google.com",
    score: 95,
    previousScore: 95,
    mood: "Boring Functional",
    scannedAt: "2026-05-25T10:15:00Z"
  },
  {
    id: "hist-3",
    url: "example.com",
    score: 58,
    previousScore: 58,
    mood: "Boring Academic template",
    scannedAt: "2026-05-10T12:00:00Z"
  }
];

export const MOCK_ADMIN_STATS = {
  usersCount: 1420,
  activeRequests: 489,
  flaggedReports: 3,
  platformLatency: "128ms",
  uptime: "99.98%",
  monthlyRequests: [
    { month: "Jan", requests: 12000 },
    { month: "Feb", requests: 19000 },
    { month: "Mar", requests: 32000 },
    { month: "Apr", requests: 45000 },
    { month: "May", requests: 58000 }
  ],
  providersUsage: [
    { name: "Platform Core", value: 65 },
    { name: "User Gemini Keys", value: 20 },
    { name: "User OpenAI Keys", value: 12 },
    { name: "User Claude Keys", value: 3 }
  ],
  recentUsers: [
    { id: "u-98", name: "David Miller", email: "david@miller.co", role: "user", scans: 12, plan: "Pro" },
    { id: "u-99", name: "Elena Rostova", email: "elena@design.io", role: "user", scans: 24, plan: "Enterprise" },
    { id: "u-100", name: "Sarah Architect", email: "admin@roastmysite.ai", role: "admin", scans: 5, plan: "Enterprise" }
  ]
};
