import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import initSqlJs from 'sql.js';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR =
  process.env.PLIVEXA_DATA_DIR ||
  (process.env.VERCEL ? '/tmp/plivexa-data' : path.join(__dirname, 'data'));
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
export const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
export const DB_PATH = path.join(DATA_DIR, 'plivexa.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(BACKUPS_DIR, { recursive: true });

let dbInstance = null;

export async function getDb() {
  if (dbInstance) return dbInstance;
  let SQL;
  try {
    const wasmPath = require.resolve('sql.js/dist/sql-wasm.wasm');
    SQL = await initSqlJs({
      locateFile: () => wasmPath,
    });
  } catch (err) {
    console.error('[db] Failed to initialize sql.js WASM:', err?.message || err);
    throw err;
  }
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }
  dbInstance.run('PRAGMA foreign_keys = ON;');
  runMigrations(dbInstance);
  seedDefaults(dbInstance);
  await seedEnvAdminIfEmpty(dbInstance);
  persistDb();
  return dbInstance;
}

export function persistDb() {
  if (!dbInstance) return;
  const data = dbInstance.export();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, Buffer.from(data));
  fs.renameSync(tmpPath, DB_PATH);
}

export function createBackup() {
  if (!dbInstance) return null;
  persistDb();
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(BACKUPS_DIR, `plivexa-${stamp}.db`);
  fs.copyFileSync(DB_PATH, backupPath);
  return backupPath;
}

export function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

export function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows[0] ?? null;
}

export function execute(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
  const row = queryOne(db, 'SELECT last_insert_rowid() AS id');
  persistDb();
  return row ? Number(row.id) : 0;
}

function runMigrations(db) {
  db.run(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      applied_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('super_admin', 'admin', 'sales_manager')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      csrf_token TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contact_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone_number TEXT DEFAULT '',
      company_name TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      source_page TEXT DEFAULT '/',
      status TEXT NOT NULL DEFAULT 'New',
      assigned_to INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (assigned_to) REFERENCES admin_users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS project_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      business_email TEXT NOT NULL,
      phone_number TEXT DEFAULT '',
      company_name TEXT DEFAULT '',
      project_budget TEXT DEFAULT '',
      project_description TEXT NOT NULL,
      enquiry_category TEXT DEFAULT '',
      service_name TEXT DEFAULT '',
      service_slug TEXT DEFAULT '',
      industry_name TEXT DEFAULT '',
      industry_slug TEXT DEFAULT '',
      technology_name TEXT DEFAULT '',
      technology_slug TEXT DEFAULT '',
      source_page_url TEXT DEFAULT '/',
      attachments_json TEXT DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'New',
      assigned_to INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (assigned_to) REFERENCES admin_users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT DEFAULT '',
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Active',
      notes TEXT DEFAULT '',
      source_enquiry_type TEXT DEFAULT '',
      source_enquiry_id INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS follow_ups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enquiry_type TEXT NOT NULL CHECK(enquiry_type IN ('contact', 'project')),
      enquiry_id INTEGER NOT NULL,
      due_date TEXT NOT NULL,
      due_time TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'completed')),
      assigned_to INTEGER,
      created_by INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (assigned_to) REFERENCES admin_users(id) ON DELETE SET NULL,
      FOREIGN KEY (created_by) REFERENCES admin_users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS internal_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enquiry_type TEXT NOT NULL CHECK(enquiry_type IN ('contact', 'project')),
      enquiry_id INTEGER NOT NULL,
      author_id INTEGER,
      author_name TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (author_id) REFERENCES admin_users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id INTEGER,
      actor_name TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT DEFAULT '',
      entity_id INTEGER,
      details TEXT DEFAULT '',
      ip_address TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      FOREIGN KEY (actor_id) REFERENCES admin_users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS admin_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      company TEXT NOT NULL,
      website TEXT DEFAULT '',
      project_title TEXT NOT NULL,
      draft_summary TEXT NOT NULL,
      approval_status TEXT NOT NULL DEFAULT 'pending_approval' CHECK(approval_status IN ('pending_approval', 'approved', 'rejected')),
      is_published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_social_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      platform TEXT NOT NULL UNIQUE,
      label TEXT NOT NULL,
      url TEXT DEFAULT '',
      is_enabled INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_tech_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status_label TEXT NOT NULL DEFAULT 'Developed',
      button_label TEXT NOT NULL,
      destination TEXT NOT NULL,
      icon_key TEXT NOT NULL DEFAULT 'cpu',
      is_published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_enquiries(status);
    CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_enquiries(created_at);
    CREATE INDEX IF NOT EXISTS idx_project_status ON project_enquiries(status);
    CREATE INDEX IF NOT EXISTS idx_project_created ON project_enquiries(created_at);
    CREATE INDEX IF NOT EXISTS idx_followups_due ON follow_ups(due_date, status);
    CREATE INDEX IF NOT EXISTS idx_notes_lookup ON internal_notes(enquiry_type, enquiry_id);
    CREATE INDEX IF NOT EXISTS idx_clients_email ON clients(email);
    CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_logs(created_at);
  `);

  // Safe additive migrations for project_enquiries
  const cols = queryAll(db, 'PRAGMA table_info(project_enquiries)').map((c) => c.name);
  if (!cols.includes('source_type')) {
    db.run("ALTER TABLE project_enquiries ADD COLUMN source_type TEXT DEFAULT ''");
  }
  if (!cols.includes('estimate_details_json')) {
    db.run("ALTER TABLE project_enquiries ADD COLUMN estimate_details_json TEXT DEFAULT '{}'");
  }
}

function seedDefaults(db) {
  const now = new Date().toISOString();

  const existingTesti = queryOne(db, 'SELECT COUNT(*) AS cnt FROM cms_testimonials');
  if (!existingTesti || Number(existingTesti.cnt) === 0) {
    const seedTestimonials = [
      [
        'Manu Suresh',
        'Prasarana News',
        'https://prasarananews.in',
        'News Website Development',
        'Engineered a digital news publishing platform with structured editorial categories, responsive article layouts and streamlined content management.',
        'pending_approval',
        1,
        1,
      ],
      [
        'Manjappa',
        'Trustspace Construction',
        '',
        'Construction Website Development',
        'Built a corporate construction web presence showcasing ongoing projects, engineering services and accessible client contact workflows.',
        'pending_approval',
        1,
        2,
      ],
      [
        'Shreyas',
        'Nishu Digital',
        '',
        'Digital Selling Store Development',
        'Developed an online digital storefront focused on clear product presentation, fast browsing and seamless order inquiries.',
        'pending_approval',
        1,
        3,
      ],
      [
        'Sunitha Rao',
        'Vanastree NGO',
        '',
        'Website Development for a Seed Collective NGO',
        'Created a dedicated digital platform highlighting the collective’s mission, heirloom seed initiatives and community outreach programs.',
        'pending_approval',
        1,
        4,
      ],
      [
        'Toyadhi',
        'Neer Abel',
        '',
        'Shopify E-commerce Store Development',
        'Configured and customized a Shopify e-commerce storefront with structured product collections, brand styling and streamlined checkout.',
        'pending_approval',
        1,
        5,
      ],
      [
        'Gagan K M',
        'LearnDepth Academy LLP',
        '',
        'Website and Learning Management System Development',
        'Designed and implemented an educational website and learning management platform supporting structured courses and digital student workflows.',
        'pending_approval',
        1,
        6,
      ],
    ];
    for (const row of seedTestimonials) {
      execute(
        db,
        `INSERT INTO cms_testimonials (client_name, company, website, project_title, draft_summary, approval_status, is_published, sort_order, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [...row, now, now]
      );
    }
  }

  const existingSocials = queryOne(db, 'SELECT COUNT(*) AS cnt FROM cms_social_links');
  if (!existingSocials || Number(existingSocials.cnt) === 0) {
    const socials = [
      ['linkedin', 'LinkedIn', '', 0, 1],
      ['instagram', 'Instagram', '', 0, 2],
      ['facebook', 'Facebook', '', 0, 3],
      ['youtube', 'YouTube', '', 0, 4],
      ['github', 'GitHub', '', 0, 5],
    ];
    for (const s of socials) {
      execute(
        db,
        `INSERT INTO cms_social_links (platform, label, url, is_enabled, sort_order, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [...s, now]
      );
    }
  }

  const existingCards = queryOne(db, 'SELECT COUNT(*) AS cnt FROM cms_tech_cards');
  if (!existingCards || Number(existingCards.cnt) === 0) {
    const cards = [
      [
        'Generative AI Applications',
        'Explore intelligent applications powered by modern generative AI models.',
        'Developed',
        'Explore Generative AI',
        '/technologies/generative-ai-development',
        'sparkles',
        1,
        1,
      ],
      [
        'Retrieval-Augmented Generation',
        'Explore knowledge-based AI systems that connect language models with external business information.',
        'Implemented',
        'Explore RAG',
        '/technologies/llm-rag-development',
        'database',
        1,
        2,
      ],
      [
        'AI Agents',
        'Explore intelligent agents designed to interact with tools and perform multi-step tasks.',
        'Prototyped',
        'Explore AI Agents',
        '/technologies/ai-agents',
        'bot',
        1,
        3,
      ],
      [
        'AI Chatbots',
        'Explore conversational assistants for customer interactions and internal business support.',
        'Developed',
        'Explore Chatbots',
        '/technologies/ai-chatbot-development',
        'messageSquare',
        1,
        4,
      ],
      [
        'Machine Learning',
        'Explore predictive models and data-driven intelligence for business applications.',
        'Explored',
        'Explore Machine Learning',
        '/technologies/machine-learning-consulting',
        'barChart',
        1,
        5,
      ],
      [
        'Computer Vision',
        'Explore image analysis, object recognition and visual intelligence applications.',
        'Prototyped',
        'Explore Computer Vision',
        '/services/computer-vision-development',
        'cpu',
        1,
        6,
      ],
      [
        'Natural Language Processing',
        'Explore text understanding, document intelligence and language-based applications.',
        'Developed',
        'Explore NLP',
        '/services/nlp-development',
        'fileText',
        1,
        7,
      ],
      [
        'Intelligent Workflow Automation',
        'Explore connected workflows that combine business rules, APIs and AI capabilities.',
        'Implemented',
        'Explore Automation',
        '/technologies/ai-automation',
        'workflow',
        1,
        8,
      ],
      [
        'Custom AI Solutions',
        'Explore purpose-built AI applications designed around specific business requirements.',
        'Developed',
        'Explore Custom AI',
        '/technologies/custom-ai-development',
        'layers',
        1,
        9,
      ],
      [
        'Enterprise Software Engineering',
        'Explore scalable digital platforms and custom enterprise software solutions.',
        'Implemented',
        'Explore Software Solutions',
        '/services/web-development',
        'code',
        1,
        10,
      ],
    ];
    for (const c of cards) {
      execute(
        db,
        `INSERT INTO cms_tech_cards (title, description, status_label, button_label, destination, icon_key, is_published, sort_order, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [...c, now]
      );
    }
  }

  const defaultSettings = [
    ['contact_email', 'contact@plivexatechnologies.site'],
    ['contact_phone', '+91 9980024685'],
    ['whatsapp_number', '919980024685'],
    ['company_name', 'Plivexa Technologies'],
    ['website_url', 'https://plivexatechnologies.site'],
  ];
  for (const [k, v] of defaultSettings) {
    const exists = queryOne(db, 'SELECT key FROM admin_settings WHERE key = ?', [k]);
    if (!exists) {
      execute(
        db,
        'INSERT INTO admin_settings (key, value, updated_at) VALUES (?, ?, ?)',
        [k, v, now]
      );
    }
  }
}

async function seedEnvAdminIfEmpty(db) {
  const countRow = queryOne(db, 'SELECT COUNT(*) AS cnt FROM admin_users');
  if (countRow && Number(countRow.cnt) > 0) return;

  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const name = (process.env.ADMIN_NAME || 'Plivexa Super Admin').trim();
  if (!email || !password) {
    console.warn('[db] No admin_users exist and ADMIN_EMAIL or ADMIN_PASSWORD is not configured.');
    return;
  }
  if (password.length < 10) {
    console.warn('[db] ADMIN_PASSWORD must be at least 10 characters to auto-seed super_admin.');
    return;
  }

  const hash = await bcrypt.hash(password, 12);
  const now = new Date().toISOString();
  execute(
    db,
    `INSERT INTO admin_users (name, email, password_hash, role, is_active, created_at, updated_at)
     VALUES (?, ?, ?, 'super_admin', 1, ?, ?)`,
    [name, email, hash, now, now]
  );
  console.log(`[db] Auto-seeded initial super_admin account for ${email}`);
}
