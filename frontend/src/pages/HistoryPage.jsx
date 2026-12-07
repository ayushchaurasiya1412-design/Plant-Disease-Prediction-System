import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PageWrapper from '../components/PageWrapper';
import {
  Search,
  Trash2,
  RefreshCw,
  Eye,
  Filter,
  AlertCircle,
  History,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const PAGE_SIZE = 8;

export default function HistoryPage() {
  const [history, setHistory]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filterType, setFilterType] = useState('all');
  const [error, setError]         = useState('');
  const [page, setPage]           = useState(1);
  const [viewImg, setViewImg]     = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      let url = '/history?limit=200';
      if (search)                url += `&search=${encodeURIComponent(search)}`;
      if (filterType === 'healthy')  url += `&is_healthy=true`;
      if (filterType === 'diseased') url += `&is_healthy=false`;
      const res = await api.get(url);
      setHistory(res.data);
      setPage(1);
    } catch {
      setError('Failed to fetch prediction history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(); }, [filterType]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHistory();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this scan record?')) return;
    try {
      await api.delete(`/history/${id}`);
      setHistory(history.filter((h) => h.id !== id));
    } catch {
      alert('Failed to delete record.');
    }
  };

  const fmtDate = (raw) => {
    const d = new Date(raw.endsWith('Z') ? raw : raw + 'Z');
    return d.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true,
    });
  };

  const cleanName = (name) =>
    name?.replace('Tomato_', '').replace('Tomato ', '').replace(/_/g, ' ') || name;

  const totalPages      = Math.ceil(history.length / PAGE_SIZE);
  const paginatedHistory = history.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <PageWrapper>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 anim-slide-left">Prediction History</h1>
            <p className="text-sm text-gray-500 mt-0.5 anim-fade-in delay-100">Your previous predictions</p>
          </div>
          <button
            onClick={fetchHistory}
            className="btn-secondary self-start sm:self-auto anim-fade-in delay-150 group"
          >
            <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
            Refresh
          </button>
        </div>

        {/* Search + Filter Bar */}
        <div className="card p-4 flex flex-col sm:flex-row gap-3 items-center anim-fade-up delay-100">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by disease..."
              className="input-field pl-10 pr-4 py-2.5"
            />
          </form>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-semibold text-gray-500">Filter:</span>
            {['all', 'healthy', 'diseased'].map((type, i) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 hover:scale-105 anim-scale-pop ${i === 0 ? 'delay-100' : i === 1 ? 'delay-150' : 'delay-200'} ${
                  filterType === type
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm anim-shake">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Table */}
        <div className="card overflow-hidden anim-fade-up delay-200">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <RefreshCw className="w-7 h-7 text-green-600 animate-spin" />
              <span className="text-sm text-gray-400">Loading records...</span>
            </div>
          ) : paginatedHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['#', 'Image', 'Disease', 'Confidence', 'Date', 'Actions'].map((h, i) => (
                      <th
                        key={h}
                        className={`py-3.5 px-5 text-[11px] font-bold uppercase tracking-wider text-gray-400 anim-fade-in ${
                          h === 'Actions' ? 'text-right' : 'text-left'
                        }`}
                        style={{ animationDelay: `${200 + i * 40}ms` }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginatedHistory.map((record, idx) => (
                    <tr
                      key={record.id}
                      className="table-row-hover"
                      style={{ animation: `rowSlide 0.4s cubic-bezier(0.16,1,0.3,1) ${idx * 0.05}s both` }}
                    >
                      <td className="py-3.5 px-5 text-xs font-semibold text-gray-400">
                        {(page - 1) * PAGE_SIZE + idx + 1}
                      </td>
                      <td className="py-3.5 px-5">
                        <button
                          onClick={() => setViewImg(record)}
                          className="group img-zoom rounded-xl"
                        >
                          <img
                            src={record.image_url}
                            alt="Leaf"
                            className="w-12 h-12 rounded-xl object-cover border border-gray-200 hover:scale-110 hover:shadow-md transition-all duration-300"
                            onError={(e) => {
                              e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="%23dcfce7" rx="8"/><text x="24" y="30" text-anchor="middle" font-size="20">🌿</text></svg>';
                            }}
                          />
                        </button>
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-gray-900 text-sm">{cleanName(record.predicted_disease)}</div>
                        <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold anim-badge-pop ${
                          record.is_healthy ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {record.disease_type || (record.is_healthy ? 'Healthy' : 'Diseased')}
                        </span>
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full confidence-bar ${
                                record.confidence_score > 85 ? 'bg-green-500' :
                                record.confidence_score > 60 ? 'bg-amber-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${record.confidence_score}%` }}
                            />
                          </div>
                          <span className="font-bold text-green-600 text-sm">{record.confidence_score}%</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-gray-400 whitespace-nowrap">
                        {fmtDate(record.created_at)}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setViewImg(record)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 hover:scale-110 transition-all duration-200"
                            title="View image"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(record.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 hover:rotate-12 hover:scale-110 transition-all duration-200"
                            title="Delete record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-gray-400">
              <History className="w-12 h-12 text-gray-200 anim-float" />
              <span className="text-sm font-medium anim-fade-in delay-100">No records found.</span>
              <span className="text-xs anim-fade-in delay-200">Upload leaf images to build your history.</span>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="border-t border-gray-100 p-4 flex items-center justify-between anim-fade-in">
              <span className="text-xs text-gray-500">
                Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, history.length)} of {history.length} records
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-110 ${
                        page === p
                          ? 'bg-green-600 text-white anim-scale-pop'
                          : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:scale-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Image Lightbox & Details */}
        {viewImg && (
          <div
            className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ animation: 'fadeIn .2s ease both' }}
            onClick={() => setViewImg(null)}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-100 anim-scale-pop"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setViewImg(null)}
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all shadow-md"
              >
                ✕
              </button>
              <div className="bg-gray-900 flex items-center justify-center max-h-[60vh] overflow-hidden">
                <img
                  src={typeof viewImg === 'string' ? viewImg : viewImg.image_url}
                  alt="Leaf full view"
                  className="w-full max-h-[60vh] object-contain"
                />
              </div>
              {typeof viewImg === 'object' && viewImg.predicted_disease && (
                <div className="p-5 space-y-2 bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">
                      {cleanName(viewImg.predicted_disease)}
                    </h3>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        viewImg.is_healthy ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {viewImg.disease_type || (viewImg.is_healthy ? 'Healthy' : 'Diseased')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                    <div>
                      Confidence: <span className="font-bold text-green-600">{viewImg.confidence_score}%</span>
                    </div>
                    {viewImg.created_at && (
                      <div>{fmtDate(viewImg.created_at)}</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </PageWrapper>
  );
}
