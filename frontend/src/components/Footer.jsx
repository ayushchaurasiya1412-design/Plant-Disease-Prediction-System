import React from 'react';
import { Leaf, ShieldAlert, Cpu, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                <Leaf className="w-4 h-4 fill-white/20" />
              </div>
              <span className="text-xl font-bold text-white">
                AgriVision<span className="text-emerald-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              An intelligent, high-accuracy agricultural diagnostic platform powered by Deep Convolutional Neural Networks (CNN) for early detection and prevention of plant diseases.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <Cpu className="w-4 h-4" />
              <span>Model: Custom 4-Stage CNN (160x160 RGB) • Accuracy: &gt;95%</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-200 mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/" className="hover:text-emerald-400 transition-colors">Home & Overview</a></li>
              <li><a href="/detect" className="hover:text-emerald-400 transition-colors">Leaf Diagnosis</a></li>
              <li><a href="/dashboard" className="hover:text-emerald-400 transition-colors">Analytics Dashboard</a></li>
              <li><a href="/history" className="hover:text-emerald-400 transition-colors">Prediction History</a></li>
            </ul>
          </div>

          {/* Diseases Covered */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-200 mb-3">Key Targets</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>• Early Blight & Late Blight</li>
              <li>• Bacterial Spot & Septoria</li>
              <li>• Leaf Mold & Target Spot</li>
              <li>• Mosaic & Yellow Leaf Curl Virus</li>
              <li>• Two-Spotted Spider Mites</li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Card */}
        <div className="bg-amber-950/40 border border-amber-800/40 rounded-xl p-4 mb-8 flex items-start gap-3 text-amber-200/90 text-xs">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5" />
          <div>
            <span className="font-semibold text-amber-300">Agricultural Advisory Notice: </span>
            Predictions provided by this platform are generated using automated deep learning estimates and should be used as decision-support insights. For commercial field application or severe infestations, always cross-verify with local agronomists or plant pathology laboratories.
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AgriVision AI. B.Tech Computer Science Capstone Project.</p>
          <div className="flex items-center gap-1">
            <span>Engineered with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Sustainable Agriculture</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
