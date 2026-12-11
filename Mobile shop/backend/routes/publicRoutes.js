const express = require('express');
const router = express.Router();
const { getPublicProducts, getPublicProductById } = require('../controllers/publicController');

// Simple sliding-window IP rate limiter for public read-only catalog endpoints
const publicRateBuckets = new Map();
const PUBLIC_WINDOW_MS = 60 * 1000; // 1 minute
const PUBLIC_MAX_REQUESTS = 120;

const publicRateLimit = (req, res, next) => {
  const fwd = req.headers['x-forwarded-for'];
  const ip = (typeof fwd === 'string' && fwd.trim())
    ? fwd.split(',')[0].trim()
    : (req.ip || req.socket?.remoteAddress || 'unknown');

  const now = Date.now();
  const entry = publicRateBuckets.get(ip);

  if (!entry || now - entry.windowStart >= PUBLIC_WINDOW_MS) {
    publicRateBuckets.set(ip, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= PUBLIC_MAX_REQUESTS) {
    const retryAfter = Math.ceil((PUBLIC_WINDOW_MS - (now - entry.windowStart)) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please try again shortly.',
    });
  }

  entry.count += 1;
  return next();
};

router.use(publicRateLimit);

// Strictly read-only GET routes
router.get('/products', getPublicProducts);
router.get('/products/:id', getPublicProductById);

module.exports = router;
