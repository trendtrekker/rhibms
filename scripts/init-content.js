const fs = require('node:fs');
const path = require('node:path');
const { getDb } = require('../lib/db');

async function initContent() {
  const sql = getDb();
  const schema = fs.readFileSync(path.join(__dirname, 'content-schema.sql'), 'utf8');
  for (const statement of schema.split(';').map(part => part.trim()).filter(Boolean)) {
    await sql(statement, []);
  }
  const seed = JSON.parse(fs.readFileSync(path.join(__dirname, 'content-seed.json'), 'utf8'));
  for (const [kind, rows] of Object.entries(seed)) {
    const table = kind === 'staff' ? 'site_staff' : 'site_calendar';
    const fields = Object.keys(rows[0]);
    const columns = fields.map(field => field + (field.endsWith('_date') ? ' date' : field === 'published' ? ' boolean' : ' text'));
    await sql(`INSERT INTO ${table} (${fields.join(',')})
      SELECT ${fields.join(',')} FROM jsonb_to_recordset($1::jsonb) AS seed(${columns.join(',')})
      WHERE NOT EXISTS (SELECT 1 FROM ${table})`, [JSON.stringify(rows)]);
  }
  console.log('Content tables ready. Existing content has been preserved.');
}

if (require.main === module) initContent().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { initContent };
