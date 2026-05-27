import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Audit steps tailored by domain
const DEFAULT_STEPS = [
  "Connecting to website secure port...",
  "Capturing high-resolution viewport screenshots...",
  "Evaluating mobile responsive viewport breakpoints...",
  "Analyzing UX wireframes and CTA positions...",
  "Running SEO crawler and meta tags inspection...",
  "Powering up AI Savage Critique engine...",
  "Assembling report & writing emotional damage comments... 😭"
];

const APPLE_STEPS = [
  "Connecting to Cupertino secure CDN...",
  "Scanning titanium mesh and curve vectors...",
  "Inspecting premium SF Pro typography hierarchy...",
  "Evaluating image payloads and next-gen AVIF structures...",
  "Parsing Terms-and-Conditions and footer layout...",
  "Spinning up AI Apple Critic core...",
  "Drafting rich, luxury design roast details... 😭"
];

const GOOGLE_STEPS = [
  "Connecting to Google primary search indexing servers...",
  "Scanning white space and minimalist layout...",
  "Inspecting Roboto and Product Sans font load payloads...",
  "Validating 'I'm Feeling Lucky' button click triggers...",
  "Evaluating search drop-down keyboard traps...",
  "Activating AI Search Index Critic...",
  "Writing boring functional design roasts... 😭"
];

export function ScanningAnimation({ url = "" }) {
  const [currentStep, setCurrentStep] = useState(0);

  const cleanedUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
  const isApple = cleanedUrl.includes('apple.com');
  const isGoogle = cleanedUrl.includes('google.com');

  const steps = isApple ? APPLE_STEPS : isGoogle ? GOOGLE_STEPS : DEFAULT_STEPS;

  useEffect(() => {
    const intervalTime = 4200 / steps.length;
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [steps]);

  // Determine site-specific loading colors & styling
  let laserGradient = "from-[#8b5cf6] to-[#06b6d4]";
  let ringColor = "border-[#8b5cf6]/30";
  let dotColor = "border-[#06b6d4]/40";
  let textAccent = "text-[#06b6d4]";
  let scanProgressGradient = "from-[#8b5cf6] to-[#06b6d4]";
  let orbBg = "from-violet-500/10 to-cyan-500/10";
  let textHighlight = "text-[#8b5cf6]";

  if (isApple) {
    laserGradient = "from-slate-400 via-white to-slate-400";
    ringColor = "border-slate-500/30";
    dotColor = "border-slate-300/40";
    textAccent = "text-slate-300";
    scanProgressGradient = "from-slate-500 via-slate-300 to-slate-600";
    orbBg = "from-slate-500/10 to-white/5";
    textHighlight = "text-slate-300";
  } else if (isGoogle) {
    laserGradient = "from-blue-500 via-red-500 via-yellow-500 to-green-500";
    ringColor = "border-blue-500/20";
    dotColor = "border-green-500/30";
    textAccent = "text-yellow-400";
    scanProgressGradient = "from-blue-500 via-red-500 via-yellow-500 to-green-500";
    orbBg = "from-blue-500/10 via-red-500/5 to-green-500/5";
    textHighlight = "text-blue-400";
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 select-none text-center font-sans max-w-lg w-full">
      
      {/* Glow Scanner Circular Wireframe */}
      <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
        {/* Outer glowing pulsing orb */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-tr ${orbBg} blur-xl animate-pulse`}></div>

        {/* Cyber spinning border */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className={`absolute inset-0 rounded-full border-2 border-dashed ${ringColor}`}
        />

        {/* Secondary reverse spinning border */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className={`absolute inset-2 rounded-full border border-dotted ${dotColor}`}
        />

        {/* Glowing concentric laser sweep */}
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className={`w-32 h-32 rounded-full bg-[#020617] border-2 ${isApple ? 'border-slate-500/60 shadow-[0_0_25px_rgba(255,255,255,0.15)]' : isGoogle ? 'border-blue-500/60 shadow-[0_0_25px_rgba(66,133,244,0.25)]' : 'border-[#8b5cf6]/60 shadow-[0_0_25px_rgba(139,92,246,0.3)]'} flex flex-col items-center justify-center overflow-hidden`}
        >
          <div className="text-3xl font-extrabold text-white animate-pulse font-mono flex items-center">
            {isApple ? "" : isGoogle ? "G" : "AI"}<span className={textAccent}>.</span>
          </div>
          <span className="text-[8px] tracking-widest text-slate-500 uppercase mt-0.5 font-bold">
            Auditing
          </span>

          {/* Sweeping laser line */}
          <motion.div
            animate={{ y: [-64, 64, -64] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className={`absolute left-0 right-0 h-[2px] bg-gradient-to-r ${laserGradient}`}
          />
        </motion.div>
      </div>

      {/* Domain Label */}
      <h3 className="text-xl font-bold font-sans text-white mb-1.5 flex items-center gap-2">
        Scanning <span className={`${textHighlight} underline decoration-dashed decoration-1`}>{cleanedUrl}</span>
      </h3>
      <p className="text-xs font-sans text-slate-400 mb-8 max-w-sm">
        Extricating sitemaps, checking structural contrast tags, and generating custom critiques...
      </p>

      {/* Progress Status Bar */}
      <div className="w-full bg-slate-900 border border-[#1e293b] h-2.5 rounded-full overflow-hidden mb-5">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          transition={{ duration: 0.6 }}
          className={`h-full bg-gradient-to-r ${scanProgressGradient}`}
        />
      </div>

      {/* Dynamic Log Steps Feed */}
      <div className="h-10 flex items-center justify-center w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`text-sm font-semibold font-sans ${textAccent} flex items-center gap-2`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping"></span>
            {steps[currentStep]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ScanningAnimation;
