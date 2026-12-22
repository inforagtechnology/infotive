import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const { MONGO_URI, JWT_SECRET, ADMIN_USER, ADMIN_PASSWORD, PORT = 5000 } = process.env;
if (!MONGO_URI || !JWT_SECRET || !ADMIN_USER || !ADMIN_PASSWORD) {
  throw new Error('Fill in .env (MONGO_URI, JWT_SECRET, ADMIN_USER, ADMIN_PASSWORD)');
}

const STARTED_AT = Date.now();
await mongoose.connect(MONGO_URI);

/* ── Mongoose Schemas ─────────────────────────────────────────────── */
const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, unique: true, index: true, trim: true },
    excerpt: { type: String, default: '', trim: true, maxlength: 400 },
    content: { type: String, required: true },
    image: { type: String, default: '' },
    category: {
      type: String,
      enum: ['Design', 'Development', 'Business Intelligence', 'News', 'Analytics', 'Strategy'],
      default: 'Development',
      index: true,
    },
    tags: { type: [String], default: [] },
    author: { type: String, default: 'Infotive Team', trim: true, maxlength: 80 },
    readTime: { type: Number, default: 1, min: 1 },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);
const Post = mongoose.model('Post', postSchema);

const pageViewSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, index: true, maxlength: 300 },
    referrer: { type: String, default: 'Direct', maxlength: 200 },
    device: { type: String, enum: ['desktop', 'tablet', 'mobile'], default: 'desktop', index: true },
    browser: { type: String, default: 'Other', maxlength: 40 },
    os: { type: String, default: 'Other', maxlength: 40 },
    sessionId: { type: String, default: '', index: true, maxlength: 80 },
    visitorId: { type: String, default: '', index: true, maxlength: 80 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);
pageViewSchema.index({ createdAt: -1 });
const PageView = mongoose.model('PageView', pageViewSchema);

const webVitalSchema = new mongoose.Schema(
  {
    path: { type: String, default: '/', maxlength: 300 },
    lcp: { type: Number, min: 0, max: 60000 },
    fcp: { type: Number, min: 0, max: 60000 },
    cls: { type: Number, min: 0, max: 20 },
    ttfb: { type: Number, min: 0, max: 60000 },
    domLoad: { type: Number, min: 0, max: 60000 },
    loadTime: { type: Number, min: 0, max: 60000 },
    device: { type: String, enum: ['desktop', 'tablet', 'mobile'], default: 'desktop' },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);
webVitalSchema.index({ createdAt: -1 });
const WebVital = mongoose.model('WebVital', webVitalSchema);

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, maxlength: 180 },
    budget: { type: String, default: 'Not Selected', trim: true, maxlength: 80 },
    message: { type: String, default: '', trim: true, maxlength: 2000 },
    source: { type: String, default: '/', maxlength: 200 },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
  },
  { timestamps: true }
);
inquirySchema.index({ createdAt: -1 });
const Inquiry = mongoose.model('Inquiry', inquirySchema);

/* ── Upload Setup ─────────────────────────────────────────────────── */
const UPLOADS_DIR = path.resolve('uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
const IMAGE_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype in IMAGE_TYPES) return cb(null, true);
    cb(new Error('Only JPG, PNG, WEBP, or GIF images are allowed'));
  },
  storage: multer.diskStorage({
    destination: UPLOADS_DIR,
    filename: (_req, file, cb) => cb(null, `${crypto.randomUUID()}${IMAGE_TYPES[file.mimetype]}`),
  }),
});

/* ── Helpers ──────────────────────────────────────────────────────── */
const hash = (s) => crypto.createHash('sha256').update(String(s ?? '')).digest();

function slugify(input, suffix = '') {
  const base = String(input || 'post')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'post';
  return suffix ? `${base}-${suffix}` : base;
}

function calcReadTime(content = '') {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function makeExcerpt(excerpt, content = '') {
  const trimmed = String(excerpt || '').trim();
  if (trimmed) return trimmed.slice(0, 400);
  const plain = String(content)
    .replace(/[#>*_`[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > 165 ? `${plain.slice(0, 162).trim()}...` : plain;
}

function parseTags(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean).slice(0, 10);
  return String(raw)
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 10);
}

function removeUploadedFile(imageUrl) {
  if (!imageUrl || !String(imageUrl).startsWith('/uploads/')) return;
  const filename = path.basename(imageUrl);
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (fullPath.startsWith(UPLOADS_DIR) && fs.existsSync(fullPath)) {
    fs.unlink(fullPath, () => {});
  }
}

function detectDevice(ua = '') {
  if (/ipad|tablet|playbook|silk/i.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(ua)) return 'mobile';
  return 'desktop';
}

function detectBrowser(ua = '') {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/opr\/|opera/i.test(ua)) return 'Opera';
  if (/chrome|crios/i.test(ua) && !/edg/i.test(ua)) return 'Chrome';
  if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) return 'Safari';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  return 'Other';
}

function detectOS(ua = '') {
  if (/windows/i.test(ua)) return 'Windows';
  if (/macintosh|mac os x/i.test(ua)) return 'macOS';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Other';
}

function normalizeReferrer(ref = '', host = '') {
  const raw = String(ref || '').trim();
  if (!raw) return 'Direct';
  try {
    const u = new URL(raw);
    const h = u.hostname.replace(/^www\./, '');
    if (!h || h === host || h === 'localhost' || h === '127.0.0.1') return 'Direct';
    if (/google\./i.test(h)) return 'Google';
    if (/bing\./i.test(h)) return 'Bing';
    if (/linkedin\./i.test(h)) return 'LinkedIn';
    if (/instagram\./i.test(h)) return 'Instagram';
    if (/facebook\.|fb\./i.test(h)) return 'Facebook';
    if (/twitter\.|x\.com|t\.co/i.test(h)) return 'X / Twitter';
    if (/pinterest\./i.test(h)) return 'Pinterest';
    return h.slice(0, 80);
  } catch {
    return 'Direct';
  }
}

function getValidTokenPayload(req) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return null;
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

const auth = (req, res, next) => {
  const payload = getValidTokenPayload(req);
  if (!payload) return res.status(401).json({ error: 'Please log in again' });
  req.admin = payload;
  next();
};

function buildPostFields(req, existing = null) {
  const title = req.body.title !== undefined ? String(req.body.title).trim() : existing?.title;
  const content = req.body.content !== undefined ? String(req.body.content) : existing?.content;
  const excerpt = makeExcerpt(req.body.excerpt ?? existing?.excerpt, content);
  const category = req.body.category || existing?.category || 'Development';
  const tags = req.body.tags !== undefined ? parseTags(req.body.tags) : existing?.tags || [];
  const author = String(req.body.author ?? existing?.author ?? 'Infotive Team').trim() || 'Infotive Team';
  const status = req.body.status === 'draft' ? 'draft' : 'published';
  const featured = req.body.featured === 'true' || req.body.featured === true;
  const data = {
    title,
    content,
    excerpt,
    category,
    tags,
    author,
    readTime: calcReadTime(content),
    status,
    featured,
  };
  if (req.file) {
    data.image = `/uploads/${req.file.filename}`;
  } else if (req.body.removeImage === 'true') {
    data.image = '';
  } else if (req.body.imageUrl && String(req.body.imageUrl).trim()) {
    const url = String(req.body.imageUrl).trim();
    if (/^https?:\/\/|^\/(?!\/)/i.test(url)) data.image = url;
  }
  return data;
}

/* ── Live In-Memory API Telemetry ─────────────────────────────────── */
const metrics = {
  totalRequests: 0,
  errorRequests: 0,
  samples: [], // rolling last 200 API response times (ms)
};

/* ── Express App ──────────────────────────────────────────────────── */
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => {
  if (!req.path.startsWith('/api')) return next();
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    metrics.totalRequests += 1;
    if (res.statusCode >= 500) metrics.errorRequests += 1;
    metrics.samples.push(ms);
    if (metrics.samples.length > 200) metrics.samples.shift();
  });
  next();
});

app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

/* ── Health ───────────────────────────────────────────────────────── */
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    uptimeSec: Math.floor((Date.now() - STARTED_AT) / 1000),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

/* ── Auth ─────────────────────────────────────────────────────────── */
const loginAttempts = new Map();
app.post('/api/login', (req, res) => {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const entry = loginAttempts.get(ip) || { count: 0, at: now };
  if (now - entry.at > 15 * 60 * 1000) {
    entry.count = 0;
    entry.at = now;
  }
  if (++entry.count > 10) {
    loginAttempts.set(ip, entry);
    return res.status(429).json({ error: 'Too many attempts, please wait 15 minutes' });
  }
  loginAttempts.set(ip, entry);

  const inputUser = String(req.body?.user ?? '').trim().toLowerCase();
  const envUser = String(ADMIN_USER ?? '').trim().toLowerCase();
  const inputPass = String(req.body?.password ?? '');
  const envPass = String(ADMIN_PASSWORD ?? '');
  const ok =
    crypto.timingSafeEqual(hash(inputUser), hash(envUser)) &&
    crypto.timingSafeEqual(hash(inputPass), hash(envPass));
  if (!ok) return res.status(401).json({ error: 'Wrong username or password' });

  loginAttempts.delete(ip);
  const token = jwt.sign({ role: 'admin', user: ADMIN_USER }, JWT_SECRET, { expiresIn: '12h' });
  res.json({ token, user: ADMIN_USER });
});

app.get('/api/auth/me', auth, (req, res) => {
  res.json({ ok: true, user: req.admin.user || ADMIN_USER });
});

/* ── Blog Posts ───────────────────────────────────────────────────── */
app.get('/api/posts', async (req, res, next) => {
  try {
    const isAdmin = Boolean(getValidTokenPayload(req));
    const filter = {};
    if (!isAdmin || req.query.status === 'published') {
      filter.status = { $ne: 'draft' };
    } else if (req.query.status === 'draft') {
      filter.status = 'draft';
    }
    if (req.query.category && req.query.category !== 'All') {
      filter.category = String(req.query.category);
    }
    if (req.query.q) {
      const rx = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: rx }, { excerpt: rx }, { content: rx }, { tags: rx }];
    }
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 100, 1), 200);
    const posts = await Post.find(filter).sort({ featured: -1, createdAt: -1 }).limit(limit).lean();
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

app.get('/api/posts/:slug', async (req, res, next) => {
  try {
    const isAdmin = Boolean(getValidTokenPayload(req));
    const query = { slug: req.params.slug };
    if (!isAdmin) query.status = { $ne: 'draft' };

    const shouldCount = !isAdmin && req.query.preview !== '1';
    const post = shouldCount
      ? await Post.findOneAndUpdate(query, { $inc: { views: 1 } }, { new: true }).lean()
      : await Post.findOne(query).lean();
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    next(err);
  }
});

app.post('/api/posts', auth, upload.single('image'), async (req, res, next) => {
  try {
    const fields = buildPostFields(req);
    if (!fields.title || !fields.content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    const requestedSlug = req.body.slug ? slugify(req.body.slug) : slugify(fields.title);
    const exists = await Post.exists({ slug: requestedSlug });
    const slug = exists ? slugify(fields.title, Date.now().toString(36)) : requestedSlug;
    const post = await Post.create({ ...fields, slug });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
});

app.put('/api/posts/:id', auth, upload.single('image'), async (req, res, next) => {
  try {
    const existing = await Post.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Post not found' });

    const fields = buildPostFields(req, existing);
    if (req.body.slug && String(req.body.slug).trim()) {
      const candidate = slugify(req.body.slug);
      const conflict = await Post.exists({ slug: candidate, _id: { $ne: existing._id } });
      fields.slug = conflict ? slugify(candidate, Date.now().toString(36).slice(-4)) : candidate;
    }
    if ((req.file || req.body.removeImage === 'true') && existing.image) {
      removeUploadedFile(existing.image);
    }
    const updated = await Post.findByIdAndUpdate(req.params.id, fields, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/posts/:id', auth, async (req, res, next) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Post not found' });
    if (deleted.image) removeUploadedFile(deleted.image);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

/* ── Analytics Beacons ────────────────────────────────────────────── */
app.post('/api/analytics/pageview', async (req, res) => {
  try {
    const rawPath = String(req.body?.path || '/').split('?')[0].slice(0, 300);
    if (!rawPath || rawPath.startsWith('/admin') || rawPath.startsWith('/api')) {
      return res.json({ ok: true, skipped: true });
    }
    const ua = req.headers['user-agent'] || '';
    const host = (req.headers.host || '').split(':')[0];
    await PageView.create({
      path: rawPath,
      referrer: normalizeReferrer(req.body?.referrer, host),
      device: detectDevice(ua),
      browser: detectBrowser(ua),
      os: detectOS(ua),
      sessionId: String(req.body?.sessionId || '').slice(0, 80),
      visitorId: String(req.body?.visitorId || '').slice(0, 80),
    });
    res.status(201).json({ ok: true });
  } catch {
    res.status(200).json({ ok: false });
  }
});

app.post('/api/analytics/vitals', async (req, res) => {
  try {
    const clamp = (v, max = 60000) => {
      const n = Number(v);
      return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 1000) / 1000 : undefined;
    };
    const ua = req.headers['user-agent'] || '';
    const doc = {
      path: String(req.body?.path || '/').split('?')[0].slice(0, 300),
      lcp: clamp(req.body?.lcp),
      fcp: clamp(req.body?.fcp),
      cls: clamp(req.body?.cls, 20),
      ttfb: clamp(req.body?.ttfb),
      domLoad: clamp(req.body?.domLoad),
      loadTime: clamp(req.body?.loadTime),
      device: detectDevice(ua),
    };
    if ([doc.lcp, doc.fcp, doc.cls, doc.ttfb, doc.loadTime].every((v) => v === undefined)) {
      return res.json({ ok: true, skipped: true });
    }
    await WebVital.create(doc);
    res.status(201).json({ ok: true });
  } catch {
    res.status(200).json({ ok: false });
  }
});

/* ── Contact Inquiries ────────────────────────────────────────────── */
app.post('/api/inquiries', async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
    const inquiry = await Inquiry.create({
      name,
      email,
      budget: String(req.body?.budget || 'Not Selected').trim(),
      message: String(req.body?.message || '').trim(),
      source: String(req.body?.source || '/').slice(0, 200),
    });
    res.status(201).json({ ok: true, id: inquiry._id });
  } catch (err) {
    next(err);
  }
});

app.get('/api/admin/inquiries', auth, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'all') filter.status = String(req.query.status);
    const items = await Inquiry.find(filter).sort({ createdAt: -1 }).limit(200).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

app.patch('/api/admin/inquiries/:id', auth, async (req, res, next) => {
  try {
    const status = req.body?.status;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = await Inquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/admin/inquiries/:id', auth, async (req, res, next) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Inquiry not found' });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

/* ── Admin Performance & Analytics Overview ───────────────────────── */
app.get('/api/admin/overview', auth, async (req, res, next) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 90);
    const now = new Date();
    const since = new Date(now.getTime() - (days - 1) * 86400000);
    since.setHours(0, 0, 0, 0);
    const prevSince = new Date(since.getTime() - days * 86400000);

    const [
      totalPageViews,
      periodViews,
      prevPeriodViews,
      uniqueVisitorIds,
      prevUniqueIds,
      totalSessions,
      dailyAgg,
      topPages,
      devices,
      browsers,
      referrers,
      vitalsAgg,
      postStatsAgg,
      topPosts,
      recentPosts,
      inquiryCountsAgg,
      recentInquiries,
      recentViews,
    ] = await Promise.all([
      PageView.countDocuments(),
      PageView.countDocuments({ createdAt: { $gte: since } }),
      PageView.countDocuments({ createdAt: { $gte: prevSince, $lt: since } }),
      PageView.distinct('visitorId', { createdAt: { $gte: since }, visitorId: { $ne: '' } }),
      PageView.distinct('visitorId', { createdAt: { $gte: prevSince, $lt: since }, visitorId: { $ne: '' } }),
      PageView.distinct('sessionId', { createdAt: { $gte: since }, sessionId: { $ne: '' } }),
      PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            views: { $sum: 1 },
            visitors: { $addToSet: '$visitorId' },
          },
        },
        { $project: { _id: 0, date: '$_id', views: 1, visitors: { $size: '$visitors' } } },
        { $sort: { date: 1 } },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$path', views: { $sum: 1 }, visitors: { $addToSet: '$visitorId' } } },
        { $project: { _id: 0, path: '$_id', views: 1, visitors: { $size: '$visitors' } } },
        { $sort: { views: -1 } },
        { $limit: 8 },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$device', count: { $sum: 1 } } },
        { $project: { _id: 0, name: '$_id', count: 1 } },
        { $sort: { count: -1 } },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$browser', count: { $sum: 1 } } },
        { $project: { _id: 0, name: '$_id', count: 1 } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$referrer', count: { $sum: 1 } } },
        { $project: { _id: 0, name: '$_id', count: 1 } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      WebVital.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: null,
            samples: { $sum: 1 },
            lcp: { $avg: '$lcp' },
            fcp: { $avg: '$fcp' },
            cls: { $avg: '$cls' },
            ttfb: { $avg: '$ttfb' },
            domLoad: { $avg: '$domLoad' },
            loadTime: { $avg: '$loadTime' },
          },
        },
      ]),
      Post.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $ne: ['$status', 'draft'] }, 1, 0] } },
            drafts: { $sum: { $cond: [{ $eq: ['$status', 'draft'] }, 1, 0] } },
            totalViews: { $sum: '$views' },
          },
        },
      ]),
      Post.find({ status: { $ne: 'draft' } })
        .sort({ views: -1, createdAt: -1 })
        .limit(5)
        .select('title slug category views readTime createdAt')
        .lean(),
      Post.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title slug category status views createdAt')
        .lean(),
      Inquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Inquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      PageView.find().sort({ createdAt: -1 }).limit(6).select('path device browser referrer createdAt').lean(),
    ]);

    // Fill every day in the selected window so charts are smooth and continuous
    const dailyMap = new Map(dailyAgg.map((d) => [d.date, d]));
    const timeline = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(since.getTime() + i * 86400000);
      const key = d.toISOString().slice(0, 10);
      const hit = dailyMap.get(key);
      timeline.push({
        date: key,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        views: hit?.views || 0,
        visitors: hit?.visitors || 0,
      });
    }

    const postStats = postStatsAgg[0] || { total: 0, published: 0, drafts: 0, totalViews: 0 };
    const vitals = vitalsAgg[0] || { samples: 0, lcp: null, fcp: null, cls: null, ttfb: null, domLoad: null, loadTime: null };
    const inquiryMap = Object.fromEntries(inquiryCountsAgg.map((i) => [i._id, i.count]));
    const totalInquiries = (inquiryMap.new || 0) + (inquiryMap.contacted || 0) + (inquiryMap.closed || 0);

    const avgLatencyMs = metrics.samples.length
      ? Math.round((metrics.samples.reduce((a, b) => a + b, 0) / metrics.samples.length) * 10) / 10
      : 0;
    const mem = process.memoryUsage();
    const pctChange = (cur, prev) => {
      if (!prev) return cur > 0 ? 100 : 0;
      return Math.round(((cur - prev) / prev) * 100);
    };

    res.json({
      days,
      kpis: {
        totalPageViews,
        periodViews,
        viewsTrend: pctChange(periodViews, prevPeriodViews),
        uniqueVisitors: uniqueVisitorIds.length,
        visitorsTrend: pctChange(uniqueVisitorIds.length, prevUniqueIds.length),
        sessions: totalSessions.length,
        avgDailyViews: Math.round((periodViews / days) * 10) / 10,
        totalPosts: postStats.total,
        publishedPosts: postStats.published,
        draftPosts: postStats.drafts,
        blogViews: postStats.totalViews,
        totalInquiries,
        newInquiries: inquiryMap.new || 0,
      },
      timeline,
      topPages,
      topPosts,
      recentPosts,
      devices,
      browsers,
      referrers,
      vitals: {
        samples: vitals.samples || 0,
        lcp: vitals.lcp !== null ? Math.round(vitals.lcp) : null,
        fcp: vitals.fcp !== null ? Math.round(vitals.fcp) : null,
        cls: vitals.cls !== null ? Math.round(vitals.cls * 1000) / 1000 : null,
        ttfb: vitals.ttfb !== null ? Math.round(vitals.ttfb) : null,
        domLoad: vitals.domLoad !== null ? Math.round(vitals.domLoad) : null,
        loadTime: vitals.loadTime !== null ? Math.round(vitals.loadTime) : null,
      },
      server: {
        status: mongoose.connection.readyState === 1 ? 'healthy' : 'degraded',
        db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
        uptimeSec: Math.floor((Date.now() - STARTED_AT) / 1000),
        avgLatencyMs,
        totalRequests: metrics.totalRequests,
        errorRate: metrics.totalRequests ? Math.round((metrics.errorRequests / metrics.totalRequests) * 1000) / 10 : 0,
        memoryMb: Math.round((mem.rss / 1024 / 1024) * 10) / 10,
        heapMb: Math.round((mem.heapUsed / 1024 / 1024) * 10) / 10,
        nodeVersion: process.version,
      },
      recentInquiries,
      recentViews,
    });
  } catch (err) {
    next(err);
  }
});

/* ── Static SPA Serving ───────────────────────────────────────────── */
const distDir = path.resolve('dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => res.sendFile('index.html', { root: distDir }));
}

app.use((err, _req, res, _next) => {
  if (err?.code === 11000) return res.status(409).json({ error: 'A post with that slug already exists' });
  const status = err?.name === 'ValidationError' || err?.name === 'MulterError' ? 400 : err?.status || 500;
  res.status(status).json({ error: err?.message || 'Internal server error' });
});

app.listen(PORT, () => console.log(`Infotive backend running on http://localhost:${PORT}`));
