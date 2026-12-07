import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Leaf, Lock, Mail, User,
  Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight,
  ShieldCheck, Scan,
} from 'lucide-react';

/* ── Inline leaf SVG (same as LoginPage) ── */
const LeafSVG = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 95 C40 95 5 65 5 35 C5 10 20 2 40 2 C60 2 75 10 75 35 C75 65 40 95 40 95Z"
      fill="currentColor" opacity="0.12" />
    <path d="M40 95 C40 95 40 50 40 2" stroke="currentColor" strokeWidth="1.5" opacity="0.18" strokeLinecap="round" />
    <path d="M40 40 C40 40 20 28 10 20" stroke="currentColor" strokeWidth="1" opacity="0.12" strokeLinecap="round" />
    <path d="M40 55 C40 55 58 42 68 32" stroke="currentColor" strokeWidth="1" opacity="0.12" strokeLinecap="round" />
  </svg>
);

const Dot = ({ style }) => (
  <div className="absolute rounded-full bg-green-400/20" style={style} />
);

export default function RegisterPage() {
  const [fullName, setFullName]               = useState('');
  const [email, setEmail]                     = useState('');
  const [password, setPassword]               = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd]                 = useState(false);
  const [showConfirm, setShowConfirm]         = useState(false);
  const [error, setError]                     = useState('');
  const [loading, setLoading]                 = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    if (password.length < 6)          { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try   { await register(fullName, email, password); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.detail || 'Failed to create account. Please try again.'); }
    finally { setLoading(false); }
  };

  const passwordMatch = password && confirmPassword && password === confirmPassword;

  return (
    <div
      className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden page-enter"
      style={{ background: 'linear-gradient(145deg,#f0fdf4 0%,#ffffff 40%,#f0fdfa 70%,#ecfdf5 100%)' }}
    >
      {/* ── BACKGROUND LAYER ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial glows */}
        <div className="absolute rounded-full" style={{ width:500, height:500, top:'-120px', right:'-100px', background:'radial-gradient(circle,rgba(74,222,128,.13) 0%,transparent 70%)' }} />
        <div className="absolute rounded-full" style={{ width:400, height:400, bottom:'-80px', left:'-80px', background:'radial-gradient(circle,rgba(16,185,129,.10) 0%,transparent 70%)' }} />
        <div className="absolute rounded-full" style={{ width:260, height:260, top:'45%', left:'8%', background:'radial-gradient(circle,rgba(134,239,172,.08) 0%,transparent 70%)' }} />

        {/* Dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle,rgba(22,163,74,.08) 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }} />

        {/* Floating leaf shapes */}
        <LeafSVG className="absolute text-green-500 anim-sway"   style={{ width:190, height:230, top:'-20px',  right:'6%',  transform:'rotate(25deg)',  opacity:.7 }} />
        <LeafSVG className="absolute text-emerald-400 anim-float" style={{ width:150, height:185, bottom:'30px', left:'3%',  transform:'rotate(-25deg)', opacity:.6 }} />
        <LeafSVG className="absolute text-green-400 anim-sway"   style={{ width:110, height:135, top:'50%',    right:'4%',  transform:'rotate(50deg)',  opacity:.5, animationDelay:'.7s' }} />
        <LeafSVG className="absolute text-green-300 anim-float"  style={{ width: 80, height: 98, top:'22%',    left:'5%',   transform:'rotate(-18deg)', opacity:.45, animationDelay:'1.1s' }} />
        <LeafSVG className="absolute text-emerald-300 anim-sway" style={{ width: 70, height: 85, bottom:'18%', right:'18%', transform:'rotate(10deg)',  opacity:.4, animationDelay:'1.5s' }} />

        {/* Dots */}
        <Dot style={{ width:10, height:10, top:'15%',   right:'16%' }} />
        <Dot style={{ width: 7, height: 7, top:'62%',   right:'26%' }} />
        <Dot style={{ width:12, height:12, bottom:'20%', left:'18%' }} />
        <Dot style={{ width: 6, height: 6, top:'40%',   left:'28%'  }} />
        <Dot style={{ width: 8, height: 8, bottom:'35%', right:'10%' }} />

        {/* Decorative rings */}
        <div className="absolute rounded-full border border-green-200/40" style={{ width:300, height:300, top:'-80px',  right:'-80px' }} />
        <div className="absolute rounded-full border border-green-200/30" style={{ width:200, height:200, bottom:'-50px', left:'-50px' }} />
        <div className="absolute rounded-full border border-emerald-200/20" style={{ width:140, height:140, top:'32%', right:'6%' }} />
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

        {/* ── Register Card ── */}
        <div className="bg-white/75 backdrop-blur-md rounded-3xl border border-green-100/60 shadow-xl shadow-green-100/40 p-8 anim-fade-up delay-150">

          <div className="mb-6">
            <h1 className="text-[22px] font-black text-gray-900 anim-slide-left">Create Account</h1>
            <p className="text-sm text-gray-500 mt-1 anim-fade-in delay-200">Join PlantGuard AI for unlimited disease tracking</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2.5 p-3.5 bg-red-50/80 border border-red-200 rounded-xl text-red-700 text-sm anim-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="anim-slide-left delay-200">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <User className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/90 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="anim-slide-left delay-250">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address</label>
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
            <div className="anim-slide-left delay-300">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type={showPwd ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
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

            {/* Confirm Password */}
            <div className="anim-slide-left delay-350">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type={showConfirm ? 'text' : 'password'} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className={`w-full pl-10 pr-16 py-2.5 bg-white/90 border rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                    passwordMatch ? 'border-green-400 focus:ring-green-500' : 'border-gray-200 focus:ring-green-500'
                  }`}
                />
                <div className="absolute inset-y-0 right-9 flex items-center">
                  {passwordMatch && <CheckCircle2 className="w-4 h-4 text-green-500 anim-scale-pop" />}
                </div>
                <button
                  type="button" onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 hover:scale-110 transition-all duration-200"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Password match hint */}
            {confirmPassword && !passwordMatch && (
              <p className="text-xs text-red-500 -mt-1 flex items-center gap-1 anim-fade-in">
                <AlertCircle className="w-3 h-3" /> Passwords do not match
              </p>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-sm shadow-green-600/30 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed mt-1 text-sm anim-scale-pop delay-400"
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                : <> Create Account <ArrowRight className="w-4 h-4" /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5 anim-fade-in delay-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-green-600 hover:text-green-700 underline-draw">Sign in here</Link>
          </p>
        </div>

        {/* Features mini strip */}
        <div className="grid grid-cols-3 gap-2 anim-fade-up delay-500">
          {[
            { icon: ShieldCheck, label: 'Secure & Private' },
            { icon: Scan,        label: '95%+ Accuracy'    },
            { icon: Leaf,        label: 'Free to Use'       },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-sm rounded-xl border border-green-100/50 p-2.5 flex flex-col items-center gap-1 text-center shadow-sm hover:scale-105 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-default"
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
