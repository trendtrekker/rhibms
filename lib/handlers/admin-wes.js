const { getDb } = require('../db');
const { authenticateAdmin } = require('../auth');
const statuses = ['received', 'under_review', 'awaiting_documents', 'completed', 'closed'];

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!authenticateAdmin(req)) return res.status(401).json({ error: 'Please sign in again.' });
  try {
    const sql = getDb();
    if (req.method === 'GET') {
      const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
      const search = String(req.query.search || '').trim();
      const status = statuses.includes(req.query.status) ? req.query.status : '';
      const query = `WHERE ($1 = '' OR status = $1) AND
        ($2 = '' OR full_name ILIKE '%' || $2 || '%' OR wes_reference ILIKE '%' || $2 || '%' OR email ILIKE '%' || $2 || '%')`;
      const records = await sql(`SELECT * FROM wes_requests ${query} ORDER BY created_at DESC, id DESC LIMIT 50 OFFSET $3`, [status, search, offset]);
      const [total] = await sql(`SELECT count(*)::int AS count FROM wes_requests ${query}`, [status, search]);
      return res.status(200).json({ records, total: total.count });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
    const { id, status, admin_notes, updated_at } = req.body || {};
    if (!Number.isSafeInteger(id) || !statuses.includes(status) || typeof admin_notes !== 'string' ||
        admin_notes.length > 10000 || typeof updated_at !== 'string') {
      return res.status(400).json({ error: 'Check the request status and notes.' });
    }
    const [record] = await sql`UPDATE wes_requests SET status = ${status}, admin_notes = ${admin_notes}, updated_at = NOW()
      WHERE id = ${id} AND updated_at = ${updated_at} RETURNING *`;
    if (!record) return res.status(409).json({ error: 'This request changed in another session. Reload before saving.' });
    return res.status(200).json({ record });
  } catch (error) {
    console.error('Verification registry error:', error.message);
    return res.status(503).json({ error: 'The verification registry is temporarily unavailable.' });
  }
};
