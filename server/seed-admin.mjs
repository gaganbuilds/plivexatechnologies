import bcrypt from 'bcryptjs';
import { execute, getDb, queryOne } from './db.mjs';

const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || '';
const name = (process.env.ADMIN_NAME || 'Plivexa Super Admin').trim();

if (!email || !password) {
  console.error(
    'ERROR: ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required.'
  );
  console.error(
    'Example (PowerShell): $env:ADMIN_EMAIL="admin@plivexatechnologies.site"; $env:ADMIN_PASSWORD="YourStrongPassword123!"; npm run seed:admin'
  );
  process.exit(1);
}

if (password.length < 10) {
  console.error('ERROR: ADMIN_PASSWORD must be at least 10 characters long.');
  process.exit(1);
}

const db = await getDb();
const hash = await bcrypt.hash(password, 12);
const now = new Date().toISOString();

const existing = queryOne(db, 'SELECT id FROM admin_users WHERE email = ?', [email]);
if (existing) {
  execute(
    db,
    'UPDATE admin_users SET name = ?, password_hash = ?, role = ?, is_active = 1, updated_at = ? WHERE id = ?',
    [name, hash, 'super_admin', now, existing.id]
  );
  console.log(`Updated Super Admin account for ${email}`);
} else {
  execute(
    db,
    `INSERT INTO admin_users (name, email, password_hash, role, is_active, created_at, updated_at)
     VALUES (?, ?, ?, 'super_admin', 1, ?, ?)`,
    [name, email, hash, now, now]
  );
  console.log(`Created Super Admin account for ${email}`);
}
process.exit(0);
