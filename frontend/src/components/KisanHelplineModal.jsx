import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PhoneCall, MapPin, ExternalLink, HelpCircle, Shield, X, Award } from 'lucide-react';

export default function KisanHelplineModal() {
  const [isOpen, setIsOpen] = useState(false);

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-xl text-xs font-bold transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
      >
        <PhoneCall className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
        <span>Kisan Helpline & KVK Centers</span>
      </button>

      {isOpen && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          aria-modal="true"
          role="dialog"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 animate-in fade-in zoom-in-95 my-auto">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  Farmer Support & Advisory Directory
                </h3>
                <p className="text-xs text-slate-500">
                  Government Krishi Vigyan Kendra (KVK) & National Agricultural Helplines
                </p>
              </div>
            </div>

            {/* Helpline Primary Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-emerald-900">National Kisan Call Center (KCC)</div>
                  <div className="text-[11px] text-emerald-700 mt-0.5">Toll-free agricultural guidance in 22 regional languages</div>
                  <div className="text-lg font-black text-emerald-800 font-mono mt-1">1800-180-1551</div>
                </div>
                <a
                  href="tel:18001801551"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  Call Now
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-blue-900">PM Fasal Bima Yojana (Crop Insurance)</div>
                  <div className="text-[11px] text-blue-700 mt-0.5">Report pest or disease loss within 72 hours for claims</div>
                  <div className="text-lg font-black text-blue-800 font-mono mt-1">1800-180-2117</div>
                </div>
                <a
                  href="https://pmfby.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Agricultural Services List */}
            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-700">Official Agricultural Resources:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Krishi Vigyan Kendra (KVK) Locator</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Soil Health Card Testing Labs</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Close Directory
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
