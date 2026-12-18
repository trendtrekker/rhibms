const { getDb } = require('../db');
const { authenticateAdmin } = require('../auth');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!authenticateAdmin(req)) return res.status(401).json({ error: 'Please sign in again.' });
  if (req.method === 'GET') {
    const id = Number(req.query.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Choose a valid image.' });
    try {
      const [image] = await getDb()`SELECT mime, data FROM site_images WHERE id = ${id}`;
      if (!image) return res.status(404).json({ error: 'Image not found.' });
      return res.status(200).json(image);
    } catch { return res.status(503).json({ error: 'Could not load the image.' }); }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const { mime, data } = req.body || {};
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime) || typeof data !== 'string' ||
      data.length > 1400000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) {
    return res.status(400).json({ error: 'Choose a JPEG, PNG or WebP image up to 1 MB.' });
  }
  const bytes = Buffer.from(data, 'base64');
  const signatures = {
    'image/jpeg': bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255,
    'image/png': bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])),
    'image/webp': bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP'
  };
  if (!signatures[mime] || bytes.length > 1048576) return res.status(400).json({ error: 'Invalid image or image exceeds 1 MB.' });
  try {
    const [image] = await getDb()`INSERT INTO site_images (mime, data) VALUES (${mime}, ${data}) RETURNING id`;
    return res.status(201).json({ id: image.id });
  } catch { return res.status(503).json({ error: 'Image upload failed. Please retry.' }); }
};
