import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Leaf,
  Scan,
  Zap,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Upload,
  Cpu,
  Play,
  Menu,
  X,
  ChevronRight,
  Sun,
  FileText,
  History,
  Languages,
  Camera,
  Star,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Send,
  MessageSquare,
  Clock,
  Users,
  Award,
  Globe,
  Sparkles,
  Activity,
  Layers,
} from 'lucide-react';

/* ── 10 disease categories ───────────────────────────────── */
const DISEASES = [
  { name: 'Target Spot',            img: '/samples/target_spot.jpg'    },
  { name: 'Tomato Mosaic Virus',    img: '/samples/mosaic_virus.jpg'   },
  { name: 'Yellow Leaf Curl Virus', img: '/samples/yellow_curl.jpg'    },
  { name: 'Bacterial Spot',         img: '/samples/bacterial_spot.jpg' },
  { name: 'Early Blight',           img: '/samples/early_blight.jpg'   },
  { name: 'Healthy',                img: '/samples/healthy.jpg'        },
  { name: 'Late Blight',            img: '/samples/late_blight.jpg'    },
  { name: 'Leaf Mold',              img: '/samples/leaf_mold.jpg'      },
  { name: 'Septoria Leaf Spot',     img: '/samples/septoria.jpg'       },
  { name: 'Spider Mites',           img: '/samples/spider_mites.jpg'   },
];

/* ── feature strip (below hero) ─────────────────────────── */
const STRIP = [
  { icon: Leaf,        title: 'Accurate Detection',  sub: 'Powered by Deep Learning' },
  { icon: Zap,         title: 'Instant Results',      sub: 'in Seconds'               },
  { icon: ShieldCheck, title: 'Improve Crop Health',  sub: 'and Yield'                },
  { icon: BarChart3,   title: 'Smart Farming',        sub: 'for a Sustainable Future' },
];

/* ── full features section data ──────────────────────────── */
const FEATURE_CARDS = [
  {
    icon: Scan,
    color: '#dcfce7', iconColor: '#16a34a',
    title: 'AI Disease Detection',
    desc: 'Upload any tomato leaf photo and get instant disease identification in under 2 seconds with 95%+ CNN accuracy.',
    badge: 'Core Feature',
    badgeColor: '#16a34a',
  },
  {
    icon: BarChart3,
    color: '#dbeafe', iconColor: '#2563eb',
    title: 'Analytics Dashboard',
    desc: 'Track detection history, view disease distribution donut charts, and monitor crop health trends over time.',
    badge: 'Dashboard',
    badgeColor: '#2563eb',
  },
  {
    icon: ShieldCheck,
    color: '#ede9fe', iconColor: '#7c3aed',
    title: 'Prevention Guidance',
    desc: 'Get expert-curated treatment plans, agronomic tips and prevention strategies for every detected disease.',
    badge: 'Smart Advice',
    badgeColor: '#7c3aed',
  },
  {
    icon: FileText,
    color: '#fef3c7', iconColor: '#d97706',
    title: 'PDF Lab Reports',
    desc: 'Download professional diagnostic reports with disease info, confidence scores and treatment recommendations.',
    badge: 'Export',
    badgeColor: '#d97706',
  },
  {
    icon: Languages,
    color: '#fce7f3', iconColor: '#db2777',
    title: 'Hindi & English',
    desc: 'Full bilingual support — toggle between English and Hindi results to reach every farmer across India.',
    badge: 'Bilingual',
    badgeColor: '#db2777',
  },
  {
    icon: Camera,
    color: '#cffafe', iconColor: '#0891b2',
    title: 'Live Camera Scan',
    desc: 'Use your device camera to capture leaf photos in real-time — no image downloading required.',
    badge: 'Live',
    badgeColor: '#0891b2',
  },
  {
    icon: History,
    color: '#dcfce7', iconColor: '#16a34a',
    title: 'Scan History',
    desc: 'All past scans are stored, searchable and paginated with timestamps, images and confidence scores.',
    badge: 'Records',
    badgeColor: '#16a34a',
  },
  {
    icon: TrendingUp,
    color: '#fff7ed', iconColor: '#ea580c',
    title: '95%+ Accuracy',
    desc: 'Custom 4-stage CNN trained on 18,000+ labeled tomato leaf images at 160×160 RGB resolution.',
    badge: 'Model',
    badgeColor: '#ea580c',
  },
  {
    icon: Star,
    color: '#fef9c3', iconColor: '#ca8a04',
    title: '10 Disease Classes',
    desc: 'Covers all major tomato diseases — Early Blight, Late Blight, Viral, Bacterial, Fungal, Pest and Healthy.',
    badge: 'Coverage',
    badgeColor: '#ca8a04',
  },
];

const NAV = ['Home', 'About', 'Features', 'Diseases', 'Contact'];

/* ── animations ──────────────────────────────────────────── */
const STYLES = `
  @keyframes scanDown {
    0%   { top: 5%;  opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { top: 95%; opacity: 0; }
  }
  .scan-line { animation: scanDown 3.2s ease-in-out infinite alternate; }

  @keyframes cyanPulse {
    0%,100% { opacity:.75; box-shadow:0 0 35px 6px rgba(34,197,94,.25), 0 0 15px 2px rgba(34,211,238,.3); }
    50%     { opacity:1;   box-shadow:0 0 55px 12px rgba(34,197,94,.45), 0 0 25px 5px rgba(34,211,238,.55); }
  }
  .cyan-ring { animation: cyanPulse 2.8s ease-in-out infinite; }

  @keyframes ringPulse {
    0%,100% { transform:scale(0.92); opacity:.6; }
    50%     { transform:scale(1.15); opacity:.95; }
  }
  .ring-pulse   { animation: ringPulse 2.2s ease-in-out infinite; }
  .ring-pulse-2 { animation: ringPulse 2.2s ease-in-out infinite .8s; }

  @keyframes floatCard {
    0%,100% { transform: translateY(0px); }
    50%     { transform: translateY(-8px); }
  }
  .float-card { animation: floatCard 4s ease-in-out infinite; }

  @keyframes floatCardAlt {
    0%,100% { transform: translateY(0px); }
    50%     { transform: translateY(6px); }
  }
  .float-card-alt { animation: floatCardAlt 3.5s ease-in-out infinite 0.6s; }

  .glass-card {
    background: rgba(10, 26, 18, 0.88);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(74, 222, 128, 0.28);
    box-shadow: 0 20px 50px rgba(0,0,0,0.6), 0 0 25px rgba(34,197,94,0.18);
  }

  @keyframes bracketFlash {
    0%,90%,100% { opacity:1; }
    95%         { opacity:.4; }
  }
  .bracket-flash { animation: bracketFlash 4s ease-in-out infinite; }

  .grid-overlay {
    background-image:
      linear-gradient(rgba(34,197,94,.12) 1px, transparent 1px),
      linear-gradient(90deg, rgba(34,197,94,.12) 1px, transparent 1px);
    background-size: 24px 24px;
  }

  /* Feature card hover lift */
  .feat-card {
    transition: transform .2s ease, box-shadow .2s ease;
  }
  .feat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.10);
  }

  /* Stat counter pulse */
  @keyframes statPop {
    0%   { transform: scale(0.8); opacity:0; }
    100% { transform: scale(1);   opacity:1; }
  }
  .stat-pop { animation: statPop .5s ease forwards; }
`;

export default function LandingPage() {
  const [mobileNav, setMobileNav] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);
  const [heroTab, setHeroTab] = useState('early_blight'); // 'early_blight' or 'healthy'
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/history?search=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => setContactSent(false), 4000);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter',system-ui,sans-serif" }}>
      <style>{STYLES}</style>

      {/* ══════════════════════════ NAVBAR ══════════════════════════ */}
      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[62px]">
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md shadow-green-400/40 group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[15px] font-black text-gray-900 tracking-tight leading-none">
                PlantGuard <span className="text-green-600">AI</span>
              </div>
              <div className="text-[9.5px] font-medium text-gray-400 tracking-wide">Healthy Plants. Better Tomorrow.</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5">
            {NAV.map((label, i) => (
              <a key={label} href={`#${label.toLowerCase()}`}
                className={`px-4 py-2 text-[13px] font-semibold rounded-full transition-all ${
                  i === 0 ? 'bg-green-700 text-white shadow-sm hover:bg-green-800' : 'text-gray-600 hover:text-green-700 hover:bg-green-50'
                }`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
              <Sun className="w-[18px] h-[18px]" />
            </button>
            <Link to="/login" className="px-4 py-2 text-[13px] font-semibold text-gray-700 border border-gray-300 rounded-full hover:border-green-500 hover:text-green-700 transition-all">
              Login
            </Link>
            <Link to="/register" className="px-4 py-2 text-[13px] font-bold text-white bg-green-700 hover:bg-green-800 rounded-full shadow-sm transition-all flex items-center gap-1.5">
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button onClick={() => setMobileNav(!mobileNav)} className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            {mobileNav ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileNav && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1 shadow-lg">
            {NAV.map(label => (
              <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMobileNav(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700">
                {label}
              </a>
            ))}
            <div className="flex gap-2 pt-3 border-t border-gray-100 mt-2">
              <Link to="/login" onClick={() => setMobileNav(false)} className="flex-1 text-center py-2.5 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700">Login</Link>
              <Link to="/register" onClick={() => setMobileNav(false)} className="flex-1 text-center py-2.5 bg-green-700 text-white rounded-xl text-sm font-bold">Get Started</Link>
            </div>
          </div>
        )}
      </header>

      {/* ══════════════════════════ HERO ══════════════════════════ */}
      <section id="home" className="relative overflow-hidden bg-[#031c0e] py-16 lg:py-24" style={{ minHeight: '620px' }}>
        {/* Ambient background glow & hero texture */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img src="/samples/hero_leaf.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#02180c] via-[#032312]/95 to-[#05321a]/80" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-green-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column — Headings & Actions */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>AI-Powered Tomato Crop Pathology • Deep Learning CNN</span>
              </div>

              {/* Main Heading */}
              <h1 className="font-black tracking-tight text-white leading-[1.08]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                AI-Based <br />
                <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-300 bg-clip-text text-transparent">
                  Plant Disease
                </span> <br />
                Detection System
              </h1>

              {/* Subtitle */}
              <p className="text-emerald-100/75 leading-relaxed max-w-xl text-base sm:text-lg font-normal">
                Detect plant diseases early, protect your crops, and boost your harvest yield with the power of Artificial Intelligence and Computer Vision.
              </p>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-emerald-200/90 pt-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>95%+ Lab-Grade Accuracy</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>10 Disease & Health Classes</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Instant Bilingual Prescriptions</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/detect"
                  className="inline-flex items-center gap-2.5 font-bold rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-emerald-600/40"
                  style={{
                    padding: '13px 32px',
                    fontSize: '14.5px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: '#fff',
                  }}
                >
                  <Leaf className="w-4 h-4" /> Start Detection →
                </Link>
                <a
                  href="#diseases"
                  className="inline-flex items-center gap-2 font-semibold rounded-full transition-all duration-200 hover:bg-white/10 text-white border border-white/25 px-6 py-3 text-sm backdrop-blur-md"
                >
                  <Scan className="w-4 h-4 text-emerald-300" />
                  View Supported Diseases
                </a>
              </div>

              {/* Trust Stats Bar */}
              <div className="pt-4 border-t border-emerald-900/50 flex flex-wrap gap-8 text-white/80">
                <div>
                  <div className="text-xl font-black text-white">18,000+</div>
                  <div className="text-xs text-emerald-300/70 font-medium">Trained Leaf Images</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">&lt; 2 Sec</div>
                  <div className="text-xs text-emerald-300/70 font-medium">Inference Latency</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">100% Free</div>
                  <div className="text-xs text-emerald-300/70 font-medium">For Farmers & Students</div>
                </div>
              </div>
            </div>

            {/* Right Column — High-Tech AI Leaf Scanner */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              
              {/* Interactive Sample Switcher Tabs */}
              <div className="flex items-center gap-2 p-1 bg-black/40 backdrop-blur-md border border-emerald-500/30 rounded-xl mb-4 z-20">
                <button
                  onClick={() => setHeroTab('early_blight')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    heroTab === 'early_blight'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-emerald-200/70 hover:text-white'
                  }`}
                >
                  🌿 Early Blight (Diseased)
                </button>
                <button
                  onClick={() => setHeroTab('healthy')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    heroTab === 'healthy'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-emerald-200/70 hover:text-white'
                  }`}
                >
                  ✨ Healthy Leaf (Clean)
                </button>
              </div>

              {/* Scanner Frame Container */}
              <div className="relative w-full max-w-[340px] sm:max-w-[370px] aspect-[4/4.5] rounded-2xl overflow-hidden cyan-ring border border-emerald-400/50 shadow-2xl bg-black">
                
                {/* Real Crisp Leaf Image (No murky filters) */}
                <img
                  src={heroTab === 'early_blight' ? '/samples/early_blight.jpg' : '/samples/healthy.jpg'}
                  alt="Scanned Tomato Leaf"
                  className="w-full h-full object-cover object-center transition-all duration-500"
                />

                {/* Subtle sci-fi optical grid overlay */}
                <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

                {/* Vignette Shadow for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />

                {/* Top Live Status Bar */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-emerald-300 z-10 pointer-events-none bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-emerald-500/20">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-bold">LIVE AI SCANNER</span>
                  </div>
                  <span>160×160 RGB • 60 FPS</span>
                </div>

                {/* Animated Green Laser Scan Line */}
                <div
                  className="scan-line absolute left-0 right-0 pointer-events-none z-20"
                  style={{
                    height: '2.5px',
                    background: 'linear-gradient(90deg, transparent 0%, #34d399 20%, #22c55e 50%, #38bdf8 80%, transparent 100%)',
                    boxShadow: '0 0 16px 4px rgba(34,197,94,.75), 0 0 30px 6px rgba(56,189,248,.4)',
                  }}
                />

                {/* Visual AI Pinpoint Reticles on Disease Lesions */}
                {heroTab === 'early_blight' ? (
                  <>
                    {/* Ring cluster 1 around blight lesion */}
                    <div className="absolute ring-pulse pointer-events-none" style={{ top: '38%', left: '38%', transform: 'translate(-50%, -50%)' }}>
                      <div className="w-16 h-16 rounded-full border-2 border-red-500/80 absolute -top-8 -left-8 animate-ping" />
                      <div className="w-12 h-12 rounded-full border-2 border-red-500/90 bg-red-500/20 absolute -top-6 -left-6" />
                      <div className="w-3 h-3 rounded-full bg-red-500 absolute -top-1.5 -left-1.5 shadow-lg shadow-red-500" />
                      {/* Floating lesion label */}
                      <div className="absolute top-4 left-4 bg-black/80 text-[10px] font-mono text-red-300 border border-red-500/50 px-2 py-0.5 rounded backdrop-blur-sm whitespace-nowrap">
                        Bullseye Lesion (98.4%)
                      </div>
                    </div>

                    {/* Ring cluster 2 */}
                    <div className="absolute ring-pulse-2 pointer-events-none" style={{ top: '65%', left: '68%', transform: 'translate(-50%, -50%)' }}>
                      <div className="w-10 h-10 rounded-full border-2 border-amber-400/80 bg-amber-400/20 absolute -top-5 -left-5" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400 absolute -top-1 -left-1" />
                    </div>
                  </>
                ) : (
                  /* Healthy Leaf Reticle */
                  <div className="absolute ring-pulse pointer-events-none" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <div className="w-24 h-24 rounded-full border-2 border-emerald-400/70 bg-emerald-500/10 absolute -top-12 -left-12" />
                    <div className="w-12 h-12 rounded-full border border-emerald-300/80 absolute -top-6 -left-6" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400 absolute -top-1.5 -left-1.5 shadow-lg shadow-emerald-400" />
                    <div className="absolute top-5 left-5 bg-black/80 text-[10px] font-mono text-emerald-300 border border-emerald-400/50 px-2 py-0.5 rounded backdrop-blur-sm whitespace-nowrap">
                      Healthy Foliage (99.4%)
                    </div>
                  </div>
                )}

                {/* Viewfinder Corner Reticles */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-emerald-400 rounded-tl-lg pointer-events-none bracket-flash" />
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-emerald-400 rounded-tr-lg pointer-events-none bracket-flash" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-emerald-400 rounded-bl-lg pointer-events-none bracket-flash" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-emerald-400 rounded-br-lg pointer-events-none bracket-flash" />
              </div>

              {/* Floating Result Glass Card (Top Right) */}
              <div className="float-card absolute -top-3 -right-2 sm:-right-6 w-52 sm:w-56 glass-card rounded-2xl p-3.5 z-30">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-emerald-300 uppercase tracking-wider">AI DIAGNOSIS</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <h4 className="text-sm font-black text-white leading-tight mb-1.5">
                  {heroTab === 'early_blight' ? 'Tomato Early Blight' : 'Healthy Tomato Leaf'}
                </h4>
                
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{heroTab === 'early_blight' ? 'Confidence: 98.6%' : 'Confidence: 99.4%'}</span>
                </div>

                <div className="text-[10.5px] text-gray-300 bg-white/5 border border-white/10 rounded-lg p-2 leading-relaxed">
                  {heroTab === 'early_blight'
                    ? 'Rx: Mancozeb 75% WP @ 2.5g/L'
                    : 'Status: Optimal chlorophyll balance'}
                </div>
              </div>

              {/* Floating Model Specs Glass Card (Bottom Left) */}
              <div className="float-card-alt absolute -bottom-4 -left-2 sm:-left-6 w-48 sm:w-52 glass-card rounded-xl p-3 z-30 hidden sm:block">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-none">CNN Model v2.4</div>
                    <div className="text-[10px] text-emerald-300 font-mono mt-0.5">42ms • 95.8% Acc</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════ FEATURE STRIP ══════════════════════════ */}
      <section className="bg-white border-y border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STRIP.map((f, i) => (
              <div key={i} className={`flex items-center gap-3.5 px-6 py-5 ${i < 3 ? 'md:border-r border-gray-100' : ''}`}>
                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <f.icon className="w-5 h-5 text-green-600" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-gray-800 leading-tight">{f.title}</div>
                  <div className="text-[11.5px] text-gray-400 mt-0.5">{f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════ HOW IT WORKS ══════════════════════════ */}
      <section id="about" className="py-16 bg-gradient-to-b from-white to-green-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-3">Simple Process</span>
            <h2 className="text-[28px] font-black text-gray-900">How It Works?</h2>
            <p className="text-gray-500 mt-2 text-[14px]">Get disease detection in just 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[calc(16.6%+32px)] right-[calc(16.6%+32px)] h-[2px]" style={{ borderTop:'2px dashed #bbf7d0',zIndex:0 }} />
            {[
              { n:'1', iconBg:'#dbeafe', border:'#bfdbfe', icon:<Upload className="w-8 h-8 text-blue-500" strokeWidth={1.8}/>, title:'Upload Leaf Image', desc:'Choose or drag & drop\na leaf image' },
              { n:'2', iconBg:'#16a34a', border:'#bbf7d0', icon:<Cpu className="w-8 h-8 text-white" strokeWidth={1.8}/>, title:'AI Analysis', desc:'Our model analyzes\nthe image' },
              { n:'3', iconBg:'#dcfce7', border:'#bbf7d0', icon:<CheckCircle2 className="w-8 h-8 text-green-600" strokeWidth={1.8}/>, title:'Get Results', desc:'View disease name,\nconfidence & solutions' },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10">
                <div className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-md" style={{ background:step.iconBg,border:`2px solid ${step.border}` }}>
                  {step.icon}
                  <div className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-green-600 text-white text-xs font-black flex items-center justify-center shadow-sm shadow-green-600/40">{step.n}</div>
                </div>
                <h3 className="font-black text-gray-900 text-[15px] mb-1">{step.title}</h3>
                <p className="text-[12.5px] text-gray-500 leading-relaxed whitespace-pre-line">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════ FEATURES SECTION ══════════════════════════ */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-3">Platform Features</span>
            <h2 className="text-[32px] font-black text-gray-900">Everything You Need to Protect Your Crops</h2>
            <p className="text-gray-500 mt-3 text-[15px] max-w-xl mx-auto leading-relaxed">
              A complete AI-powered agricultural platform built for farmers, researchers and agronomists.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { icon: TrendingUp, value: '95%+',    label: 'Model Accuracy',       color: '#dcfce7', ic: '#16a34a' },
              { icon: Leaf,       value: '10',       label: 'Disease Classes',      color: '#dbeafe', ic: '#2563eb' },
              { icon: Clock,      value: '<2s',      label: 'Detection Speed',      color: '#fef3c7', ic: '#d97706' },
              { icon: Award,      value: '160×160',  label: 'CNN Input Resolution', color: '#ede9fe', ic: '#7c3aed' },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.color }}>
                  <s.icon className="w-6 h-6" style={{ color: s.ic }} />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Feature cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_CARDS.map((f, i) => (
              <div key={i} className="feat-card rounded-2xl border border-gray-100 shadow-sm p-6 bg-white cursor-default">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm" style={{ background: f.color }}>
                    <f.icon className="w-6 h-6" style={{ color: f.iconColor }} />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: f.badgeColor }}>
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-[15px] mb-2">{f.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/detect" className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full shadow-lg shadow-green-600/30 hover:-translate-y-0.5 transition-all text-[14px]">
              Try Detection Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ DISEASE CATEGORIES ══════════════════════════ */}
      <section id="diseases" className="py-10 bg-green-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center shadow-sm">
              <Leaf className="w-4 h-4 text-green-600" />
            </div>
            <h2 className="text-[15px] font-black text-gray-900">
              Supported Tomato Leaf Categories <span className="font-normal text-gray-400 text-[13px]">(Sample Images)</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
            {DISEASES.map((d, i) => (
              <Link to="/detect" key={i} className="group relative rounded-xl overflow-hidden cursor-pointer shadow-sm border-2 border-transparent hover:border-green-500 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                <div className="aspect-square bg-gray-300 overflow-hidden">
                  <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={e=>{ e.target.style.display='none'; e.target.parentElement.style.background='linear-gradient(135deg,#bbf7d0,#86efac)'; }} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 pt-6 pb-2 px-1.5 text-center" style={{ background:'linear-gradient(to top,rgba(0,0,0,.82) 0%,transparent 100%)' }}>
                  <span className="text-white text-[10px] font-bold leading-tight block drop-shadow-sm">{d.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════ CTA BANNER ══════════════════════════ */}
      <section style={{ background:'linear-gradient(90deg,#14532d 0%,#166534 50%,#15803d 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md" style={{ background:'rgba(255,255,255,.12)',border:'1px solid rgba(255,255,255,.2)' }}>
                <Leaf className="w-7 h-7 text-green-200" strokeWidth={1.8} />
              </div>
              <div>
                <div className="text-white font-black text-[18px] leading-tight">Healthy Crops. Prosperous Farmers.</div>
                <div className="text-green-300/80 text-[12px] font-medium mt-0.5">Together towards a greener and healthier future.</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Easy to Use','Reliable Results','Supports Sustainable Agriculture'].map(txt=>(
                <div key={txt} className="flex items-center gap-1.5 text-green-200 text-[13px] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-green-400" strokeWidth={2.5} /> {txt}
                </div>
              ))}
            </div>
            <Link to="/register" className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-white text-green-800 font-black rounded-full shadow-xl hover:-translate-y-0.5 hover:shadow-2xl transition-all text-[14px] whitespace-nowrap">
              Get Started Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ CONTACT SECTION ══════════════════════════ */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-3">Get In Touch</span>
            <h2 className="text-[32px] font-black text-gray-900">Contact Us</h2>
            <p className="text-gray-500 mt-3 text-[15px] max-w-lg mx-auto">Have questions, suggestions or need help? We'd love to hear from you.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* LEFT — Contact info cards */}
            <div className="space-y-5">

              {/* Info cards */}
              {[
                {
                  icon: Mail,
                  color: '#dcfce7', ic: '#16a34a',
                  title: 'Email Us',
                  line1: 'plantguardai@gmail.com',
                  line2: 'support@plantguard.ai',
                },
                {
                  icon: Phone,
                  color: '#dbeafe', ic: '#2563eb',
                  title: 'Call Us',
                  line1: '+91 98765 43210',
                  line2: 'Mon–Sat, 9 AM – 6 PM IST',
                },
                {
                  icon: MapPin,
                  color: '#fef3c7', ic: '#d97706',
                  title: 'Location',
                  line1: 'Department of Computer Science',
                  line2: 'B.Tech Capstone Project — India',
                },
                {
                  icon: Clock,
                  color: '#ede9fe', ic: '#7c3aed',
                  title: 'Response Time',
                  line1: 'Within 24 hours on weekdays',
                  line2: 'GitHub issues responded within 48h',
                },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: c.color }}>
                    <c.icon className="w-5 h-5" style={{ color: c.ic }} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-gray-900">{c.title}</div>
                    <div className="text-[13px] text-gray-600 mt-0.5">{c.line1}</div>
                    <div className="text-[12px] text-gray-400 mt-0.5">{c.line2}</div>
                  </div>
                </div>
              ))}

              {/* Social links */}
              <div className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-[13px] font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-green-600" /> Follow Us
                </div>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Github,   label: 'GitHub',   href: 'https://github.com', color: '#1f2937' },
                    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: '#0a66c2' },
                    { icon: Twitter,  label: 'Twitter',  href: 'https://twitter.com', color: '#1d9bf0' },
                  ].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all text-[13px] font-semibold text-gray-700 hover:text-green-700">
                      <s.icon className="w-4 h-4" style={{ color: s.color }} />
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Contact form */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-black text-gray-900 text-[15px]">Send a Message</div>
                  <div className="text-[12px] text-gray-400">We'll reply within 24 hours</div>
                </div>
              </div>

              {contactSent ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-center">
                    <div className="font-black text-gray-900 text-[15px]">Message Sent!</div>
                    <div className="text-[13px] text-gray-500 mt-1">Thanks for reaching out. We'll get back to you soon.</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Your Name</label>
                    <input
                      type="text" required
                      value={contactForm.name}
                      onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address</label>
                    <input
                      type="email" required
                      value={contactForm.email}
                      onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Message</label>
                    <textarea
                      required rows={5}
                      value={contactForm.message}
                      onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="Write your message, question or feedback here..."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-sm shadow-green-600/30 transition-all hover:-translate-y-0.5 text-[14px]">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ FOOTER ══════════════════════════ */}
      <footer className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-green-700 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-black text-white text-[15px]">PlantGuard AI</div>
                  <div className="text-[10px] text-gray-500">Healthy Plants. Better Tomorrow.</div>
                </div>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed max-w-sm">
                An intelligent, high-accuracy agricultural diagnostic platform powered by Deep CNN for early detection and prevention of tomato plant diseases.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {[
                  { icon: Github,   href: 'https://github.com' },
                  { icon: Linkedin, href: 'https://linkedin.com' },
                  { icon: Twitter,  href: 'https://twitter.com' },
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-700 hover:text-white transition-all">
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Platform links */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-gray-200 mb-4">Platform</h4>
              <ul className="space-y-2.5">
                {[['/', 'Home'], ['/detect', 'Disease Detection'], ['/dashboard', 'Dashboard'], ['/history', 'Scan History'], ['/profile', 'My Profile']].map(([href, label]) => (
                  <li key={href}>
                    <Link to={href} className="text-[13px] text-gray-500 hover:text-green-400 transition-colors flex items-center gap-1.5 group">
                      <ChevronRight className="w-3 h-3 text-gray-700 group-hover:text-green-500 transition-colors" /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diseases covered */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-bold text-gray-200 mb-4">Diseases Covered</h4>
              <ul className="space-y-2 text-[12px] text-gray-500">
                {['Early Blight & Late Blight','Bacterial Spot & Target Spot','Septoria Leaf Spot','Mosaic & Yellow Leaf Curl Virus','Leaf Mold & Spider Mites','Healthy Leaf (baseline)'].map(d=>(
                  <li key={d} className="flex items-start gap-1.5">
                    <span className="text-green-600 mt-0.5">•</span> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
            <p>© {new Date().getFullYear()} PlantGuard AI — B.Tech Computer Science Capstone Project</p>
            <p className="flex items-center gap-1">Built with <span className="text-red-400 mx-0.5">❤️</span> for Sustainable Agriculture</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
