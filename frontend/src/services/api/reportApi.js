import { simulateLatency } from './axios';
import { MOCK_REPORTS, INITIAL_HISTORY } from '../mock/reportMock';
import { safeStorage } from '../../utils/localStorage';
import { authApi } from './authApi';

// Initialise storage collections
if (!safeStorage.getItem('roastmysite_history')) {
  safeStorage.setItem('roastmysite_history', INITIAL_HISTORY);
}

export const reportApi = {
  getHistory: async () => {
    await simulateLatency(400);
    return safeStorage.getItem('roastmysite_history') || INITIAL_HISTORY;
  },

  getReportByUrl: async (url) => {
    await simulateLatency(500);
    const history = safeStorage.getItem('roastmysite_history') || INITIAL_HISTORY;
    
    // Check if we have standard pre-cooked or stored reports
    const cleanedUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    
    // Check local history first to see if there is an active matching analysis
    const existing = history.find(h => h.url === cleanedUrl);
    if (existing) {
      // If example.com has been scanned multiple times, return the correct version
      if (cleanedUrl === 'example.com') {
        const count = history.filter(h => h.url === 'example.com').length;
        if (count > 1) {
          return MOCK_REPORTS["example.com_v2"];
        } else {
          return MOCK_REPORTS["example.com_v1"];
        }
      }
      
      if (MOCK_REPORTS[cleanedUrl]) {
        return MOCK_REPORTS[cleanedUrl];
      }
    }
    
    // Fallback if not directly in mock static, but existed before
    if (MOCK_REPORTS[cleanedUrl]) {
      return MOCK_REPORTS[cleanedUrl];
    }

    // Return a dynamically generated mock report for high realism!
    return generateDynamicReport(cleanedUrl);
  },

  analyzeUrl: async (url) => {
    await simulateLatency(4500); // Realistic scanning latency to display multi-stage loaders
    const cleanedUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    const history = safeStorage.getItem('roastmysite_history') || INITIAL_HISTORY;

    let reportData = null;

    if (cleanedUrl === 'example.com') {
      // Toggle progress scans
      const exampleScans = history.filter(h => h.url === 'example.com');
      if (exampleScans.length === 0) {
        reportData = MOCK_REPORTS["example.com_v1"];
      } else {
        reportData = MOCK_REPORTS["example.com_v2"];
      }
    } else if (MOCK_REPORTS[cleanedUrl]) {
      reportData = MOCK_REPORTS[cleanedUrl];
    } else {
      reportData = generateDynamicReport(cleanedUrl);
    }

    // Add to local history list
    const newHistoryItem = {
      id: `hist-${Date.now()}`,
      url: cleanedUrl,
      score: reportData.score,
      previousScore: reportData.previousScore,
      mood: reportData.mood,
      scannedAt: new Date().toISOString()
    };

    const updatedHistory = [newHistoryItem, ...history];
    safeStorage.setItem('roastmysite_history', updatedHistory);

    // Consumes auth tokens/credits
    await authApi.incrementUsage();

    return reportData;
  },

  deleteReport: async (id) => {
    await simulateLatency(300);
    const history = safeStorage.getItem('roastmysite_history') || INITIAL_HISTORY;
    const updated = history.filter(h => h.id !== id);
    safeStorage.setItem('roastmysite_history', updated);
    return true;
  }
};

// Generates extremely realistic roasts and scores on-the-fly for any URL!
function generateDynamicReport(url) {
  const words = url.split('.');
  const name = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  
  // Custom funny roasts based on url length
  const roasts = [
    `Oh, great. Another landing page with massive glassmorphic gradients. Your hero button has a purple glow that could guide ships at sea, but your layout lacks any real content structure. The text contrast is practically a secret code. 😭`,
    `Your navbar looks like a crowded elevator. There are 8 links fighting for space, and your mobile drawer menu icon looks like a math equation. Also, who selected this font? It screams 'I read a blog post about minimalist design'. 😭`,
    `A classic case of developer-built layout. It has lots of features, but is visually as exciting as a spreadsheets dashboard. Your button rounded corners look totally confused, and we are pretty sure the header is misaligned by exactly 3 pixels. 😭`
  ];
  
  const selectedRoast = roasts[name.length % roasts.length];
  const randScore = 60 + (name.length * 3) % 36; // Generates scores between 60-95
  
  return {
    url,
    score: randScore,
    previousScore: Math.max(randScore - 12, 50),
    improvement: "+12",
    scannedAt: new Date().toISOString(),
    mood: randScore > 80 ? "Sleek SaaS Contender" : "Confused Legacy Template",
    roast: selectedRoast,
    screenshot: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=380&q=80",
    seoIssues: [
      { id: `seo-dyn-1`, type: "critical", title: "Missing dynamic sitemap listing", description: "Search engine crawlers might miss your nested links." },
      { id: `seo-dyn-2`, type: "minor", title: "Images are missing alt text markup", description: "Fails basic screen-reader accessibility tests." }
    ],
    fixedIssues: [
      { id: `fix-dyn-1`, title: "Optimized script bundles and styling loads" }
    ],
    regressions: [],
    uxIssues: [
      { id: `ux-dyn-1`, type: "critical", title: "Hover states have no interactive transitions", description: "Buttons switch color immediately with no micro-transition padding." }
    ],
    responsiveIssues: [
      { id: `resp-dyn-1`, type: "minor", title: "Navbar clusters on tablet width ranges", description: "Links overflow at 768px portrait mode." }
    ],
    colors: [
      { hex: "#0f172a", name: "Slate Primary", usage: "80%" },
      { hex: "#8b5cf6", name: "Purple Highlight", usage: "15%" },
      { hex: "#06b6d4", name: "Cyan Spark", usage: "5%" }
    ],
    typography: {
      headingFont: "Outfit",
      bodyFont: "Inter",
      score: randScore - 5,
      analysis: "Satisfactory readability scale, though body layout sizes are slightly smaller than WCAG default standards."
    },
    performance: {
      loadTime: `${((name.length * 0.1) % 1.5 + 0.3).toFixed(1)}s`,
      fcp: "0.4s",
      fid: "18ms",
      cls: "0.04",
      history: [
        { name: "09:00", load: 1.2, score: randScore - 2 },
        { name: "10:00", load: 0.9, score: randScore }
      ]
    }
  };
}
