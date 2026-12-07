import React, { useState } from 'react';
import { Calculator, Droplet, Shield, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

const DOSAGE_DATABASE = {
  'Tomato Early Blight': {
    chemical: 'Mancozeb 75% WP / Copper Oxychloride 50% WP',
    organic: 'Neem Seed Kernel Extract (5%) or Trichoderma viride',
    perLiterGrams: 2.5,
    waterPerAcreLiters: 200,
    sprayInterval: '10 to 12 days interval',
    safety: 'Use goggles and face mask. Avoid spraying in hot midday sun.'
  },
  'Tomato Late Blight': {
    chemical: 'Metalaxyl 8% + Mancozeb 64% WP (Ridomil MZ)',
    organic: 'Bordeaux Mixture (1%) or Copper Hydroxide',
    perLiterGrams: 2.5,
    waterPerAcreLiters: 250,
    sprayInterval: '7 to 10 days in humid conditions',
    safety: 'Do not spray before immediate rain. Ensure bottom foliage is thoroughly drenched.'
  },
  'Tomato Bacterial Spot': {
    chemical: 'Copper Oxychloride 50% WP (2.5g) + Streptocycline (0.1g/L)',
    organic: 'Pseudomonas fluorescens (5g/L) bio-bactericide',
    perLiterGrams: 2.5,
    waterPerAcreLiters: 200,
    sprayInterval: '12 to 14 days interval',
    safety: 'Sanitize spray nozzle between different fields.'
  },
  'Two-Spotted Spider Mites': {
    chemical: 'Spiromesifen 22.9% SC (Oberon) or Propergite',
    organic: 'Neem Oil 10,000 PPM (5ml/L) + Potassium soap',
    perLiterGrams: 1.0, // ml per liter
    waterPerAcreLiters: 200,
    sprayInterval: '7 to 9 days interval',
    safety: 'Target the underside of foliage where mite colonies dwell.'
  },
  'Tomato Septoria Leaf Spot': {
    chemical: 'Chlorothalonil 75% WP or Mancozeb',
    organic: 'Copper Soap (Copper Octanoate)',
    perLiterGrams: 2.0,
    waterPerAcreLiters: 200,
    sprayInterval: '10 to 14 days interval',
    safety: 'Wait 5 days after harvest interval before picking fruits.'
  },
  'Default': {
    chemical: 'General Protective Copper Fungicide 50% WP',
    organic: 'Neem Oil 5ml/L + Organic Bio-Shield',
    perLiterGrams: 2.0,
    waterPerAcreLiters: 200,
    sprayInterval: '14 days interval',
    safety: 'Wear protective rubber gloves and mask.'
  }
};

const AREA_MULTIPLIERS = {
  '1_acre': { label: '1 Acre (कपास/टमाटर खेत)', multiplier: 1.0 },
  '2_acres': { label: '2 Acres', multiplier: 2.0 },
  '1_bigha': { label: '1 Bigha (~0.4 Acre)', multiplier: 0.4 },
  '2_bigha': { label: '2 Bigha (~0.8 Acre)', multiplier: 0.8 },
  'home_garden': { label: 'Home Terrace / 5-10 Pots (घरेलू गमले)', multiplier: 0.05 }
};

export default function DosageCalculator({ initialDisease = 'Tomato Early Blight' }) {
  const [selectedDisease, setSelectedDisease] = useState(initialDisease);
  const [selectedArea, setSelectedArea] = useState('1_acre');

  const recipe = DOSAGE_DATABASE[selectedDisease] || DOSAGE_DATABASE['Default'];
  const areaConfig = AREA_MULTIPLIERS[selectedArea] || AREA_MULTIPLIERS['1_acre'];

  const totalWater = Math.round(recipe.waterPerAcreLiters * areaConfig.multiplier);
  const totalChemical = Math.round(totalWater * recipe.perLiterGrams);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-800">
              Pesticide & Fertilizer Dosage Calculator
            </h3>
            <p className="text-[11px] text-slate-400">
              Scientific dosage computation based on farm area and diagnosed pathology
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Area selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Farm / Plot Size (क्षेत्रफल)
          </label>
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {Object.entries(AREA_MULTIPLIERS).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Disease selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Target Disease (लक्षित रोग)
          </label>
          <select
            value={selectedDisease}
            onChange={(e) => setSelectedDisease(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {Object.keys(DOSAGE_DATABASE).filter(d => d !== 'Default').map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Computed Calculation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
            <Droplet className="w-3.5 h-3.5" />
            <span>Water Volume</span>
          </div>
          <div className="text-xl font-black text-emerald-900">{totalWater} Litres</div>
          <div className="text-[10px] text-emerald-600">Total spray solution needed</div>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Required Chemical</span>
          </div>
          <div className="text-xl font-black text-amber-900">{totalChemical} g / mL</div>
          <div className="text-[10px] text-amber-600 truncate" title={recipe.chemical}>
            {recipe.chemical.split('/')[0]}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Spray Cycle</span>
          </div>
          <div className="text-sm font-black text-blue-900 mt-1">{recipe.sprayInterval}</div>
          <div className="text-[10px] text-blue-600">Reapplication timing</div>
        </div>
      </div>

      {/* Prescribed Formula & Organic Alternative */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800">Organic Alternative (जैविक विकल्प): </span>
            <span className="text-slate-600">{recipe.organic}</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800">Farmer Safety Precaution (सुरक्षा निर्देश): </span>
            <span className="text-slate-600">{recipe.safety}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
