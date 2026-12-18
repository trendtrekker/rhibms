const { getDb } = require('../db');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const body = req.body || {};
  const fields = ['full_name', 'email', 'student_number', 'wes_reference', 'programme', 'details'];
  for (const field of fields) {
    if (typeof body[field] !== 'string' || body[field].length > (field === 'details' ? 3000 : 200)) {
      return res.status(400).json({ error: 'Check the request fields.' });
    }
  }
  if (!body.full_name.trim() || !body.programme.trim() || !body.wes_reference.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) || body.consent !== true ||
      !Number.isInteger(body.graduation_year) || body.graduation_year < 1980 || body.graduation_year > new Date().getFullYear() + 1 ||
      typeof body.submission_id !== 'string' || !/^[0-9a-f-]{36}$/.test(body.submission_id)) {
    return res.status(400).json({ error: 'Complete the required fields and authorise the verification request.' });
  }
  if (body.website) return res.status(400).json({ error: 'Could not submit the request.' });
  const reference = 'WES-' + body.submission_id;
  try {
    const sql = getDb();
    const [existing] = await sql`SELECT reference FROM wes_requests WHERE reference = ${reference}`;
    if (existing) return res.status(200).json(existing);
    const [limit] = await sql`SELECT count(*)::int AS total FROM wes_requests WHERE email = ${body.email.trim().toLowerCase()} AND created_at > NOW() - INTERVAL '1 day'`;
    if (limit.total >= 5) return res.status(429).json({ error: 'Please contact the Registrar about your existing requests.' });
    const [request] = await sql`INSERT INTO wes_requests
      (reference, full_name, email, student_number, wes_reference, programme, graduation_year, details)
      VALUES (${reference}, ${body.full_name.trim()}, ${body.email.trim().toLowerCase()}, ${body.student_number.trim()},
        ${body.wes_reference.trim()}, ${body.programme.trim()}, ${body.graduation_year}, ${body.details.trim()})
      ON CONFLICT (reference) DO UPDATE SET reference = EXCLUDED.reference
      RETURNING reference`;
    return res.status(201).json(request);
  } catch (error) {
    console.error('Verification submission failed:', error.message);
    return res.status(503).json({ error: 'Could not save your request. Please try again.' });
  }
};
