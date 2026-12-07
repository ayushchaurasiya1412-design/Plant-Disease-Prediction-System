import React from 'react';
import { AlertTriangle, ShieldCheck, AlertCircle, Info } from 'lucide-react';

/**
 * SeverityMeter — Feature 4: Leaf Damage Severity Estimator
 * Shows a visual severity badge based on confidence score + disease status.
 */
export default function SeverityMeter({ confidence, isHealthy, isHindi }) {
  const getSeverity = () => {
    if (isHealthy) return { level: 'Optimal', hi: 'स्वस्थ', color: 'emerald', icon: ShieldCheck, bar: 100, desc: 'Plant appears healthy. No disease markers detected.', hi_desc: 'पौधा स्वस्थ है। कोई रोग संकेत नहीं मिले।' };
    if (confidence >= 90) return { level: 'Severe', hi: 'गंभीर', color: 'red', icon: AlertTriangle, bar: confidence, desc: 'High confidence disease detection. Immediate agronomic intervention recommended.', hi_desc: 'रोग की गंभीर पहचान हुई है। तुरंत उपचार आवश्यक है।' };
    if (confidence >= 70) return { level: 'Moderate', hi: 'मध्यम', color: 'amber', icon: AlertCircle, bar: confidence, desc: 'Moderate severity. Monitor closely and begin preventive treatment.', hi_desc: 'मध्यम गंभीरता। सतर्क रहें और उपचार शुरू करें।' };
    return { level: 'Mild / Early Stage', hi: 'हल्का / प्रारंभिक', color: 'yellow', icon: Info, bar: confidence, desc: 'Early stage detection. Preventive measures may be sufficient.', hi_desc: 'प्रारंभिक अवस्था। रोकथाम के उपाय पर्याप्त हो सकते हैं।' };
  };

  const s = getSeverity();
  const Icon = s.icon;

  const colorMap = {
    emerald: { badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', bar: 'bg-emerald-500', track: 'bg-emerald-100', ring: 'ring-emerald-200', icon: 'text-emerald-600' },
    red:     { badge: 'bg-red-100 text-red-800 border-red-300',         bar: 'bg-red-500',     track: 'bg-red-100',     ring: 'ring-red-200',     icon: 'text-red-600' },
    amber:   { badge: 'bg-amber-100 text-amber-800 border-amber-300',   bar: 'bg-amber-500',   track: 'bg-amber-100',   ring: 'ring-amber-200',   icon: 'text-amber-600' },
    yellow:  { badge: 'bg-yellow-100 text-yellow-800 border-yellow-300',bar: 'bg-yellow-400',  track: 'bg-yellow-100',  ring: 'ring-yellow-200',  icon: 'text-yellow-600' },
  };

  const c = colorMap[s.color];

  return (
    <div className={`rounded-xl border p-4 ring-1 ${c.ring} ${c.badge.split(' ').find(x => x.startsWith('bg'))} space-y-3`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={`w-5 h-5 ${c.icon}`} />
          <span className="text-sm font-bold text-slate-800">
            {isHindi ? 'रोग गंभीरता (Severity)' : 'Leaf Damage Severity'}
          </span>
        </div>
        {/* Badge */}
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${c.badge}`}>
          {isHindi ? s.hi : s.level}
        </span>
      </div>

      {/* Progress bar */}
      <div>
        <div className={`w-full h-2.5 rounded-full ${c.track} overflow-hidden`}>
          <div
            className={`h-2.5 rounded-full transition-all duration-700 ${c.bar}`}
            style={{ width: `${Math.min(s.bar, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
          <span>0%</span>
          <span className="font-semibold text-slate-600">{confidence?.toFixed(1)}% confidence</span>
          <span>100%</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-600 leading-relaxed">
        {isHindi ? s.hi_desc : s.desc}
      </p>

      {/* Scale legend */}
      <div className="grid grid-cols-4 gap-1 pt-1">
        {[
          { label: isHindi ? 'स्वस्थ' : 'Optimal',  color: 'bg-emerald-400' },
          { label: isHindi ? 'हल्का'  : 'Mild',      color: 'bg-yellow-400' },
          { label: isHindi ? 'मध्यम'  : 'Moderate',  color: 'bg-amber-500' },
          { label: isHindi ? 'गंभीर'  : 'Severe',    color: 'bg-red-500' },
        ].map(item => (
          <div key={item.label} className="flex flex-col items-center gap-1">
            <div className={`w-full h-1.5 rounded-full ${item.color} ${s.level === item.label || s.hi === item.label ? 'opacity-100 ring-2 ring-offset-1 ring-slate-400' : 'opacity-40'}`} />
            <span className="text-[9px] text-slate-500 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
