
export default (req, res, next) => {
  const { origin } = req.headers;
  const safe = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  const allowedOrigin = process.env.ALLOWED_ORIGIN;

  // if safe method or allowed origin or same origin:
  if (safe || origin === allowedOrigin || origin === `${req.protocol}://${req.get('host')}` || !origin) {
    return next();
  }

  res.status(403).json({ message: 'Origin check failed' });
};
