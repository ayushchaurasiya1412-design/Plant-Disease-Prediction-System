import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageWrapper from '../components/PageWrapper';
import AnimatedNumber from '../components/AnimatedNumber';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  ScanLine,
  ArrowRight,
  RefreshCw,
  Eye,
  BarChart3,
  PieChart as PieIcon,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts';

const COLORS = ['#2563eb', '#f97316', '#16a34a', '#dc2626', '#8b5cf6', '#06b6d4', '#db2777', '#ca8a04', '#10b981', '#6366f1'];

const DONUT_COLORS = {
  'Early Blight': '#3b82f6',
  'Late Blight': '#f97316',
  'Leaf Mold': '#16a34a',
  'Others': '#94a3b8',
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/history/stats');
      setStats(res.data);
    } catch (err) {
      setError('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-3">
        <RefreshCw className="w-8 h-8 text-green-600 animate-spin" />
        <p className="text-sm text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <AlertTriangle className="w-10 h-10 text-orange-400" />
        <p className="text-gray-600 text-sm">{error}</p>
        <button onClick={fetchStats} className="btn-secondary">
          <RefreshCw className="w-4 h-4" /> Retry
        </button>
      </div>
    );
  }

  const pieData = (stats?.disease_distribution || []).map((d) => ({
    name: d.name.replace('Tomato_', '').replace('Tomato ', '').replace(/_/g, ' '),
    value: d.count,
  }));

  const firstName = user?.full_name?.split(' ')[0] || 'User';

  return (
    <PageWrapper>
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Welcome back! Here's your overview.
          </p>
        </div>
        <Link to="/detect" className="btn-primary self-start sm:self-auto hover-lift">
          <ScanLine className="w-4 h-4" />
          New Scan
        </Link>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-list">
        {/* Total Predictions */}
        <div className="card p-5 hover-lift reveal reveal-item">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center anim-scale-pop">
              <Activity className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Total</span>
          </div>
          <div className="text-3xl font-black text-gray-900 stat-number">
            <AnimatedNumber value={stats?.total_predictions ?? 0} />
          </div>
          <div className="text-xs text-gray-500 mt-0.5 font-medium">Total Predictions</div>
        </div>

        {/* Healthy */}
        <div className="card p-5 hover-lift reveal reveal-item">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center anim-scale-pop" style={{ animationDelay:'.1s' }}>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">Good</span>
          </div>
          <div className="text-3xl font-black text-emerald-600 stat-number">
            <AnimatedNumber value={stats?.healthy_count ?? 0} />
          </div>
          <div className="text-xs text-gray-500 mt-0.5 font-medium">Healthy Leaves</div>
        </div>

        {/* Diseased */}
        <div className="card p-5 hover-lift reveal reveal-item">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center anim-scale-pop" style={{ animationDelay:'.2s' }}>
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">Alert</span>
          </div>
          <div className="text-3xl font-black text-red-500 stat-number">
            <AnimatedNumber value={stats?.diseased_count ?? 0} />
          </div>
          <div className="text-xs text-gray-500 mt-0.5 font-medium">Diseased Leaves</div>
        </div>

        {/* Last Prediction */}
        <div className="card p-5 hover-lift reveal reveal-item">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center anim-scale-pop" style={{ animationDelay:'.3s' }}>
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">Recent</span>
          </div>
          <div className="text-sm font-black text-gray-900 leading-tight">
            {stats?.recent_predictions?.[0]
              ? new Date(
                  stats.recent_predictions[0].created_at.endsWith('Z')
                    ? stats.recent_predictions[0].created_at
                    : stats.recent_predictions[0].created_at + 'Z'
                ).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
              : 'None yet'}
          </div>
          <div className="text-xs text-gray-500 mt-0.5 font-medium">Last Prediction</div>
        </div>
      </div>

      {/* Separate Chart Cards: Bar Graph + Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Disease Frequency Bar Graph */}
        <div className="lg:col-span-7 card p-6 reveal">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-900">Disease Count (Bar Graph)</h2>
                <p className="text-[11px] text-gray-400">Scan frequency by detected class</p>
              </div>
            </div>
          </div>

          {pieData.length > 0 ? (
            <div className="relative h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pieData} margin={{ top: 15, right: 12, left: -20, bottom: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                  />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} allowDecimals={false} />
                  <RechartsTooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                    formatter={(val) => [`${val} scans`, 'Detections']}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={800}>
                    {pieData.map((entry, index) => (
                      <Cell key={`bar-cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-gray-400 text-xs gap-2">
              <BarChart3 className="w-10 h-10 text-gray-200 anim-float" />
              <span>No data yet. Upload leaves to see bar graph.</span>
            </div>
          )}
        </div>

        {/* Card 2: Disease Distribution Donut Chart */}
        <div className="lg:col-span-5 card p-6 reveal">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <PieIcon className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-900">Disease Share (Donut Chart)</h2>
                <p className="text-[11px] text-gray-400">Percentage breakdown</p>
              </div>
            </div>
          </div>

          {pieData.length > 0 ? (
            <div className="relative h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    isAnimationActive={true}
                    animationBegin={200}
                    animationDuration={800}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-52 flex flex-col items-center justify-center text-gray-400 text-xs gap-2">
              <Activity className="w-10 h-10 text-gray-200 anim-float" />
              <span>No data yet. Upload leaves to see distribution.</span>
            </div>
          )}

          {/* Legend */}
          {pieData.length > 0 && (
            <div className="mt-3 space-y-1.5 stagger-list">
              {pieData.slice(0, 4).map((entry, i) => {
                const total = pieData.reduce((s, e) => s + e.value, 0);
                const pct = total > 0 ? Math.round((entry.value / total) * 100) : 0;
                return (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 anim-scale-pop" style={{ backgroundColor: COLORS[i % COLORS.length], animationDelay: `${i*.08}s` }} />
                      <span className="text-gray-600 font-medium truncate max-w-[150px]">{entry.name}</span>
                    </div>
                    <span className="font-bold text-gray-700">{pct}%</span>
                  </div>
                );
              })}
              {pieData.length > 4 && (
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                    <span className="text-gray-500">Others</span>
                  </div>
                  <span className="font-bold text-gray-500">
                    {Math.round((pieData.slice(4).reduce((s, e) => s + e.value, 0) / pieData.reduce((s, e) => s + e.value, 0)) * 100)}%
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recent Predictions */}
      <div className="card p-6 reveal">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-900">Recent Predictions</h2>
            <Link
              to="/history"
              className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1 underline-draw"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {stats?.recent_predictions?.length > 0 ? (
            <div className="space-y-3 stagger-list">
              {stats.recent_predictions.slice(0, 5).map((record) => {
                const dateStr = (() => {
                  const d = new Date(record.created_at.endsWith('Z') ? record.created_at : record.created_at + 'Z');
                  const now = new Date();
                  const diffH = Math.round((now - d) / 3600000);
                  if (diffH < 1) return 'Just now';
                  if (diffH < 24) return `${diffH} hour${diffH > 1 ? 's' : ''} ago`;
                  const diffD = Math.round(diffH / 24);
                  if (diffD === 1) return '1 day ago';
                  return `${diffD} days ago`;
                })();

                return (
                  <div
                    key={record.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 hover:translate-x-1 group"
                  >
                    <div className="img-zoom rounded-xl flex-shrink-0">
                      <img
                        src={record.image_url}
                        alt="Leaf"
                        className="w-11 h-11 rounded-xl object-cover border border-gray-200"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><rect width="44" height="44" fill="%23dcfce7" rx="8"/><text x="22" y="27" text-anchor="middle" font-size="18">🌿</text></svg>';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 truncate group-hover:text-green-700 transition-colors">
                        {record.predicted_disease.replace('Tomato_', '').replace('Tomato ', '').replace(/_/g, ' ')}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${
                            record.is_healthy
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {record.is_healthy ? 'Healthy' : 'Diseased'}
                        </span>
                        <span className="text-xs text-gray-400">{dateStr}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-black text-green-600">{record.confidence_score}%</div>
                      <div className="text-[10px] text-gray-400">confidence</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400 text-xs gap-3">
              <ScanLine className="w-10 h-10 text-gray-200 anim-float" />
              <span>No predictions yet.</span>
              <Link to="/detect" className="btn-primary text-xs py-2 px-4">
                Start First Scan
              </Link>
            </div>
          )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 stagger-list">
        <Link
          to="/detect"
          className="card p-5 flex items-center gap-4 hover-lift cursor-pointer border-transparent hover:border-green-200 group reveal reveal-item"
        >
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <ScanLine className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm">New Detection</div>
            <div className="text-xs text-gray-500">Upload a leaf image</div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-green-500 group-hover:translate-x-1 transition-all duration-200" />
        </Link>

        <Link
          to="/history"
          className="card p-5 flex items-center gap-4 hover-lift cursor-pointer border-transparent hover:border-blue-200 group reveal reveal-item"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Eye className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm">View History</div>
            <div className="text-xs text-gray-500">{stats?.total_predictions ?? 0} records</div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" />
        </Link>

        <Link
          to="/profile"
          className="card p-5 flex items-center gap-4 hover-lift cursor-pointer border-transparent hover:border-purple-200 group reveal reveal-item"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Activity className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm">My Profile</div>
            <div className="text-xs text-gray-500 truncate max-w-[100px]">{user?.email}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-purple-500 group-hover:translate-x-1 transition-all duration-200" />
        </Link>
      </div>
    </div>
    </PageWrapper>
  );
}
