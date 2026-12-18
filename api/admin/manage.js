const content = require('../../lib/handlers/admin-content');
const image = require('../../lib/handlers/admin-image');
const wes = require('../../lib/handlers/admin-wes');

module.exports = (req, res) => {
  if (req.query.kind === 'image') return image(req, res);
  if (req.query.kind === 'wes') return wes(req, res);
  return content(req, res);
};
