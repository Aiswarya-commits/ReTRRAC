import React, { useEffect, useState } from 'react';
import { Star, CheckCircle2, EyeOff, Trash2, RefreshCw } from 'lucide-react';
import { api } from '../../lib/api';
import { getCourseById } from '../../data/coursesCatalog';

// Admin Dashboard → Testimonials: approve, hide or delete student testimonials.
export default function AdminTestimonials() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const d = await api('/api/testimonials/admin');
      setList(d.testimonials || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    try {
      const d = await api(`/api/testimonials/admin/${id}`, { method: 'PATCH', body: { status } });
      setList((l) => l.map((t) => (t.id === id ? d.testimonial : t)));
    } catch (e) { setError(e.message); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this testimonial permanently?')) return;
    try {
      await api(`/api/testimonials/admin/${id}`, { method: 'DELETE' });
      setList((l) => l.filter((t) => t.id !== id));
    } catch (e) { setError(e.message); }
  };

  const pending = list.filter((t) => t.status !== 'approved').length;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Student Testimonials</h3>
          <p className="text-xs text-slate-500">Submitted from course pages. Only approved testimonials are shown on the website. {pending > 0 && <strong className="text-amber-700">{pending} waiting for review.</strong>}</p>
        </div>
        <button onClick={load} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
      {loading && <p className="text-xs text-slate-500">Loading…</p>}
      {!loading && list.length === 0 && !error && <p className="text-xs text-slate-500">No testimonials submitted yet.</p>}

      <div className="space-y-4">
        {list.map((t) => (
          <div key={t.id} className={`p-5 rounded-2xl border space-y-2 text-xs ${t.status === 'approved' ? 'bg-emerald-50/50 border-emerald-200' : 'bg-amber-50/50 border-amber-200'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${t.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {t.status === 'approved' ? 'Live on website' : 'Pending review'}
                </span>
                <span className="text-slate-500">{getCourseById(t.courseId)?.code || t.courseId}</span>
              </div>
              <span className="text-[11px] text-slate-400">{new Date(t.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex gap-0.5">
              {[...Array(t.rating || 5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-sm text-slate-800 italic">"{t.quote}"</p>
            <p className="text-slate-600"><strong>{t.name}</strong>{t.role ? ` – ${t.role}` : ''}{t.email ? ` · ${t.email}` : ''}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {t.status === 'approved' ? (
                <button onClick={() => setStatus(t.id, 'pending')} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 inline-flex items-center gap-1"><EyeOff className="w-3.5 h-3.5" /> Hide</button>
              ) : (
                <button onClick={() => setStatus(t.id, 'approved')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Approve</button>
              )}
              <button onClick={() => remove(t.id)} className="px-3 py-1.5 rounded-lg bg-white border border-red-200 text-red-700 font-bold inline-flex items-center gap-1"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}