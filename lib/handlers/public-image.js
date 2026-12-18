const { getDb } = require('../db');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end();
  const id = Number(req.query.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(404).end();
  try {
    const sql = getDb();
    const [image] = await sql`SELECT mime, data FROM site_images WHERE id = ${id}
      AND EXISTS (SELECT 1 FROM site_news WHERE image_id = ${id} AND published = TRUE)`;
    if (!image) return res.status(404).end();
    res.setHeader('Content-Type', image.mime);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).send(Buffer.from(image.data, 'base64'));
  } catch { return res.status(503).end(); }
};
