import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useReport } from '../../context/ReportContext';
import { ScanningAnimation } from '../../components/loaders/ScanningAnimation';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Globe, ArrowRight } from 'lucide-react';

export function Analyze() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { runAnalysis, loading } = useReport();
  const urlParam = searchParams.get('url');

  const [inputUrl, setInputUrl] = useState('');

  useEffect(() => {
    if (urlParam) {
      async function performScan() {
        try {
          await runAnalysis(urlParam);
          // Wait briefly, then transition to Dashboard Report
          navigate('/dashboard');
        } catch (error) {
          console.error("Scan failed:", error);
        }
      }
      performScan();
    }
  }, [urlParam]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    navigate(`/analyze?url=${encodeURIComponent(inputUrl.trim())}`);
  };

  // If no URL is active in query params, show an input prompt card
  if (!urlParam) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex items-center justify-center p-6 font-sans">
        <GlassCard hover={false} glow={true} className="w-full max-w-md p-8 text-center border-[#1e293b] shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-violet-950/30 border border-[#8b5cf6]/20 flex items-center justify-center text-[#8b5cf6] mx-auto mb-5 shadow-lg">
            <Globe className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold font-sans text-white mb-2">Configure Website Scan</h2>
          <p className="text-xs font-sans text-slate-400 max-w-xs mx-auto mb-6 leading-relaxed">
            Enter any domain name below to fire up our responsive and style audits.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              id="analyze-url-input"
              type="text"
              placeholder="e.g. apple.com, google.com"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              icon={<Globe className="w-4 h-4 text-slate-500" />}
              required
            />
            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2 h-11 shadow-lg shadow-violet-500/20"
            >
              <span>Initialize AI Scanner</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex flex-col items-center justify-center p-6">
      <ScanningAnimation url={urlParam} />
    </div>
  );
}

export default Analyze;
