const express = require('express');
const router = express.Router();
const { sendContactMessage } = require('../controllers/contactController');

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

// Limite simple en mémoire : MAX_PER_WINDOW messages par IP toutes les 15 min.
const contactRateLimit = (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) {
        hits.set(key, recent);
        return res.status(429).json({ message: 'Trop de messages envoyés. Réessayez dans quelques minutes.' });
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 10000) {
        for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
    }
    next();
};

router.post('/', contactRateLimit, sendContactMessage);

module.exports = router;
