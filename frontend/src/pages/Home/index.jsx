import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Footer } from '../../components/layout/Footer';
import { Globe, Flame, ShieldAlert, Cpu, Sparkles, TrendingUp, Paintbrush, ArrowRight, Star, Heart, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export function Home() {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  
  // Terminal Preview state
  const [previewUrl, setPreviewUrl] = useState('uglysite.com');
  const [terminalOutput, setTerminalOutput] = useState('');
  const [typing, setTyping] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    if (!isAuthenticated) {
      showToast("Authentication required! Redirecting to secure login...", "warning");
      setTimeout(() => navigate('/login'), 1200);
      return;
    }

    // Redirect to scanning page
    navigate(`/analyze?url=${encodeURIComponent(url.trim())}`);
  };

  const runTerminalPreview = () => {
    if (typing) return;
    setTyping(true);
    setTerminalOutput('');
    
    const prebakedRoasts = [
      `[CRITICAL] Analysing layout grid for ${previewUrl}...`,
      `[WARNING] Capturing DOM structure...`,
      `[ROAST] Your navbar is in active conflict with your hero subtitle. 😭`,
      `[ROAST] This font screams 'I built this template in my sleep in 2011'.`,
      `[ROAST] That primary green hover shadow looks like toxic waste. 😭`,
      `[SUCCESS] Analysis complete. Score: 42/100 (Emotional damage index: 95%).`
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < prebakedRoasts.length) {
        setTerminalOutput(prev => prev + (prev ? '\n' : '') + prebakedRoasts[currentIdx]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTyping(false);
      }
    }, 600);
  };

  return (
    <div className="bg-[#020617] text-white font-sans min-h-screen flex flex-col justify-between overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 flex flex-col items-center justify-center text-center max-w-6xl mx-auto w-full">
        {/* Glow ambient effects */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-violet-500/10 to-cyan-500/5 blur-3xl pointer-events-none -z-10"></div>

        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-950/20 text-[#8b5cf6] text-xs font-semibold uppercase tracking-wider mb-6 shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen Web Design Intelligence</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold font-sans text-white tracking-tight leading-[1.05] max-w-4xl"
        >
          Your website is perfect. <br />
          <span className="bg-gradient-to-r from-[#8b5cf6] via-[#a78bfa] to-[#06b6d4] bg-clip-text text-transparent">
            If it's 2005.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 font-sans text-sm md:text-base max-w-xl mt-6 leading-relaxed"
        >
          Submit any website domain to extract UX color palettes, check semantic SEO headings, emulation breakages, and receive a savage AI roast critique.
        </motion.p>

        {/* Custom URL analyze form */}
        <motion.form
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSearchSubmit}
          className="w-full max-w-xl mt-8 flex flex-col sm:flex-row gap-3 bg-[#0f172a]/30 p-2 rounded-2xl border border-[#1e293b] backdrop-blur-xl shadow-2xl focus-within:border-violet-500/50 transition-all duration-200"
        >
          <div className="flex-1">
            <Input
              id="hero-url-input"
              type="text"
              placeholder="e.g. apple.com, example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              icon={<Globe className="w-4 h-4 text-slate-500" />}
              className="bg-transparent border-none focus:ring-0 focus:bg-transparent h-11"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            className="h-11 shadow-lg shadow-violet-500/20 whitespace-nowrap"
          >
            <Flame className="w-4 h-4 fill-white/10" />
            <span>Roast My Site</span>
          </Button>
        </motion.form>
      </section>

      {/* Interactive AI Roast Terminal Preview */}
      <section className="py-12 px-6 max-w-4xl mx-auto w-full">
        <GlassCard hover={false} glow={true} className="border-[#1e293b]/70 flex flex-col p-0 overflow-hidden shadow-2xl">
          <div className="bg-[#020617] border-b border-[#1e293b]/70 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-4.5 h-4.5 text-[#06b6d4]" />
              <span className="text-xs font-bold font-mono text-slate-400 tracking-wide">AI_CRITIC_ROASTER.SH</span>
            </div>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60"></span>
            </div>
          </div>
          
          <div className="p-6 flex flex-col md:flex-row gap-6 bg-[#020617]/40 min-h-[220px]">
            {/* Control Panel */}
            <div className="flex flex-col gap-4 md:w-1/3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Live Terminal Preview</h4>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                Test a simulated audit directly in this terminal dashboard wrapper.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={previewUrl}
                  onChange={(e) => setPreviewUrl(e.target.value)}
                  placeholder="domain.com"
                  className="bg-[#020617] border border-[#1e293b] rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-600 outline-none focus:border-violet-500/60"
                />
                <Button
                  onClick={runTerminalPreview}
                  disabled={typing}
                  variant="secondary"
                  size="sm"
                  className="w-full text-xs font-mono border-[#1e293b]"
                >
                  {typing ? "Spitting..." : "./run_roast.sh"}
                </Button>
              </div>
            </div>

            {/* Print Output */}
            <div className="flex-1 bg-[#020617] border border-[#1e293b]/70 rounded-2xl p-4 font-mono text-xs text-emerald-400 overflow-y-auto max-h-56 leading-relaxed whitespace-pre-wrap flex flex-col justify-between">
              {terminalOutput ? (
                <span>{terminalOutput}</span>
              ) : (
                <span className="text-slate-600 select-none">// Terminal idle. Type a domain and click execute...</span>
              )}
              {typing && <span className="animate-pulse bg-emerald-400 w-1.5 h-3.5 inline-block ml-1"></span>}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#0f172a]/20 border-y border-[#1e293b]/30 w-full font-sans">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-white">42,910+</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Sites Roasted</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-rose-500">-22%</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Average Score Drop</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#06b6d4]">99.8%</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Dev Accuracy Index</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-extrabold text-[#8b5cf6]">10,480+</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Developers Crying</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto w-full font-sans">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Platform Capabilities</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
            Enterprise analytics components engineered to evaluate, audit, and improve site designs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard>
            <Cpu className="w-8 h-8 text-[#8b5cf6] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Savage AI Roast Critic</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receives hilarious, line-by-line critiques pointing out outdated components, clustered margins, and awkward copy trends.
            </p>
          </GlassCard>

          <GlassCard>
            <ShieldAlert className="w-8 h-8 text-[#06b6d4] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Semantic SEO Checkups</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Parses sitemap files, tags indexing structures, alt-tags markup, and checks metadata sitemaps for fast search indexing.
            </p>
          </GlassCard>

          <GlassCard>
            <Paintbrush className="w-8 h-8 text-[#10b981] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Mood & Color Palette Extractor</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Analyzes hex value distributions, accessibility dark ratios, font stacks, and identifies the brand personality on the fly.
            </p>
          </GlassCard>

          <GlassCard>
            <Globe className="w-8 h-8 text-amber-500 mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Responsive breakages Emulation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Triggers responsive audits to find horizontal scroll overflow issues, tiny tap targets, and cluster layouts on smartphones.
            </p>
          </GlassCard>

          <GlassCard>
            <TrendingUp className="w-8 h-8 text-rose-500 mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Website Progress Tracking</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Run audits on the same domain multiple times to track growth curves, regressions, and watch issues move to a resolved list.
            </p>
          </GlassCard>

          <GlassCard>
            <Sparkles className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-base font-bold text-white mb-2">AI Key Connect Credentials</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Don't want to use our platform credits? Plug in your own OpenAI, Claude, or Gemini keys and pay using your own credits.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="pricing" className="py-20 bg-[#0f172a]/20 border-y border-[#1e293b]/30 w-full font-sans">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">SaaS Subscriptions</h2>
            <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
              Choose platform credits or configure your own provider keys in Settings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <GlassCard hover className="flex flex-col justify-between h-full border-[#1e293b]/70">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Free Core</h4>
                <div className="text-3xl font-extrabold text-white">$0 <span className="text-xs font-medium text-slate-500">/ forever</span></div>
                <ul className="flex flex-col gap-3.5 mt-8 text-xs text-slate-400 font-medium">
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-emerald-400" /> 3 Domain Scans / Month</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-emerald-400" /> Standalone Savage AI Roast</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-emerald-400" /> Basic SEO checklist</li>
                  <li className="flex items-center gap-2 text-slate-600"><Globe className="w-4 h-4 text-slate-700" /> Connect custom AI Provider keys</li>
                </ul>
              </div>
              <Link to="/register" className="w-full mt-8">
                <Button variant="secondary" className="w-full text-xs py-2.5">Start Free</Button>
              </Link>
            </GlassCard>

            {/* Pro */}
            <GlassCard hover glow className="flex flex-col justify-between h-full border-[#8b5cf6]/30">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="text-xs font-bold text-[#8b5cf6] uppercase tracking-widest">Developer Pro</h4>
                  <span className="bg-[#8b5cf6]/10 text-[#8b5cf6] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#8b5cf6]/20">Most Popular</span>
                </div>
                <div className="text-3xl font-extrabold text-white">$19 <span className="text-xs font-medium text-slate-500">/ month</span></div>
                <ul className="flex flex-col gap-3.5 mt-8 text-xs text-slate-300 font-medium">
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#8b5cf6]" /> 100 Domain Scans / Month</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#8b5cf6]" /> Custom Roast Tone Selector</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#8b5cf6]" /> Full SEO & UX Inspections</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#8b5cf6]" /> Website Progress Timeline</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#8b5cf6]" /> Connect Gemini/OpenAI API Keys</li>
                </ul>
              </div>
              <Link to="/register" className="w-full mt-8">
                <Button variant="primary" className="w-full text-xs py-2.5">Upgrade Pro</Button>
              </Link>
            </GlassCard>

            {/* Enterprise */}
            <GlassCard hover className="flex flex-col justify-between h-full border-[#1e293b]/70">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Enterprise</h4>
                <div className="text-3xl font-extrabold text-white">$49 <span className="text-xs font-medium text-slate-500">/ month</span></div>
                <ul className="flex flex-col gap-3.5 mt-8 text-xs text-slate-400 font-medium">
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#06b6d4]" /> Unlimited Domain Audits</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#06b6d4]" /> Full comparison & Roast battle</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#06b6d4]" /> Access to System Admin dashboard</li>
                  <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-[#06b6d4]" /> PDF Reports exports API</li>
                </ul>
              </div>
              <Link to="/register" className="w-full mt-8">
                <Button variant="secondary" className="w-full text-xs py-2.5">Contact Sales</Button>
              </Link>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 max-w-6xl mx-auto w-full font-sans">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Developer Slack</h2>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
            See what real UI/UX professionals are saying after getting roasted.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard hover={false} className="border-[#1e293b]">
            <div className="flex gap-1 text-amber-400 mb-3.5">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic mb-4">
              "I thought my port was a masterpiece. The AI pointed out that my header menu text was completely misaligned on widescreen and my primary button looked like a shiny gelatin dessert. Made the fixes, score rose from 62 to 85. Incredible platform."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-[#8b5cf6]">JM</div>
              <div>
                <h5 className="text-xs font-bold text-white">Jason Miller</h5>
                <span className="text-[10px] text-slate-500 font-sans">Senior React Engineer</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="border-[#1e293b]">
            <div className="flex gap-1 text-amber-400 mb-3.5">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic mb-4">
              "The ability to connect my own Google Gemini API key is a game changer. I'm running unlimited audits essentially for free, pay-as-you-go using my own credits. The UI is ridiculously sleek."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-[#06b6d4]">CL</div>
              <div>
                <h5 className="text-xs font-bold text-white">Clara Lewis</h5>
                <span className="text-[10px] text-slate-500 font-sans">Fullstack Lead</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="border-[#1e293b]">
            <div className="flex gap-1 text-amber-400 mb-3.5">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic mb-4">
              "We roasted our landing site and the comments were brutal but 100% correct. 'Your primary button glow could trigger solar eclipses' made us cry, but the typography shifts to Outfit and Inter totally upgraded our brand aesthetic."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-[#10b981]">TP</div>
              <div>
                <h5 className="text-xs font-bold text-white">Thomas Peterson</h5>
                <span className="text-[10px] text-slate-500 font-sans">Co-founder, Bloom AI</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
