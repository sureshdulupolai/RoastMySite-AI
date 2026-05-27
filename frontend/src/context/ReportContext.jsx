import React, { createContext, useContext, useState, useEffect } from 'react';
import { reportApi } from '../services/api/reportApi';
import { compareApi } from '../services/api/compareApi';
import { useToast } from './ToastContext';
import { useAuth } from './AuthContext';
import { safeStorage } from '../utils/localStorage';

const ReportContext = createContext();

export function ReportProvider({ children }) {
  const [activeReport, setActiveReport] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [compareData, setCompareData] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [aiTyping, setAiTyping] = useState(false);
  const { showToast } = useToast();
  const { incrementUsage } = useAuth();

  const fetchHistory = async () => {
    try {
      const list = await reportApi.getHistory();
      setHistory(list);
    } catch (error) {
      console.error("Failed to load reports history:", error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Synchronise chat history whenever activeReport changes
  useEffect(() => {
    if (activeReport) {
      const storedChat = safeStorage.getItem(`roastmysite_chat_${activeReport.url}`);
      if (storedChat && storedChat.length > 0) {
        setChatMessages(storedChat);
      } else {
        // Pre-populate with extremely detailed, comprehensive initial audit message
        const seoAlerts = activeReport.seoIssues.map((issue, idx) => `${idx + 1}. **${issue.title}**: ${issue.description}`).join('\n');
        const uxAlerts = activeReport.uxIssues?.map((issue, idx) => `${idx + 1}. **${issue.title}**: ${issue.description}`).join('\n') || "No critical UX faults flagged.";
        
        const initialMessages = [
          {
            id: `msg-init-1-${activeReport.url}`,
            sender: "ai",
            text: `👋 Greetings! I am your AI Website Intelligence Copilot. I have completed a high-precision aesthetic and technical audit on **${activeReport.url}**.\n\nMy deep analysis graded this site as **${activeReport.score >= 90 ? 'Grade A (Pristine)' : activeReport.score >= 75 ? 'Grade B (Optimized)' : 'Grade C (Critique Required)'}** with an overall core score of **${activeReport.score}/100**.\n\n*Aesthetic mood block identified: "${activeReport.mood || 'Standard SaaS Layout'}"*`,
            timestamp: new Date().toISOString()
          },
          {
            id: `msg-init-2-${activeReport.url}`,
            sender: "ai",
            text: `### 🔴 IDENTIFIED ARCHITECTURAL & UX FAULTS\n${uxAlerts}\n\n### 🔍 TARGETED SEO METRICS\n${seoAlerts || "No critical search metadata failures detected!"}`,
            timestamp: new Date().toISOString()
          },
          {
            id: `msg-init-3-${activeReport.url}`,
            sender: "ai",
            text: `### 💡 CUSTOM RECONSTRUCTION CODE\nHere is a dedicated, semantic structure change for **${activeReport.url}** to optimize visual ergonomics immediately:\n\n\`\`\`jsx\n// Tailored layout refinement for ${activeReport.url}\n<div className="w-full p-6 bg-[#0f172a] border border-[#1e293b] rounded-2xl shadow-xl">\n  <h3 className="text-sm font-black font-sans text-white uppercase tracking-wider mb-2">Aesthetic Optimizations</h3>\n  <p className="text-xs text-slate-400 font-sans leading-relaxed">Configured to load fallback geometric fonts: ${activeReport.typography?.headingFont || 'Outfit'}.</p>\n</div>\n\`\`\`\n\nFeel free to ask me to write custom styles, generate layout fixes, or analyze specific files!`,
            timestamp: new Date().toISOString()
          }
        ];
        setChatMessages(initialMessages);
        safeStorage.setItem(`roastmysite_chat_${activeReport.url}`, initialMessages);
      }
    } else {
      setChatMessages([]);
    }
  }, [activeReport]);

  const runAnalysis = async (url) => {
    setLoading(true);
    setActiveReport(null);
    try {
      showToast(`Initializing deep scan for ${url}...`, 'info');
      const data = await reportApi.analyzeUrl(url);
      
      // Update history list in context state
      await fetchHistory();
      
      // Trigger user session credit usage increment in Auth Context
      await incrementUsage();

      setActiveReport(data);
      showToast(`Scan complete for ${url}! View the roast report now.`, 'success');
      return data;
    } catch (error) {
      showToast("Scan failed. Unable to fetch website DOM.", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loadReportDirectly = async (url) => {
    setLoading(true);
    try {
      const data = await reportApi.getReportByUrl(url);
      setActiveReport(data);
      return data;
    } catch (error) {
      showToast("Failed to retrieve report", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const sendChatMessage = async (text) => {
    if (!text.trim() || !activeReport) return;

    const userMsg = {
      id: `msg-user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toISOString()
    };

    const updatedWithUser = [...chatMessages, userMsg];
    setChatMessages(updatedWithUser);
    safeStorage.setItem(`roastmysite_chat_${activeReport.url}`, updatedWithUser);

    // Trigger AI typing loader
    setAiTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulated AI brain processing delay

    // Generate intelligent response based on user inputs!
    let replyText = "";
    const lower = text.toLowerCase();
    
    if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
      replyText = `Hello there! I'm your dedicated website intelligence consultant for **${activeReport.url}**. I'm holding a high-precision digital analysis model of your **${activeReport.mood}** layout.\n\nHow can I help you optimize your typography (currently ${activeReport.typography?.headingFont || 'Outfit'}), adjust palette colors, or reconstruct layout grids today?`;
    } else if (lower.includes('navbar') || lower.includes('menu')) {
      replyText = `Excellent question. To fix the navigation bar for **${activeReport.url}**, I highly suggest using a responsive flex header built with **Tailwind CSS**. This implements geometric Outfit typography and custom hover states:\n\n\`\`\`jsx\n// AI Copilot Navbar Fix for ${activeReport.url}\n<header className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur-md border-b border-[#1e293b] px-6 py-4 flex items-center justify-between">\n  <span className="font-sans font-black tracking-tight text-white">${activeReport.url.split('.')[0].toUpperCase()}</span>\n  <button className="px-4 py-2 bg-[#8b5cf6] text-xs font-bold text-white rounded-xl shadow-lg shadow-[#8b5cf6]/20 transition-all hover:-translate-y-0.5 hover:bg-[#7c3aed]">\n    Get Started\n  </button>\n</header>\n\`\`\``;
    } else if (lower.includes('font') || lower.includes('typography') || lower.includes('text')) {
      replyText = `Regarding **${activeReport.url}**'s typography setup (currently analyzed as **${activeReport.typography?.headingFont || 'outdated system fonts'}**): You must load Google Fonts **Outfit** (headings) and **Inter** (body text). Add this to your head meta tags and CSS templates:\n\n\`\`\`css\n/* CSS font upgrade variables for ${activeReport.url} */\n@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Outfit:wght@500;700;900&display=swap');\n\nbody {\n  font-family: 'Inter', sans-serif;\n  color: #f8fafc;\n}\nh1, h2, h3 {\n  font-family: 'Outfit', sans-serif;\n  font-weight: 700;\n}\n\`\`\``;
    } else if (lower.includes('color') || lower.includes('contrast') || lower.includes('button')) {
      replyText = `To pass WCAG contrast guidelines on **${activeReport.url}**, change your CTA buttons background from light grey to neon purple (\`#8b5cf6\`) or emerald green (\`#10b981\`). This matches your dark theme tokens perfectly and creates a glowing, premium visual weight:\n\n\`\`\`html\n<!-- Beautiful accessibility compliant button for ${activeReport.url} -->\n<button class="px-5 py-2.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-sm font-bold text-white rounded-xl border border-[#8b5cf6]/40 shadow-lg shadow-[#8b5cf6]/20 transition-all">\n  Register Account\n</button>\n\`\`\``;
    } else {
      replyText = `Savage AI Critic here! I hear your prompt regarding *"${text}"* for **${activeReport.url}**. Honestly, that's a brilliant question. But before we get into it, let's fix your misaligned grid borders! 😭\n\nIf you want to integrate customized code layers for this, here is a highly scalable CSS component you can drop right in:\n\n\`\`\`jsx\n<div className="relative p-6 rounded-2xl border border-[#1e293b] bg-[#0f172a]/50 backdrop-blur-xl hover:border-[#8b5cf6]/30 transition-all duration-300">\n  <span className="text-xs font-bold text-slate-400">Website Copilot Container</span>\n</div>\n\`\`\`\n\nWhat other part of the site architecture should we restructure next?`;
    }

    const aiMsg = {
      id: `msg-ai-${Date.now()}`,
      sender: "ai",
      text: replyText,
      timestamp: new Date().toISOString()
    };

    const finalizedHistory = [...updatedWithUser, aiMsg];
    setChatMessages(finalizedHistory);
    safeStorage.setItem(`roastmysite_chat_${activeReport.url}`, finalizedHistory);
    setAiTyping(false);
  };

  const runComparison = async (urlA, urlB) => {
    setLoading(true);
    setCompareData(null);
    try {
      showToast(`Spawning roast battle: ${urlA} vs ${urlB}...`, 'info');
      const data = await compareApi.compareWebsites(urlA, urlB);
      setCompareData(data);
      showToast("Roast Battle complete! Declaration ready.", 'success');
      return data;
    } catch (error) {
      showToast("Roast battle failed. Ensure both URLs are reachable.", 'error');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeHistoryItem = async (id) => {
    try {
      await reportApi.deleteReport(id);
      setHistory(prev => prev.filter(item => item.id !== id));
      showToast("Audit report removed from history.", 'info');
    } catch (error) {
      showToast("Failed to delete report.", 'error');
    }
  };

  return (
    <ReportContext.Provider
      value={{
        activeReport,
        history,
        loading,
        compareData,
        chatMessages,
        aiTyping,
        runAnalysis,
        loadReportDirectly,
        runComparison,
        removeHistoryItem,
        sendChatMessage,
        fetchHistory,
        setActiveReport
      }}
    >
      {children}
    </ReportContext.Provider>
  );
}

export const useReport = () => {
  const context = useContext(ReportContext);
  if (!context) throw new Error('useReport must be used within ReportProvider');
  return context;
};
