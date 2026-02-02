function reportMiddleware(req, _res, next) {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] ${req.method} ${req.originalUrl}`);
  next();
}

module.exports = { reportMiddleware };
