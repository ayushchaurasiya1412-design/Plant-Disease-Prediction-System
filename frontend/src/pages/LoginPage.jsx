import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Leaf, Lock, Mail, Eye, EyeOff,
  AlertCircle, Zap, UserCheck, ShieldCheck, Scan,
} from 'lucide-react';

const DEMO_ACCOUNTS = [
  { role: 'Researcher', name: 'Agronomy Researcher', email: 'demo@gmail.com',      password: 'password123' },
  { role: 'Student',    name: 'Student Researcher',  email: 'student@example.com', password: 'password123' },
];

/* ── Inline leaf SVG for background decoration ── */
const LeafSVG = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 95 C40 95 5 65 5 35 C5 10 20 2 40 2 C60 2 75 10 75 35 C75 65 40 95 40 95Z"
      fill="currentColor" opacity="0.12" />
    <path d="M40 95 C40 95 40 50 40 2" stroke="currentColor" strokeWidth="1.5" opacity="0.18" strokeLinecap="round" />
    <path d="M40 40 C40 40 20 28 10 20" stroke="currentColor" strokeWidth="1" opacity="0.12" strokeLinecap="round" />
    <path d="M40 55 C40 55 58 42 68 32" stroke="currentColor" strokeWidth="1" opacity="0.12" strokeLinecap="round" />
    <path d="M40 70 C40 70 24 60 16 52" stroke="currentColor" strokeWidth="1" opacity="0.10" strokeLinecap="round" />
  </svg>
);

const Dot = ({ style }) => (
  <div className="absolute rounded-full bg-green-400/20" style={style} />
);

export default function LoginPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try   { await login(email, password); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.detail || 'Invalid email or password.'); }
    finally { setLoading(false); }
  };

  const handleDemo = async (dEmail, dPass) => {
    setEmail(dEmail); setPassword(dPass); setError(''); setLoading(true);
    try   { await login(dEmail, dPass); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.detail || 'Demo login failed. Ensure the backend is running.'); }
    finally { setLoading(false); }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden page-enter"
      style={{ background: 'linear-gradient(145deg, #f0fdf4 0%, #ffffff 40%, #f0fdfa 70%, #ecfdf5 100%)' }}
    >
      {/* ── BACKGROUND LAYER ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial glows */}
        <div className="absolute rounded-full" style={{ width:520, height:520, top:'-140px', right:'-120px', background:'radial-gradient(circle, rgba(74,222,128,0.13) 0%, transparent 70%)' }} />
        <div className="absolute rounded-full" style={{ width:420, height:420, bottom:'-100px', left:'-100px', background:'radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 70%)' }} />
        <div className="absolute rounded-full" style={{ width:280, height:280, top:'40%', left:'10%', background:'radial-gradient(circle, rgba(134,239,172,0.08) 0%, transparent 70%)' }} />

        {/* Subtle dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(22,163,74,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }} />

        {/* Floating leaf shapes with sway/float animations */}
        <LeafSVG className="absolute text-green-500 anim-sway"  style={{ width:200, height:240, top:'-30px',   right:'8%',  transform:'rotate(20deg)',  opacity:.7 }} />
        <LeafSVG className="absolute text-green-400 anim-float" style={{ width:160, height:195, bottom:'40px', left:'4%',   transform:'rotate(-30deg)', opacity:.6 }} />
        <LeafSVG className="absolute text-emerald-400 anim-sway" style={{ width:120, height:145, top:'55%',    right:'3%',  transform:'rotate(45deg)',  opacity:.5, animationDelay:'.8s' }} />
        <LeafSVG className="absolute text-green-300 anim-float"  style={{ width: 90, height:110, top:'20%',    left:'6%',   transform:'rotate(-15deg)', opacity:.5, animationDelay:'1.2s' }} />

        {/* Floating dots */}
        <Dot style={{ width:10, height:10, top:'18%',   right:'18%' }} />
        <Dot style={{ width: 7, height: 7, top:'65%',   right:'28%' }} />
        <Dot style={{ width:12, height:12, bottom:'22%', left:'20%' }} />
        <Dot style={{ width: 6, height: 6, top:'42%',   left:'30%'  }} />
        <Dot style={{ width: 8, height: 8, bottom:'38%', right:'12%' }} />

        {/* Decorative circles */}
        <div className="absolute rounded-full border border-green-200/40" style={{ width:300, height:300, top:'-80px',   right:'-80px' }} />
        <div className="absolute rounded-full border border-green-200/30" style={{ width:200, height:200, bottom:'-50px', left:'-50px'  }} />
        <div className="absolute rounded-full border border-emerald-200/25" style={{ width:150, height:150, top:'30%',    right:'5%'    }} />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 w-full max-w-md space-y-5">

        {/* Logo */}
        <div className="text-center anim-scale-pop delay-100">
          <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-sm border border-green-100/80 hover:shadow-md transition-shadow duration-300">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-sm shadow-green-400/30 hover:scale-110 hover:rotate-12 transition-transform duration-300">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <div className="text-left">
              <div className="font-black text-gray-900 text-sm leading-none">PlantGuard AI</div>
              <div className="text-[10px] text-gray-400 font-medium">Smart Farming, Healthy Tomorrow.</div>
            </div>
          </div>
        </div>

        {/* ── Login Card ── */}
        <div className="bg-white/75 backdrop-blur-md rounded-3xl border border-green-100/60 shadow-xl shadow-green-100/40 p-8 anim-fade-up delay-200">

          <div className="mb-6">
            <h1 className="text-[22px] font-black text-gray-900 anim-slide-left">Login to Your Account</h1>
            <p className="text-sm text-gray-500 mt-1 anim-fade-in delay-250">Welcome back! Enter your credentials to continue.</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2.5 p-3.5 bg-red-50/80 border border-red-200 rounded-xl text-red-700 text-sm anim-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="anim-slide-left delay-200">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 anim-fade-in delay-200">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/90 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="anim-slide-left delay-250">
              <label className="block text-xs font-bold text-gray-700 mb-1.5 anim-fade-in delay-250">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type={showPwd ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-white/90 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
                <button
                  type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 hover:scale-110 transition-all duration-200"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Login button */}
            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-sm shadow-green-600/30 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed mt-1 anim-scale-pop delay-300"
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <span className="text-sm">Login</span>
              }
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5 anim-fade-in delay-350">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-gray-400 font-medium">OR</span></div>
          </div>

          <p className="text-center text-sm text-gray-500 anim-fade-in delay-400">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-green-600 hover:text-green-700 underline-draw">Register</Link>
          </p>
        </div>

        {/* ── Demo Login Card ── */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-green-100/60 shadow-sm p-5 space-y-3 anim-fade-up delay-400">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
            <Zap className="w-3.5 h-3.5 text-amber-500 anim-bounce" />
            <span>Quick Demo Login</span>
          </div>
          <div className="space-y-2">
            {DEMO_ACCOUNTS.map((acc, i) => (
              <button
                key={i} type="button" disabled={loading}
                onClick={() => handleDemo(acc.email, acc.password)}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-200/80 bg-white/60 hover:bg-green-50/80 hover:border-green-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group disabled:opacity-50"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-black uppercase flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
                    {acc.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-semibold text-gray-800 group-hover:text-green-700 transition-colors">{acc.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{acc.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-green-600 group-hover:translate-x-1 transition-transform duration-200">
                  <UserCheck className="w-3.5 h-3.5" /> Login
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Features mini strip */}
        <div className="grid grid-cols-3 gap-2 anim-fade-up delay-500">
          {[
            { icon: ShieldCheck, label: 'Secure JWT Auth' },
            { icon: Scan,        label: '95%+ Accuracy'   },
            { icon: Leaf,        label: '10 Disease Classes' },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-sm rounded-xl border border-green-100/50 p-2.5 flex flex-col items-center gap-1 text-center shadow-sm hover:scale-105 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-default"
              style={{ animationDelay: `${500 + i * 60}ms` }}
            >
              <f.icon className="w-4 h-4 text-green-600" />
              <span className="text-[10px] font-semibold text-gray-600 leading-tight">{f.label}</span>
            </div>
          ))}
        </div>

        <div className="text-center anim-fade-in delay-600">
          <Link to="/" className="text-xs text-gray-400 hover:text-green-600 hover:underline transition-colors">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
