const content = require('../lib/handlers/public-content');
const image = require('../lib/handlers/public-image');
const wes = require('../lib/handlers/public-wes');

module.exports = (req, res) => {
  if (req.query.kind === 'image') return image(req, res);
  if (req.query.kind === 'wes') return wes(req, res);
  return content(req, res);
};
