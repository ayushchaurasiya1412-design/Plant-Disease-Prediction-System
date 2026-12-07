import React, { useState } from 'react';
import { CloudRain, Wind, Thermometer, AlertTriangle, ShieldCheck, Sun, Info } from 'lucide-react';

export default function WeatherRiskAlert() {
  // Agricultural ambient sensors simulation (standard high-risk tomato season)
  const [weather] = useState({
    temperature: 21.5,
    humidity: 84,
    rainChance: 65,
    windSpeed: 12,
    city: 'Agricultural Field Station',
    condition: 'Humid & Overcast'
  });

  // Calculate dynamic pathology risk indices
  const lateBlightRisk = weather.humidity > 80 && weather.temperature <= 24 ? 'CRITICAL' : 'MODERATE';
  const earlyBlightRisk = weather.temperature >= 24 && weather.temperature <= 30 ? 'HIGH' : 'LOW';
  const spiderMiteRisk = weather.temperature > 30 && weather.humidity < 50 ? 'HIGH' : 'LOW';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-800">
              Weather-Based Disease Outbreak Forecaster
            </h3>
            <p className="text-[11px] text-slate-400">
              Microclimate humidity & temperature disease index for tomato crops
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
          Live Synced
        </span>
      </div>

      {/* Atmospheric Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
            <Thermometer className="w-3.5 h-3.5 text-amber-500" />
            <span>Temperature</span>
          </div>
          <div className="text-lg font-black text-slate-800 mt-1">{weather.temperature}°C</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
            <CloudRain className="w-3.5 h-3.5 text-blue-500" />
            <span>Rel. Humidity</span>
          </div>
          <div className="text-lg font-black text-blue-600 mt-1">{weather.humidity}%</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
            <Sun className="w-3.5 h-3.5 text-yellow-500" />
            <span>Rain Probability</span>
          </div>
          <div className="text-lg font-black text-slate-800 mt-1">{weather.rainChance}%</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-teal-500" />
            <span>Wind Speed</span>
          </div>
          <div className="text-lg font-black text-slate-800 mt-1">{weather.windSpeed} km/h</div>
        </div>
      </div>

      {/* Disease Risk Warning */}
      <div className="p-4 rounded-xl bg-rose-50/80 border border-rose-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="text-xs font-bold text-rose-900 flex items-center gap-2">
            <span>Severe Pathology Outbreak Risk: Tomato Late Blight</span>
            <span className="px-2 py-0.2 rounded text-[10px] font-black bg-rose-600 text-white">
              {lateBlightRisk}
            </span>
          </div>
          <p className="text-[11px] text-rose-800/90 leading-relaxed">
            High relative humidity ({weather.humidity}%) combined with mild cool temperatures ({weather.temperature}°C) creates optimal conditions for <em>Phytophthora infestans</em> spore germination. Farmers are advised to apply preventative copper or Mancozeb protective spray before rain showers.
          </p>
        </div>
      </div>
    </div>
  );
}
