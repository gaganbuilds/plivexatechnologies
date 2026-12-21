import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import multer from 'multer';
import {
  UPLOADS_DIR,
  createBackup,
  execute,
  getDb,
  queryAll,
  queryOne,
} from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 3001);
const IS_PROD = process.env.NODE_ENV === 'production';

const SESSION_COOKIE = 'plivexa_admin_sid';
const SESSION_TTL_HOURS = 12;
const VALID_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
  'Negotiation',
  'Converted',
  'Closed / Lost',
];

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.png',
  '.jpg',
  '.jpeg',
  '.zip',
]);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase();
      const safeName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
      cb(null, safeName);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024, files: 5 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error('Unsupported file extension.'));
    }
    cb(null, true);
  },
});

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again in 15 minutes.' },
});

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again shortly.' },
});

function cleanStr(val, maxLen = 2000) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function getClientIp(req) {
  return cleanStr(req.ip || req.socket?.remoteAddress || '', 120);
}

function logActivity(db, actor, action, entityType = '', entityId = null, details = '', ip = '') {
  execute(
    db,
    `INSERT INTO activity_logs (actor_id, actor_name, action, entity_type, entity_id, details, ip_address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      actor?.id ?? null,
      actor?.name || 'System',
      action,
      entityType,
      entityId,
      details,
      ip,
      new Date().toISOString(),
    ]
  );
}

async function authenticateAdmin(req, res, next) {
  try {
    const rawToken = req.cookies?.[SESSION_COOKIE];
    if (!rawToken || typeof rawToken !== 'string') {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    const db = await getDb();
    const tokenHash = hashToken(rawToken);
    const session = queryOne(
      db,
      `SELECT s.id AS session_id, s.csrf_token, s.expires_at,
              u.id, u.name, u.email, u.role, u.is_active
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
       WHERE s.token_hash = ?`,
      [tokenHash]
    );

    if (!session || !session.is_active) {
      res.clearCookie(SESSION_COOKIE);
      return res.status(401).json({ error: 'Invalid or inactive session.' });
    }

    if (new Date(session.expires_at).getTime() <= Date.now()) {
      execute(db, 'DELETE FROM admin_sessions WHERE id = ?', [session.session_id]);
      res.clearCookie(SESSION_COOKIE);
      return res.status(401).json({ error: 'Session expired. Please sign in again.' });
    }

    if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method)) {
      const csrfHeader = req.get('x-csrf-token') || '';
      if (!csrfHeader || csrfHeader !== session.csrf_token) {
        console.warn(`[auth] CSRF validation failed for admin user #${session.id} on ${req.method} ${req.path}`);
        return res.status(403).json({ error: 'Invalid CSRF token.' });
      }
    }

    req.adminUser = {
      id: Number(session.id),
      name: session.name,
      email: session.email,
      role: session.role,
      csrfToken: session.csrf_token,
      sessionId: Number(session.session_id),
    };
    next();
  } catch (err) {
    console.error('Auth error:', err);
    res.status(500).json({ error: 'Authentication error.' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.adminUser || !roles.includes(req.adminUser.role)) {
      return res.status(403).json({ error: 'Insufficient permissions.' });
    }
    next();
  };
}

// ==========================================
// PUBLIC CONTENT API
// ==========================================
app.get('/api/public/content', async (_req, res) => {
  try {
    const db = await getDb();
    const testimonials = queryAll(
      db,
      `SELECT id, client_name, company, website, project_title, draft_summary, approval_status
       FROM cms_testimonials
       WHERE is_published = 1
       ORDER BY sort_order ASC, id ASC`
    );
    const socials = queryAll(
      db,
      `SELECT id, platform, label, url
       FROM cms_social_links
       WHERE is_enabled = 1 AND TRIM(url) != ''
       ORDER BY sort_order ASC`
    );
    const techCards = queryAll(
      db,
      `SELECT id, title, description, status_label, button_label, destination, icon_key
       FROM cms_tech_cards
       WHERE is_published = 1
       ORDER BY sort_order ASC, id ASC`
    );
    const settingsRows = queryAll(
      db,
      `SELECT key, value FROM admin_settings
       WHERE key IN ('contact_email', 'contact_phone', 'whatsapp_number', 'company_name', 'website_url')`
    );
    const contact = Object.fromEntries(settingsRows.map((r) => [r.key, r.value]));
    res.json({ testimonials, socials, techCards, contact });
  } catch (err) {
    console.error('Public content error:', err);
    res.status(500).json({ error: 'Failed to load public content.' });
  }
});

// ==========================================
// PUBLIC ENQUIRY SUBMISSION APIS
// ==========================================
app.post('/api/enquiries/contact', formLimiter, async (req, res) => {
  try {
    const fullName = cleanStr(req.body?.fullName, 160);
    const email = cleanStr(req.body?.email || req.body?.businessEmail, 200).toLowerCase();
    const phoneNumber = cleanStr(req.body?.phoneNumber, 60);
    const companyName = cleanStr(req.body?.companyName, 160);
    const subject = cleanStr(req.body?.subject, 240);
    const message = cleanStr(req.body?.message || req.body?.description, 5000);
    const sourcePage = cleanStr(req.body?.sourcePage, 300) || '/';

    if (!fullName) return res.status(400).json({ error: 'Full name is required.' });
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Valid email address is required.' });
    }
    if (!message) return res.status(400).json({ error: 'Message is required.' });

    const db = await getDb();
    const now = new Date().toISOString();
    const id = execute(
      db,
      `INSERT INTO contact_enquiries
       (full_name, email, phone_number, company_name, subject, message, source_page, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
      [fullName, email, phoneNumber, companyName, subject, message, sourcePage, now, now]
    );

    logActivity(
      db,
      null,
      'contact_enquiry_created',
      'contact',
      id,
      `New contact enquiry from ${fullName} (${email})`,
      getClientIp(req)
    );

    res.status(201).json({ ok: true, id });
  } catch (err) {
    console.error('Contact enquiry error:', err);
    res.status(500).json({ error: 'Failed to save enquiry. Please try again.' });
  }
});

app.post(
  '/api/enquiries/project',
  formLimiter,
  (req, res, next) => {
    const contentType = req.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      upload.array('attachments', 5)(req, res, (err) => {
        if (err) {
          return res.status(400).json({ error: err.message || 'Invalid file upload.' });
        }
        next();
      });
    } else {
      next();
    }
  },
  async (req, res) => {
    try {
      const fullName = cleanStr(req.body?.fullName, 160);
      const businessEmail = cleanStr(
        req.body?.businessEmail || req.body?.email,
        200
      ).toLowerCase();
      const phoneNumber = cleanStr(req.body?.phoneNumber, 60);
      const companyName = cleanStr(req.body?.companyName, 160);
      const projectBudget = cleanStr(req.body?.budget || req.body?.projectBudget, 120);
      const projectDescription = cleanStr(
        req.body?.description || req.body?.projectDescription,
        5000
      );
      const enquiryCategory = cleanStr(
        req.body?.enquiryCategory || req.body?.category,
        160
      );
      const serviceName = cleanStr(req.body?.serviceName || req.body?.service, 160);
      const serviceSlug = cleanStr(req.body?.serviceSlug, 160);
      const industryName = cleanStr(req.body?.industryName || req.body?.industry, 160);
      const industrySlug = cleanStr(req.body?.industrySlug, 160);
      const technologyName = cleanStr(
        req.body?.technologyName || req.body?.technology,
        160
      );
      const technologySlug = cleanStr(req.body?.technologySlug, 160);
      const sourcePageUrl = cleanStr(req.body?.sourcePageUrl || req.body?.pageUrl, 400) || '/';
      const sourceType = cleanStr(req.body?.sourceType, 60);
      const estimateDetails =
        req.body?.estimateDetails && typeof req.body.estimateDetails === 'object'
          ? JSON.stringify(req.body.estimateDetails).slice(0, 8000)
          : '{}';

      if (!fullName) return res.status(400).json({ error: 'Full name is required.' });
      if (!isValidEmail(businessEmail)) {
        return res.status(400).json({ error: 'Valid business email is required.' });
      }
      if (!projectDescription) {
        return res.status(400).json({ error: 'Project description is required.' });
      }

      const attachments = Array.isArray(req.files)
        ? req.files.map((f) => ({
            originalName: f.originalname,
            storedName: f.filename,
            size: f.size,
          }))
        : [];

      const db = await getDb();
      const now = new Date().toISOString();
      const id = execute(
        db,
        `INSERT INTO project_enquiries
         (full_name, business_email, phone_number, company_name, project_budget, project_description,
          enquiry_category, service_name, service_slug, industry_name, industry_slug,
          technology_name, technology_slug, source_page_url, source_type, estimate_details_json,
          attachments_json, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
        [
          fullName,
          businessEmail,
          phoneNumber,
          companyName,
          projectBudget,
          projectDescription,
          enquiryCategory,
          serviceName,
          serviceSlug,
          industryName,
          industrySlug,
          technologyName,
          technologySlug,
          sourcePageUrl,
          sourceType,
          estimateDetails,
          JSON.stringify(attachments),
          now,
          now,
        ]
      );

      logActivity(
        db,
        null,
        'project_enquiry_created',
        'project',
        id,
        `New ${sourceType === 'project_estimate' ? 'project estimate' : 'project enquiry'} from ${fullName} (${serviceName || industryName || technologyName || enquiryCategory || 'General'})`,
        getClientIp(req)
      );

      // Optional server-side email notification webhook (never erases saved DB record on failure)
      const notifyWebhook = process.env.INQUIRY_NOTIFY_WEBHOOK_URL;
      if (notifyWebhook) {
        fetch(notifyWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id,
            sourceType: sourceType || 'project',
            fullName,
            businessEmail,
            phoneNumber,
            companyName,
            projectBudget,
            enquiryCategory,
            projectDescription,
            estimateDetails: req.body?.estimateDetails || null,
            submittedAt: now,
          }),
        }).catch(() => {});
      }

      res.status(201).json({ ok: true, id });
    } catch (err) {
      console.error('Project enquiry error:', err);
      res.status(500).json({ error: 'Failed to save enquiry. Please try again.' });
    }
  }
);

// ==========================================
// ADMIN AUTHENTICATION APIS
// ==========================================
app.post('/api/admin/login', loginLimiter, async (req, res) => {
  try {
    const email = cleanStr(req.body?.email, 200).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    let db;
    try {
      db = await getDb();
    } catch (dbErr) {
      console.error('[auth] Database initialization failed during login:', dbErr?.message || dbErr);
      return res.status(503).json({ error: 'Authentication service is temporarily unavailable.' });
    }

    const adminCount = queryOne(db, 'SELECT COUNT(*) AS cnt FROM admin_users');
    if (!adminCount || Number(adminCount.cnt) === 0) {
      console.error('[auth] Login attempted but no admin_users exist. Configure ADMIN_EMAIL and ADMIN_PASSWORD or run seed:admin.');
      return res.status(503).json({ error: 'Admin account is not configured on the server.' });
    }

    const user = queryOne(
      db,
      'SELECT id, name, email, password_hash, role, is_active FROM admin_users WHERE email = ?',
      [email]
    );

    if (!user || !user.is_active) {
      console.warn(`[auth] Admin account not found or inactive for ${email}`);
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      console.warn(`[auth] Password verification failed for ${email}`);
      logActivity(db, null, 'admin_login_failed', 'admin_user', Number(user.id), `Failed login for ${email}`, getClientIp(req));
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const csrfToken = crypto.randomBytes(24).toString('hex');
    const expiresAt = new Date(
      Date.now() + SESSION_TTL_HOURS * 60 * 60 * 1000
    ).toISOString();

    try {
      execute(
        db,
        `INSERT INTO admin_sessions (user_id, token_hash, csrf_token, expires_at, ip_address, user_agent, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          user.id,
          hashToken(rawToken),
          csrfToken,
          expiresAt,
          getClientIp(req),
          cleanStr(req.get('user-agent') || '', 300),
          new Date().toISOString(),
        ]
      );
    } catch (sessErr) {
      console.error('[auth] Session creation failed:', sessErr?.message || sessErr);
      return res.status(500).json({ error: 'Could not create admin session.' });
    }

    logActivity(db, { id: Number(user.id), name: user.name }, 'admin_login_success', 'admin_user', Number(user.id), 'Signed in', getClientIp(req));

    const isHttps = IS_PROD || req.secure || req.get('x-forwarded-proto') === 'https';
    res.cookie(SESSION_COOKIE, rawToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      maxAge: SESSION_TTL_HOURS * 60 * 60 * 1000,
      path: '/',
    });

    res.json({
      user: {
        id: Number(user.id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      csrfToken,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

app.post('/api/admin/logout', authenticateAdmin, async (req, res) => {
  const db = await getDb();
  execute(db, 'DELETE FROM admin_sessions WHERE id = ?', [req.adminUser.sessionId]);
  logActivity(db, req.adminUser, 'admin_logout', 'admin_user', req.adminUser.id, 'Signed out', getClientIp(req));
  res.clearCookie(SESSION_COOKIE, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/admin/me', authenticateAdmin, (req, res) => {
  res.json({
    user: {
      id: req.adminUser.id,
      name: req.adminUser.name,
      email: req.adminUser.email,
      role: req.adminUser.role,
    },
    csrfToken: req.adminUser.csrfToken,
  });
});

// ==========================================
// ADMIN DASHBOARD
// ==========================================
app.get('/api/admin/dashboard', authenticateAdmin, async (req, res) => {
  try {
    const db = await getDb();
    const isSales = req.adminUser.role === 'sales_manager';
    const filterSql = isSales ? 'WHERE (assigned_to = ? OR assigned_to IS NULL)' : '';
    const filterParams = isSales ? [req.adminUser.id] : [];

    const contactRows = queryAll(
      db,
      `SELECT id, full_name, email, phone_number, company_name, subject, source_page, status, assigned_to, created_at
       FROM contact_enquiries ${filterSql}`,
      filterParams
    ).map((r) => ({ ...r, enquiry_type: 'contact', context: r.subject || 'Contact Form' }));

    const projectRows = queryAll(
      db,
      `SELECT id, full_name, business_email AS email, phone_number, company_name,
              enquiry_category, service_name, industry_name, technology_name, source_page_url AS source_page,
              source_type, status, assigned_to, created_at
       FROM project_enquiries ${filterSql}`,
      filterParams
    ).map((r) => ({
      ...r,
      enquiry_type: 'project',
      context:
        r.source_type === 'project_estimate'
          ? `Project Estimate • ${r.enquiry_category || 'Custom'}`
          : r.service_name ||
            r.industry_name ||
            r.technology_name ||
            r.enquiry_category ||
            'Project Enquiry',
    }));

    const all = [...contactRows, ...projectRows].sort((a, b) =>
      String(b.created_at).localeCompare(String(a.created_at))
    );

    const followUpsPending = queryOne(
      db,
      `SELECT COUNT(*) AS cnt FROM follow_ups WHERE status = 'pending'`
    );

    const summary = {
      total: all.length,
      newCount: all.filter((e) => e.status === 'New').length,
      inProgress: all.filter((e) =>
        ['Contacted', 'Qualified', 'Proposal Sent', 'Negotiation'].includes(e.status)
      ).length,
      followUpRequired: Number(followUpsPending?.cnt || 0),
      converted: all.filter((e) => e.status === 'Converted').length,
      closedLost: all.filter((e) => e.status === 'Closed / Lost').length,
    };

    const statusDistribution = VALID_STATUSES.map((st) => ({
      status: st,
      count: all.filter((e) => e.status === st).length,
    }));

    const sourceBreakdown = [
      { source: 'Homepage Contact', count: contactRows.length },
      {
        source: 'Service Pages',
        count: projectRows.filter((p) => Boolean(p.service_name)).length,
      },
      {
        source: 'Industry Pages',
        count: projectRows.filter((p) => Boolean(p.industry_name)).length,
      },
      {
        source: 'Technology Pages',
        count: projectRows.filter((p) => Boolean(p.technology_name)).length,
      },
      {
        source: 'Project Estimate',
        count: projectRows.filter((p) => p.source_type === 'project_estimate').length,
      },
      {
        source: 'Other Project Forms',
        count: projectRows.filter(
          (p) =>
            !p.service_name &&
            !p.industry_name &&
            !p.technology_name &&
            p.source_type !== 'project_estimate'
        ).length,
      },
    ];

    // Last 14 days trend from real timestamps
    const trendMap = new Map();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      trendMap.set(d, 0);
    }
    for (const item of all) {
      const day = String(item.created_at).slice(0, 10);
      if (trendMap.has(day)) {
        trendMap.set(day, trendMap.get(day) + 1);
      }
    }
    const trend = Array.from(trendMap.entries()).map(([date, count]) => ({ date, count }));

    const upcomingFollowUps = queryAll(
      db,
      `SELECT f.*, u.name AS assigned_name
       FROM follow_ups f
       LEFT JOIN admin_users u ON u.id = f.assigned_to
       WHERE f.status = 'pending'
       ORDER BY f.due_date ASC, f.due_time ASC
       LIMIT 8`
    );

    const recentActivity = queryAll(
      db,
      `SELECT id, actor_name, action, entity_type, entity_id, details, created_at
       FROM activity_logs
       ORDER BY id DESC
       LIMIT 10`
    );

    res.json({
      summary,
      statusDistribution,
      sourceBreakdown,
      trend,
      recentEnquiries: all.slice(0, 8),
      upcomingFollowUps,
      recentActivity,
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ error: 'Failed to load dashboard.' });
  }
});

// ==========================================
// ADMIN ENQUIRIES CRM
// ==========================================
async function fetchFilteredEnquiries(db, query, user) {
  const typeFilter = cleanStr(query.type || 'all', 20);
  const statusFilter = cleanStr(query.status || '', 40);
  const search = cleanStr(query.search || '', 120).toLowerCase();
  const dateFrom = cleanStr(query.dateFrom || '', 20);
  const dateTo = cleanStr(query.dateTo || '', 20);
  const sourceFilter = cleanStr(query.source || '', 40);
  const sortOrder = query.sort === 'oldest' ? 'asc' : 'desc';

  const isSales = user.role === 'sales_manager';
  const users = queryAll(db, 'SELECT id, name FROM admin_users');
  const userMap = new Map(users.map((u) => [Number(u.id), u.name]));

  let results = [];

  if (typeFilter === 'all' || typeFilter === 'contact') {
    const rows = queryAll(db, 'SELECT * FROM contact_enquiries');
    for (const r of rows) {
      if (isSales && r.assigned_to && Number(r.assigned_to) !== user.id) continue;
      results.push({
        id: Number(r.id),
        enquiry_type: 'contact',
        full_name: r.full_name,
        email: r.email,
        phone_number: r.phone_number || '',
        company_name: r.company_name || '',
        context: r.subject || 'Contact Form',
        source_page: r.source_page || '/',
        source_bucket: 'contact',
        status: r.status,
        assigned_to: r.assigned_to ? Number(r.assigned_to) : null,
        assigned_name: r.assigned_to ? userMap.get(Number(r.assigned_to)) || '' : '',
        created_at: r.created_at,
        updated_at: r.updated_at,
        message: r.message,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'project') {
    const rows = queryAll(db, 'SELECT * FROM project_enquiries');
    for (const r of rows) {
      if (isSales && r.assigned_to && Number(r.assigned_to) !== user.id) continue;
      const bucket =
        r.source_type === 'project_estimate'
          ? 'project_estimate'
          : r.service_name
          ? 'service'
          : r.industry_name
          ? 'industry'
          : r.technology_name
          ? 'technology'
          : 'other';
      results.push({
        id: Number(r.id),
        enquiry_type: 'project',
        full_name: r.full_name,
        email: r.business_email,
        phone_number: r.phone_number || '',
        company_name: r.company_name || '',
        context:
          r.source_type === 'project_estimate'
            ? `Project Estimate • ${r.enquiry_category || 'Custom'}`
            : r.service_name ||
              r.industry_name ||
              r.technology_name ||
              r.enquiry_category ||
              'Project Enquiry',
        project_budget: r.project_budget || '',
        source_page: r.source_page_url || '/',
        source_bucket: bucket,
        status: r.status,
        assigned_to: r.assigned_to ? Number(r.assigned_to) : null,
        assigned_name: r.assigned_to ? userMap.get(Number(r.assigned_to)) || '' : '',
        created_at: r.created_at,
        updated_at: r.updated_at,
        message: r.project_description,
      });
    }
  }

  if (statusFilter) {
    results = results.filter((r) => r.status === statusFilter);
  }
  if (sourceFilter) {
    results = results.filter((r) => r.source_bucket === sourceFilter);
  }
  if (dateFrom) {
    results = results.filter((r) => String(r.created_at).slice(0, 10) >= dateFrom);
  }
  if (dateTo) {
    results = results.filter((r) => String(r.created_at).slice(0, 10) <= dateTo);
  }
  if (search) {
    results = results.filter((r) =>
      [r.full_name, r.email, r.company_name, r.phone_number, r.context]
        .join(' ')
        .toLowerCase()
        .includes(search)
    );
  }

  results.sort((a, b) =>
    sortOrder === 'asc'
      ? String(a.created_at).localeCompare(String(b.created_at))
      : String(b.created_at).localeCompare(String(a.created_at))
  );

  return results;
}

app.get('/api/admin/enquiries', authenticateAdmin, async (req, res) => {
  try {
    const db = await getDb();
    const all = await fetchFilteredEnquiries(db, req.query, req.adminUser);
    const page = Math.max(1, Number(req.query.page || 1));
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize || 15)));
    const total = all.length;
    const items = all.slice((page - 1) * pageSize, page * pageSize);
    const admins = queryAll(
      db,
      'SELECT id, name, role FROM admin_users WHERE is_active = 1 ORDER BY name ASC'
    );
    res.json({ items, total, page, pageSize, admins });
  } catch (err) {
    console.error('Enquiries list error:', err);
    res.status(500).json({ error: 'Failed to load enquiries.' });
  }
});

app.get('/api/admin/enquiries/export.csv', authenticateAdmin, async (req, res) => {
  try {
    const db = await getDb();
    const rows = await fetchFilteredEnquiries(db, req.query, req.adminUser);
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = [
      'Type',
      'ID',
      'Name',
      'Company',
      'Email',
      'Phone',
      'Context',
      'Status',
      'Assigned To',
      'Source Page',
      'Created At',
    ].join(',');
    const lines = rows.map((r) =>
      [
        r.enquiry_type,
        r.id,
        r.full_name,
        r.company_name,
        r.email,
        r.phone_number,
        r.context,
        r.status,
        r.assigned_name,
        r.source_page,
        r.created_at,
      ]
        .map(esc)
        .join(',')
    );
    logActivity(db, req.adminUser, 'enquiries_exported', 'export', null, `Exported ${rows.length} rows`, getClientIp(req));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="plivexa-enquiries.csv"');
    res.send([header, ...lines].join('\r\n'));
  } catch (err) {
    console.error('CSV export error:', err);
    res.status(500).json({ error: 'Failed to export CSV.' });
  }
});

app.get('/api/admin/enquiries/:type/:id', authenticateAdmin, async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!['contact', 'project'].includes(type)) {
      return res.status(400).json({ error: 'Invalid enquiry type.' });
    }
    const db = await getDb();
    const table = type === 'contact' ? 'contact_enquiries' : 'project_enquiries';
    const record = queryOne(db, `SELECT * FROM ${table} WHERE id = ?`, [Number(id)]);
    if (!record) return res.status(404).json({ error: 'Enquiry not found.' });

    if (
      req.adminUser.role === 'sales_manager' &&
      record.assigned_to &&
      Number(record.assigned_to) !== req.adminUser.id
    ) {
      return res.status(403).json({ error: 'Access denied to this enquiry.' });
    }

    const notes = queryAll(
      db,
      `SELECT * FROM internal_notes WHERE enquiry_type = ? AND enquiry_id = ? ORDER BY id DESC`,
      [type, Number(id)]
    );
    const followUps = queryAll(
      db,
      `SELECT f.*, u.name AS assigned_name FROM follow_ups f
       LEFT JOIN admin_users u ON u.id = f.assigned_to
       WHERE f.enquiry_type = ? AND f.enquiry_id = ? ORDER BY f.due_date ASC`,
      [type, Number(id)]
    );
    const activity = queryAll(
      db,
      `SELECT * FROM activity_logs WHERE entity_type = ? AND entity_id = ? ORDER BY id DESC`,
      [type, Number(id)]
    );
    const admins = queryAll(
      db,
      'SELECT id, name, role FROM admin_users WHERE is_active = 1 ORDER BY name ASC'
    );

    res.json({ type, record, notes, followUps, activity, admins });
  } catch (err) {
    console.error('Enquiry detail error:', err);
    res.status(500).json({ error: 'Failed to load enquiry details.' });
  }
});

app.patch('/api/admin/enquiries/:type/:id', authenticateAdmin, async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!['contact', 'project'].includes(type)) {
      return res.status(400).json({ error: 'Invalid enquiry type.' });
    }
    const db = await getDb();
    const table = type === 'contact' ? 'contact_enquiries' : 'project_enquiries';
    const existing = queryOne(db, `SELECT * FROM ${table} WHERE id = ?`, [Number(id)]);
    if (!existing) return res.status(404).json({ error: 'Enquiry not found.' });

    const nextStatus = req.body?.status;
    if (nextStatus !== undefined && !VALID_STATUSES.includes(nextStatus)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    const assignedTo =
      req.body?.assignedTo === null || req.body?.assignedTo === ''
        ? null
        : req.body?.assignedTo !== undefined
        ? Number(req.body.assignedTo)
        : existing.assigned_to;

    const now = new Date().toISOString();
    if (type === 'contact') {
      execute(
        db,
        `UPDATE contact_enquiries
         SET full_name = ?, email = ?, phone_number = ?, company_name = ?, subject = ?, message = ?,
             status = ?, assigned_to = ?, updated_at = ?
         WHERE id = ?`,
        [
          cleanStr(req.body?.full_name ?? existing.full_name, 160),
          cleanStr(req.body?.email ?? existing.email, 200),
          cleanStr(req.body?.phone_number ?? existing.phone_number, 60),
          cleanStr(req.body?.company_name ?? existing.company_name, 160),
          cleanStr(req.body?.subject ?? existing.subject, 240),
          cleanStr(req.body?.message ?? existing.message, 5000),
          nextStatus ?? existing.status,
          assignedTo,
          now,
          Number(id),
        ]
      );
    } else {
      execute(
        db,
        `UPDATE project_enquiries
         SET full_name = ?, business_email = ?, phone_number = ?, company_name = ?,
             project_budget = ?, project_description = ?, status = ?, assigned_to = ?, updated_at = ?
         WHERE id = ?`,
        [
          cleanStr(req.body?.full_name ?? existing.full_name, 160),
          cleanStr(req.body?.business_email ?? existing.business_email, 200),
          cleanStr(req.body?.phone_number ?? existing.phone_number, 60),
          cleanStr(req.body?.company_name ?? existing.company_name, 160),
          cleanStr(req.body?.project_budget ?? existing.project_budget, 120),
          cleanStr(req.body?.project_description ?? existing.project_description, 5000),
          nextStatus ?? existing.status,
          assignedTo,
          now,
          Number(id),
        ]
      );
    }

    logActivity(
      db,
      req.adminUser,
      'enquiry_updated',
      type,
      Number(id),
      `Status: ${nextStatus ?? existing.status}`,
      getClientIp(req)
    );

    res.json({ ok: true });
  } catch (err) {
    console.error('Enquiry update error:', err);
    res.status(500).json({ error: 'Failed to update enquiry.' });
  }
});

app.delete(
  '/api/admin/enquiries/:type/:id',
  authenticateAdmin,
  requireRole('super_admin', 'admin'),
  async (req, res) => {
    try {
      const { type, id } = req.params;
      if (!['contact', 'project'].includes(type)) {
        return res.status(400).json({ error: 'Invalid enquiry type.' });
      }
      const db = await getDb();
      const table = type === 'contact' ? 'contact_enquiries' : 'project_enquiries';
      execute(db, `DELETE FROM ${table} WHERE id = ?`, [Number(id)]);
      execute(db, 'DELETE FROM internal_notes WHERE enquiry_type = ? AND enquiry_id = ?', [
        type,
        Number(id),
      ]);
      execute(db, 'DELETE FROM follow_ups WHERE enquiry_type = ? AND enquiry_id = ?', [
        type,
        Number(id),
      ]);
      logActivity(db, req.adminUser, 'enquiry_deleted', type, Number(id), 'Deleted enquiry', getClientIp(req));
      res.json({ ok: true });
    } catch (err) {
      console.error('Enquiry delete error:', err);
      res.status(500).json({ error: 'Failed to delete enquiry.' });
    }
  }
);

app.post('/api/admin/enquiries/:type/:id/notes', authenticateAdmin, async (req, res) => {
  try {
    const { type, id } = req.params;
    const note = cleanStr(req.body?.note, 3000);
    if (!['contact', 'project'].includes(type) || !note) {
      return res.status(400).json({ error: 'Valid enquiry type and note are required.' });
    }
    const db = await getDb();
    const noteId = execute(
      db,
      `INSERT INTO internal_notes (enquiry_type, enquiry_id, author_id, author_name, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [type, Number(id), req.adminUser.id, req.adminUser.name, note, new Date().toISOString()]
    );
    logActivity(db, req.adminUser, 'internal_note_added', type, Number(id), 'Added internal note', getClientIp(req));
    res.status(201).json({ ok: true, id: noteId });
  } catch (err) {
    console.error('Add note error:', err);
    res.status(500).json({ error: 'Failed to save internal note.' });
  }
});

// ==========================================
// FOLLOW-UPS MODULE
// ==========================================
app.get('/api/admin/follow-ups', authenticateAdmin, async (req, res) => {
  try {
    const db = await getDb();
    const items = queryAll(
      db,
      `SELECT f.*, u.name AS assigned_name
       FROM follow_ups f
       LEFT JOIN admin_users u ON u.id = f.assigned_to
       ORDER BY f.status ASC, f.due_date ASC, f.due_time ASC`
    );
    res.json({ items });
  } catch (err) {
    console.error('Follow-ups error:', err);
    res.status(500).json({ error: 'Failed to load follow-ups.' });
  }
});

app.post('/api/admin/follow-ups', authenticateAdmin, async (req, res) => {
  try {
    const enquiryType = cleanStr(req.body?.enquiryType, 20);
    const enquiryId = Number(req.body?.enquiryId);
    const dueDate = cleanStr(req.body?.dueDate, 20);
    const dueTime = cleanStr(req.body?.dueTime, 20);
    const notes = cleanStr(req.body?.notes, 1000);
    const assignedTo = req.body?.assignedTo ? Number(req.body.assignedTo) : req.adminUser.id;

    if (!['contact', 'project'].includes(enquiryType) || !enquiryId || !dueDate) {
      return res.status(400).json({ error: 'Enquiry and due date are required.' });
    }
    const db = await getDb();
    const now = new Date().toISOString();
    const id = execute(
      db,
      `INSERT INTO follow_ups (enquiry_type, enquiry_id, due_date, due_time, notes, status, assigned_to, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)`,
      [enquiryType, enquiryId, dueDate, dueTime, notes, assignedTo, req.adminUser.id, now, now]
    );
    logActivity(db, req.adminUser, 'follow_up_scheduled', enquiryType, enquiryId, `Scheduled for ${dueDate}`, getClientIp(req));
    res.status(201).json({ ok: true, id });
  } catch (err) {
    console.error('Create follow-up error:', err);
    res.status(500).json({ error: 'Failed to schedule follow-up.' });
  }
});

app.patch('/api/admin/follow-ups/:id', authenticateAdmin, async (req, res) => {
  try {
    const db = await getDb();
    const id = Number(req.params.id);
    const existing = queryOne(db, 'SELECT * FROM follow_ups WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Follow-up not found.' });

    const status = ['pending', 'completed'].includes(req.body?.status)
      ? req.body.status
      : existing.status;

    execute(
      db,
      'UPDATE follow_ups SET status = ?, notes = ?, updated_at = ? WHERE id = ?',
      [status, cleanStr(req.body?.notes ?? existing.notes, 1000), new Date().toISOString(), id]
    );
    logActivity(db, req.adminUser, 'follow_up_updated', existing.enquiry_type, existing.enquiry_id, `Follow-up #${id} -> ${status}`, getClientIp(req));
    res.json({ ok: true });
  } catch (err) {
    console.error('Update follow-up error:', err);
    res.status(500).json({ error: 'Failed to update follow-up.' });
  }
});

// ==========================================
// CLIENTS MODULE
// ==========================================
app.get('/api/admin/clients', authenticateAdmin, async (_req, res) => {
  const db = await getDb();
  const items = queryAll(db, 'SELECT * FROM clients ORDER BY id DESC');
  res.json({ items });
});

app.post(
  '/api/admin/clients',
  authenticateAdmin,
  requireRole('super_admin', 'admin'),
  async (req, res) => {
    try {
      const name = cleanStr(req.body?.name, 160);
      const company = cleanStr(req.body?.company, 160);
      const email = cleanStr(req.body?.email, 200).toLowerCase();
      const phone = cleanStr(req.body?.phone, 60);
      const notes = cleanStr(req.body?.notes, 2000);
      const sourceType = cleanStr(req.body?.sourceEnquiryType, 20);
      const sourceId = req.body?.sourceEnquiryId ? Number(req.body.sourceEnquiryId) : null;

      if (!name || !isValidEmail(email)) {
        return res.status(400).json({ error: 'Valid client name and email are required.' });
      }

      const db = await getDb();
      const dup = queryOne(db, 'SELECT id FROM clients WHERE LOWER(email) = ?', [email]);
      if (dup) {
        return res.status(409).json({
          error: 'A client with this email address already exists.',
          existingId: Number(dup.id),
        });
      }

      const now = new Date().toISOString();
      const id = execute(
        db,
        `INSERT INTO clients (name, company, email, phone, status, notes, source_enquiry_type, source_enquiry_id, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'Active', ?, ?, ?, ?, ?)`,
        [name, company, email, phone, notes, sourceType, sourceId, now, now]
      );

      if (sourceType && sourceId) {
        const table = sourceType === 'contact' ? 'contact_enquiries' : 'project_enquiries';
        execute(db, `UPDATE ${table} SET status = 'Converted', updated_at = ? WHERE id = ?`, [
          now,
          sourceId,
        ]);
      }

      logActivity(db, req.adminUser, 'client_created', 'client', id, `Created client ${name}`, getClientIp(req));
      res.status(201).json({ ok: true, id });
    } catch (err) {
      console.error('Create client error:', err);
      res.status(500).json({ error: 'Failed to create client.' });
    }
  }
);

app.patch(
  '/api/admin/clients/:id',
  authenticateAdmin,
  requireRole('super_admin', 'admin'),
  async (req, res) => {
    try {
      const db = await getDb();
      const id = Number(req.params.id);
      const existing = queryOne(db, 'SELECT * FROM clients WHERE id = ?', [id]);
      if (!existing) return res.status(404).json({ error: 'Client not found.' });

      execute(
        db,
        `UPDATE clients SET name = ?, company = ?, phone = ?, status = ?, notes = ?, updated_at = ? WHERE id = ?`,
        [
          cleanStr(req.body?.name ?? existing.name, 160),
          cleanStr(req.body?.company ?? existing.company, 160),
          cleanStr(req.body?.phone ?? existing.phone, 60),
          cleanStr(req.body?.status ?? existing.status, 40),
          cleanStr(req.body?.notes ?? existing.notes, 2000),
          new Date().toISOString(),
          id,
        ]
      );
      logActivity(db, req.adminUser, 'client_updated', 'client', id, 'Updated client record', getClientIp(req));
      res.json({ ok: true });
    } catch (err) {
      console.error('Update client error:', err);
      res.status(500).json({ error: 'Failed to update client.' });
    }
  }
);

// ==========================================
// ADMIN CONTENT MANAGEMENT (PART 11)
// ==========================================
app.get('/api/admin/content', authenticateAdmin, requireRole('super_admin', 'admin'), async (_req, res) => {
  const db = await getDb();
  const testimonials = queryAll(db, 'SELECT * FROM cms_testimonials ORDER BY sort_order ASC, id ASC');
  const socials = queryAll(db, 'SELECT * FROM cms_social_links ORDER BY sort_order ASC');
  const techCards = queryAll(db, 'SELECT * FROM cms_tech_cards ORDER BY sort_order ASC, id ASC');
  const settings = queryAll(db, 'SELECT key, value FROM admin_settings');
  res.json({
    testimonials,
    socials,
    techCards,
    contact: Object.fromEntries(settings.map((s) => [s.key, s.value])),
  });
});

app.post('/api/admin/content/testimonials', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const clientName = cleanStr(req.body?.client_name, 160);
  const company = cleanStr(req.body?.company, 160);
  const website = cleanStr(req.body?.website, 240);
  const projectTitle = cleanStr(req.body?.project_title, 200);
  const draftSummary = cleanStr(req.body?.draft_summary, 2000);
  if (!clientName || !company || !projectTitle || !draftSummary) {
    return res.status(400).json({ error: 'All testimonial fields are required.' });
  }
  const db = await getDb();
  const now = new Date().toISOString();
  const id = execute(
    db,
    `INSERT INTO cms_testimonials (client_name, company, website, project_title, draft_summary, approval_status, is_published, sort_order, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'pending_approval', 0, 99, ?, ?)`,
    [clientName, company, website, projectTitle, draftSummary, now, now]
  );
  logActivity(db, req.adminUser, 'testimonial_created', 'cms_testimonial', id, company, getClientIp(req));
  res.status(201).json({ ok: true, id });
});

app.patch('/api/admin/content/testimonials/:id', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const db = await getDb();
  const id = Number(req.params.id);
  const existing = queryOne(db, 'SELECT * FROM cms_testimonials WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Testimonial not found.' });

  const approvalStatus = ['pending_approval', 'approved', 'rejected'].includes(req.body?.approval_status)
    ? req.body.approval_status
    : existing.approval_status;
  const isPublished =
    req.body?.is_published !== undefined ? (req.body.is_published ? 1 : 0) : existing.is_published;

  execute(
    db,
    `UPDATE cms_testimonials
     SET client_name = ?, company = ?, website = ?, project_title = ?, draft_summary = ?,
         approval_status = ?, is_published = ?, updated_at = ?
     WHERE id = ?`,
    [
      cleanStr(req.body?.client_name ?? existing.client_name, 160),
      cleanStr(req.body?.company ?? existing.company, 160),
      cleanStr(req.body?.website ?? existing.website, 240),
      cleanStr(req.body?.project_title ?? existing.project_title, 200),
      cleanStr(req.body?.draft_summary ?? existing.draft_summary, 2000),
      approvalStatus,
      isPublished,
      new Date().toISOString(),
      id,
    ]
  );
  logActivity(db, req.adminUser, 'testimonial_updated', 'cms_testimonial', id, `${approvalStatus}, published=${isPublished}`, getClientIp(req));
  res.json({ ok: true });
});

app.delete('/api/admin/content/testimonials/:id', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const db = await getDb();
  const id = Number(req.params.id);
  execute(db, 'DELETE FROM cms_testimonials WHERE id = ?', [id]);
  logActivity(db, req.adminUser, 'testimonial_deleted', 'cms_testimonial', id, 'Deleted', getClientIp(req));
  res.json({ ok: true });
});

app.patch('/api/admin/content/socials/:id', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const db = await getDb();
  const id = Number(req.params.id);
  const existing = queryOne(db, 'SELECT * FROM cms_social_links WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Social link not found.' });

  const url = cleanStr(req.body?.url ?? existing.url, 300);
  const isEnabled = url && req.body?.is_enabled ? 1 : 0;
  execute(
    db,
    'UPDATE cms_social_links SET url = ?, is_enabled = ?, updated_at = ? WHERE id = ?',
    [url, isEnabled, new Date().toISOString(), id]
  );
  logActivity(db, req.adminUser, 'social_link_updated', 'cms_social', id, `${existing.platform} enabled=${isEnabled}`, getClientIp(req));
  res.json({ ok: true });
});

app.patch('/api/admin/content/tech-cards/:id', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const db = await getDb();
  const id = Number(req.params.id);
  const existing = queryOne(db, 'SELECT * FROM cms_tech_cards WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'Technology card not found.' });

  execute(
    db,
    `UPDATE cms_tech_cards
     SET title = ?, description = ?, status_label = ?, button_label = ?, destination = ?, is_published = ?, updated_at = ?
     WHERE id = ?`,
    [
      cleanStr(req.body?.title ?? existing.title, 160),
      cleanStr(req.body?.description ?? existing.description, 500),
      cleanStr(req.body?.status_label ?? existing.status_label, 40),
      cleanStr(req.body?.button_label ?? existing.button_label, 80),
      cleanStr(req.body?.destination ?? existing.destination, 240),
      req.body?.is_published !== undefined ? (req.body.is_published ? 1 : 0) : existing.is_published,
      new Date().toISOString(),
      id,
    ]
  );
  logActivity(db, req.adminUser, 'tech_card_updated', 'cms_tech_card', id, 'Updated card', getClientIp(req));
  res.json({ ok: true });
});

app.put('/api/admin/content/contact', authenticateAdmin, requireRole('super_admin', 'admin'), async (req, res) => {
  const db = await getDb();
  const now = new Date().toISOString();
  const allowedKeys = ['contact_email', 'contact_phone', 'whatsapp_number', 'company_name', 'website_url'];
  for (const k of allowedKeys) {
    if (req.body?.[k] !== undefined) {
      const val = cleanStr(String(req.body[k]), 240);
      const exists = queryOne(db, 'SELECT key FROM admin_settings WHERE key = ?', [k]);
      if (exists) {
        execute(db, 'UPDATE admin_settings SET value = ?, updated_at = ? WHERE key = ?', [val, now, k]);
      } else {
        execute(db, 'INSERT INTO admin_settings (key, value, updated_at) VALUES (?, ?, ?)', [k, val, now]);
      }
    }
  }
  logActivity(db, req.adminUser, 'contact_settings_updated', 'settings', null, 'Updated contact settings', getClientIp(req));
  res.json({ ok: true });
});

// ==========================================
// USERS, SETTINGS, ACTIVITY LOGS, BACKUPS
// ==========================================
app.get('/api/admin/users', authenticateAdmin, requireRole('super_admin'), async (_req, res) => {
  const db = await getDb();
  const users = queryAll(
    db,
    'SELECT id, name, email, role, is_active, created_at, updated_at FROM admin_users ORDER BY id ASC'
  );
  res.json({ users });
});

app.post('/api/admin/users', authenticateAdmin, requireRole('super_admin'), async (req, res) => {
  try {
    const name = cleanStr(req.body?.name, 160);
    const email = cleanStr(req.body?.email, 200).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const role = ['super_admin', 'admin', 'sales_manager'].includes(req.body?.role)
      ? req.body.role
      : 'sales_manager';

    if (!name || !isValidEmail(email) || password.length < 10) {
      return res.status(400).json({
        error: 'Name, valid email and password (min 10 chars) are required.',
      });
    }

    const db = await getDb();
    const dup = queryOne(db, 'SELECT id FROM admin_users WHERE email = ?', [email]);
    if (dup) return res.status(409).json({ error: 'User email already exists.' });

    const hash = await bcrypt.hash(password, 12);
    const now = new Date().toISOString();
    const id = execute(
      db,
      `INSERT INTO admin_users (name, email, password_hash, role, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, 1, ?, ?)`,
      [name, email, hash, role, now, now]
    );
    logActivity(db, req.adminUser, 'admin_user_created', 'admin_user', id, `${email} (${role})`, getClientIp(req));
    res.status(201).json({ ok: true, id });
  } catch (err) {
    console.error('Create admin user error:', err);
    res.status(500).json({ error: 'Failed to create admin user.' });
  }
});

app.patch('/api/admin/users/:id', authenticateAdmin, requireRole('super_admin'), async (req, res) => {
  const db = await getDb();
  const id = Number(req.params.id);
  const existing = queryOne(db, 'SELECT * FROM admin_users WHERE id = ?', [id]);
  if (!existing) return res.status(404).json({ error: 'User not found.' });

  const role = ['super_admin', 'admin', 'sales_manager'].includes(req.body?.role)
    ? req.body.role
    : existing.role;
  const isActive =
    req.body?.is_active !== undefined ? (req.body.is_active ? 1 : 0) : existing.is_active;

  execute(
    db,
    'UPDATE admin_users SET role = ?, is_active = ?, updated_at = ? WHERE id = ?',
    [role, isActive, new Date().toISOString(), id]
  );
  logActivity(db, req.adminUser, 'admin_user_updated', 'admin_user', id, `role=${role}, active=${isActive}`, getClientIp(req));
  res.json({ ok: true });
});

app.get('/api/admin/activity-logs', authenticateAdmin, requireRole('super_admin', 'admin'), async (_req, res) => {
  const db = await getDb();
  const items = queryAll(db, 'SELECT * FROM activity_logs ORDER BY id DESC LIMIT 100');
  res.json({ items });
});

app.post('/api/admin/backup', authenticateAdmin, requireRole('super_admin'), async (req, res) => {
  const db = await getDb();
  const backupPath = createBackup();
  logActivity(db, req.adminUser, 'database_backup', 'system', null, path.basename(backupPath || ''), getClientIp(req));
  res.json({ ok: true, file: path.basename(backupPath || '') });
});

// Production static serving (local standalone server; on Vercel static files are served by CDN)
if (!process.env.VERCEL && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

if (!process.env.VERCEL) {
  await getDb();
  app.listen(PORT, () => {
    console.log(`Plivexa CRM server running on http://localhost:${PORT}`);
  });
}

export default app;
