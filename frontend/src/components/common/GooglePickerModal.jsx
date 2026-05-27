import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GOOGLE_ACCOUNTS } from '../../services/mock/mockAuth';

export function GooglePickerModal({ isOpen, onClose, onSelectAccount }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        {/* Backdrop trigger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-default"
        />

        {/* Account Selector Box */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          className="relative w-full max-w-sm overflow-hidden bg-white text-slate-900 rounded-3xl shadow-2xl z-10 flex flex-col p-7 border border-slate-200"
        >
          {/* Google Logo */}
          <div className="flex justify-center mb-5">
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
          </div>

          <h2 className="text-xl font-bold text-center font-sans text-slate-800 mb-1">
            Choose an account
          </h2>
          <p className="text-xs text-center font-sans text-slate-500 mb-6">
            to continue to <span className="font-semibold text-slate-700">RoastMySite AI</span>
          </p>

          {/* Accounts List */}
          <div className="flex flex-col gap-2 mb-6 max-h-60 overflow-y-auto">
            {GOOGLE_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                onClick={() => {
                  onSelectAccount(account);
                  onClose();
                }}
                className="flex items-center gap-3.5 p-3 rounded-2xl border border-slate-100 hover:bg-slate-50 text-left transition-colors duration-150 group"
              >
                <img
                  src={account.avatar}
                  alt={account.name}
                  className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                />
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-sm font-semibold font-sans text-slate-700 group-hover:text-slate-900 transition-colors truncate">
                    {account.name}
                  </h4>
                  <p className="text-xs font-sans text-slate-400 truncate">
                    {account.email}
                  </p>
                </div>
                <svg className="w-5 h-5 text-slate-300 group-hover:text-slate-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>

          {/* Use another account option */}
          <button
            onClick={() => {
              onSelectAccount({
                email: "custom.oauth@gmail.com",
                name: "Guest Developer",
                avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=guest"
              });
              onClose();
            }}
            className="flex items-center gap-3.5 p-3 rounded-2xl hover:bg-slate-50 text-left transition-colors duration-150 text-slate-600 mb-5 text-sm font-medium font-sans"
          >
            <div className="w-10 h-10 rounded-full border border-slate-200 border-dashed flex items-center justify-center text-slate-400 bg-slate-50">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span>Use another account</span>
          </button>

          {/* Terms Footer */}
          <p className="text-[10px] font-sans text-slate-400 leading-relaxed text-center">
            To continue, Google will share your name, email address, language preference, and profile picture with RoastMySite AI.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default GooglePickerModal;
