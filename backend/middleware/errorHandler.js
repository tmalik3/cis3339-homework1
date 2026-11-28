function notFound(req, res) {
  res.status(404).json({ error: 'Route not found.' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(' ');
    return res.status(400).json({ error: message });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid identifier.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON body.' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate record.' });
  }
  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'Internal server error.' });
}

module.exports = { notFound, errorHandler };
