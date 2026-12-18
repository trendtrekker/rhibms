const kinds = {
  announcements: { table: 'site_announcements', fields: ['title', 'body', 'published'], required: ['title', 'body'] },
  staff: { table: 'site_staff', fields: ['name', 'role', 'department', 'qualifications', 'published'], required: ['name'] },
  calendar: { table: 'site_calendar', fields: ['title', 'date_label', 'start_date', 'end_date', 'details', 'office', 'published'], required: ['title', 'date_label'] },
  news: { table: 'site_news', fields: ['title', 'summary', 'body', 'image_id', 'image_alt', 'published', 'published_date', 'published_at'], required: ['title', 'body'] }
};

function validate(kind, body) {
  const config = Object.hasOwn(kinds, kind) ? kinds[kind] : null;
  if (!config || !body || typeof body !== 'object') throw Error('Choose a valid content section.');
  const result = {};
  for (const field of config.fields) {
    const value = body[field];
    if (field === 'published') {
      if (typeof value !== 'boolean') throw Error('Choose a publication state.');
      result[field] = value;
    } else if (field === 'image_id') {
      if (value != null && (!Number.isSafeInteger(value) || value < 1)) throw Error('Choose a valid image.');
      result[field] = value ?? null;
    } else if (field === 'published_at') {
      if (!value) {
        result[field] = body.published ? new Date().toISOString() : null;
        continue;
      }
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) || !Number.isFinite(Date.parse(value))) {
        throw Error('Enter a valid posting date and time.');
      }
      result[field] = new Date(value).toISOString();
    } else if (field.endsWith('_date')) {
      if (!value) { result[field] = null; continue; }
      if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
          !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
        throw Error('Enter a valid date.');
      }
      result[field] = value;
    } else {
      if (typeof value !== 'string' || value.length > (field === 'body' ? 30000 : 3000)) throw Error('Check the text fields and their length.');
      result[field] = value.trim();
    }
  }
  if (kind === 'announcements' && (result.title.length > 180 || result.body.length > 2000)) {
    throw Error('Keep the announcement title within 180 characters and the message within 2,000 characters.');
  }
  if (config.required.some(field => !result[field])) throw Error('Complete all required fields.');
  if (kind === 'calendar' && result.start_date && result.end_date && result.end_date < result.start_date) throw Error('The end date must follow the start date.');
  if (kind === 'news' && result.image_id && result.published && !result.image_alt) throw Error('Describe the news image before publishing.');
  return result;
}

module.exports = { kinds, validate };
