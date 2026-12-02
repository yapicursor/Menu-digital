const { sendMail } = require('../utils/mailer');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// POST /api/contact
const sendContactMessage = async (req, res) => {
    const { name, email, subject, message, consent } = req.body || {};

    if (!name || !email || !message)
        return res.status(400).json({ message: 'Nom, email et message requis' });
    if (!EMAIL_RE.test(email))
        return res.status(400).json({ message: 'Email invalide' });
    if (String(message).length > 5000 || String(name).length > 150 || String(subject || '').length > 200)
        return res.status(400).json({ message: 'Message trop long' });
    if (consent !== true)
        return res.status(400).json({ message: 'Vous devez accepter la politique de confidentialité' });

    const to = process.env.CONTACT_EMAIL || process.env.MAIL_FROM || process.env.SMTP_USER;

    try {
        await sendMail({
            to,
            subject: `[Contact] ${subject || 'Nouveau message'} — ${name}`,
            text: `De : ${name} <${email}>\n\n${message}`,
            html: `<div style="font-family:Arial,sans-serif">
                <p><strong>De :</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
                <p><strong>Sujet :</strong> ${escapeHtml(subject || '—')}</p>
                <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
               </div>`,
        });
        res.json({ success: true });
    } catch (err) {
        console.error('sendContactMessage error:', err.message);
        res.status(503).json({ message: "Le message n'a pas pu être envoyé. Réessayez plus tard ou écrivez-nous directement par email." });
    }
};

module.exports = { sendContactMessage };
