import React, { useEffect, useState } from 'react';
import { MessageSquarePlus, Star, CheckCircle2, X } from 'lucide-react';
import TestimonialCards from '../common/TestimonialCards';
import { studentReviews } from '../../data/testimonialsData';
import { api } from '../../lib/api';

// Student testimonials for a course page.
// • Shows the reviews in src/data/testimonialsData.js (studentReviews)
//   plus any submitted by students and approved in Admin Dashboard → Testimonials.
// • "Share your experience" opens a form. Submissions stay hidden until approved.
const emptyForm = { name: '', role: '', email: '', rating: 5, quote: '', consent: false, website: '' };

export default function CourseTestimonials({ course }) {
  const [approved, setApproved] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let alive = true;
    api(`/api/testimonials?course=${encodeURIComponent(course.id)}`)
      .then((d) => alive && setApproved(d.testimonials || []))
      .catch(() => {}); // site still shows the built-in reviews if the server is unreachable
    return () => { alive = false; };
  }, [course.id]);

  const items = [...approved, ...studentReviews];

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await api('/api/testimonials', { method: 'POST', body: { ...form, courseId: course.id } });
      setDone(true);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const input = 'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-600 bg-white';

  return (
    <div className="mt-20 pt-12 border-t border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">Student Testimonials</h3>
          <p className="text-xs text-slate-500">What our {course.code} students say about the programme</p>
        </div>
        <button
          type="button"
          onClick={() => { setOpen(true); setDone(false); }}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-2 shadow-md"
        >
          <MessageSquarePlus className="w-4 h-4 text-brand-300" />
          Share Your Experience
        </button>
      </div>

      {items.length > 0 ? (
        <TestimonialCards items={items} />
      ) : (
        <p className="text-sm text-slate-500">Be the first to share your experience.</p>
      )}

      {open && (
        <div className="fixed inset-0 z-[100] bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100" aria-label="Close">
              <X className="w-4 h-4 text-slate-500" />
            </button>

            {done ? (
              <div className="text-center space-y-3 py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-black text-slate-900">Thank you!</h4>
                <p className="text-xs text-slate-600">Your testimonial has been received and will appear on this page once our team has reviewed it.</p>
                <button type="button" onClick={() => setOpen(false)} className="mt-2 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold">Close</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <h4 className="text-lg font-black text-slate-900">Share Your {course.code} Experience</h4>
                  <p className="text-xs text-slate-500 mt-1">Your testimonial will be published after a quick review.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                    <input required maxLength={80} value={form.name} onChange={set('name')} className={input} placeholder="e.g. Priya S." />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Current Role / Organisation</label>
                    <input maxLength={120} value={form.role} onChange={set('role')} className={input} placeholder="e.g. KYC Analyst, CAFS Graduate" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email (not published)</label>
                  <input type="email" maxLength={160} value={form.email} onChange={set('email')} className={input} placeholder="you@example.com" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })} aria-label={`${n} star${n > 1 ? 's' : ''}`}>
                        <Star className={`w-6 h-6 ${n <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Testimonial *</label>
                  <textarea required rows={5} minLength={20} maxLength={1200} value={form.quote} onChange={set('quote')} className={input} placeholder="How did the programme help you?" />
                </div>

                {/* Honeypot – hidden from people, catches spam bots */}
                <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />

                <label className="flex items-start gap-2 text-[11px] text-slate-600">
                  <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5" required />
                  <span>I agree that ReTRRAC may publish my name, role and testimonial on its website.</span>
                </label>

                {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

                <button type="submit" disabled={sending} className="w-full py-3 rounded-xl bg-gradient-tech text-white font-bold text-xs shadow-md disabled:opacity-60">
                  {sending ? 'Submitting…' : 'Submit Testimonial'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}