// Student testimonials.
// • Students submit from a course page  → saved as "pending" (not shown).
// • Admin approves in Admin Dashboard → Testimonials tab → shown on the course page.
import { Router } from 'express';
import crypto from 'node:crypto';
import { db } from '../store/db.js';
import { requireAdmin } from '../middleware/admin.js';

const router = Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

// Very small anti-spam limit: 5 submissions per IP per hour (per server instance).
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

// Public: approved testimonials (optionally for one course)
router.get('/', wrap(async (req, res) => {
  const course = clean(req.query.course, 80);
  const list = (await db.allTestimonials())
    .filter((t) => t.status === 'approved' && (!course || t.courseId === course))
    .map(({ id, quote, name, role, rating, courseId, createdAt }) => ({ id, quote, name, role, rating, courseId, createdAt }));
  res.json({ success: true, testimonials: list });
}));

// Public: submit a testimonial (goes to pending)
router.post('/', wrap(async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ success: true }); // honeypot field – bots fill it, people don't
  const name = clean(b.name, 80);
  const quote = clean(b.quote, 1200);
  const role = clean(b.role, 120);
  const email = clean(b.email, 160);
  const courseId = clean(b.courseId, 80) || 'general';
  const rating = Math.min(5, Math.max(1, Number.parseInt(b.rating, 10) || 5));

  if (name.length < 2) return res.status(400).json({ success: false, error: 'Please enter your name.' });
  if (quote.length < 20) return res.status(400).json({ success: false, error: 'Please write at least a sentence or two about your experience.' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
  if (!b.consent) return res.status(400).json({ success: false, error: 'Please tick the box to allow us to publish your testimonial.' });
  if (tooMany(req.ip || 'x')) return res.status(429).json({ success: false, error: 'Too many submissions. Please try again later.' });

  const t = {
    id: `T-${crypto.randomBytes(5).toString('hex').toUpperCase()}`,
    name, role, email, quote, rating, courseId,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  await db.saveTestimonial(t);
  res.json({ success: true, id: t.id });
}));

// Admin: list all (pending + approved)
router.get('/admin', requireAdmin, wrap(async (req, res) => {
  res.json({ success: true, testimonials: await db.allTestimonials() });
}));

// Admin: approve / hide
router.patch('/admin/:id', requireAdmin, wrap(async (req, res) => {
  const all = await db.allTestimonials();
  const t = all.find((x) => x.id === req.params.id);
  if (!t) return res.status(404).json({ success: false, error: 'Testimonial not found.' });
  const status = req.body?.status === 'approved' ? 'approved' : 'pending';
  const next = { ...t, status, reviewedAt: new Date().toISOString() };
  await db.saveTestimonial(next);
  res.json({ success: true, testimonial: next });
}));

// Admin: delete
router.delete('/admin/:id', requireAdmin, wrap(async (req, res) => {
  await db.deleteTestimonial(req.params.id);
  res.json({ success: true });
}));

export default router;