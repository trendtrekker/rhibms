const { getDb } = require('../db');
const { authenticateAdmin } = require('../auth');
const { kinds, validate } = require('../content');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!authenticateAdmin(req)) return res.status(401).json({ error: 'Please sign in again.' });
  const config = Object.hasOwn(kinds, req.query.kind) ? kinds[req.query.kind] : null;
  if (!config) return res.status(400).json({ error: 'Unknown section.' });
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({ error: 'Method not allowed.' });
  let fields;
  if (req.method === 'POST') {
    try { fields = validate(req.query.kind, req.body); }
    catch (error) { return res.status(400).json({ error: error.message }); }
    if (req.body.id != null && (!Number.isSafeInteger(req.body.id) || !req.body.updated_at)) return res.status(400).json({ error: 'Reload this record before saving.' });
  }
  try {
    const sql = getDb();
    if (req.method === 'GET') {
      const records = await sql(`SELECT * FROM ${config.table} ORDER BY id ASC`, []);
      return res.status(200).json({ records });
    }
    // Older open editors can still submit without the new posting-time field.
    const fieldNames = config.fields.filter(field => field !== 'published_at' || req.body.id == null || Object.hasOwn(req.body, field));
    const values = fieldNames.map(field => fields[field]);
    let query;
    if (req.body.id != null) {
      query = `UPDATE ${config.table} SET ${fieldNames.map((field, i) => field + ' = $' + (i + 1)).join(', ')}, updated_at = NOW()
        WHERE id = $${values.length + 1} AND updated_at = $${values.length + 2} RETURNING *`;
      values.push(req.body.id, req.body.updated_at);
    } else {
      query = `INSERT INTO ${config.table} (${fieldNames.join(', ')}) VALUES (${values.map((_, i) => '$' + (i + 1)).join(', ')}) RETURNING *`;
    }
    const [record] = await sql(query, values);
    if (!record) return res.status(409).json({ error: 'Another editor changed this record. Reload before saving.' });
    return res.status(200).json({ record });
  } catch (error) {
    console.error('Content save failed:', error.message);
    return res.status(503).json({ error: 'Could not save this record. Please retry.' });
  }
};
