const { getDb } = require('../db');
const { kinds } = require('../content');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed.' });
  const config = Object.hasOwn(kinds, req.query.kind) ? kinds[req.query.kind] : null;
  if (!config) return res.status(400).json({ error: 'Unknown content section.' });
  const order = req.query.kind === 'news' ? 'COALESCE(published_at, published_date::timestamp AT TIME ZONE \'Africa/Douala\') DESC NULLS LAST, id DESC' : req.query.kind === 'announcements' ? 'updated_at DESC, id DESC' : 'id ASC';
  try {
    const rows = await getDb()(
      `SELECT id, ${config.fields.join(', ')}, updated_at FROM ${config.table} WHERE published = TRUE ORDER BY ${order}`, []
    );
    return res.status(200).json({ records: rows });
  } catch (error) {
    console.error('Public content unavailable:', error.message);
    return res.status(503).json({ error: 'This section is temporarily unavailable. Please try again.' });
  }
};
