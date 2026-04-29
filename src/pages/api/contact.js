import nodemailer from 'nodemailer';
import { rateLimit } from '@/utils/rateLimiter';
import { sanitizeHtml, isValidEmail } from '@/utils/sanitize';
import { verifyToken } from '@/utils/formToken';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // --- 1. Rate Limiting (3 requests per hour per IP) ---
  const forwarded = req.headers['x-forwarded-for'];
  const ip = forwarded ? forwarded.split(',')[0].trim() : req.socket?.remoteAddress || 'unknown';

  const { allowed } = rateLimit(ip);
  if (!allowed) {
    return res.status(429).json({ message: 'Too many submissions. Please try again later.' });
  }

  const { name, email, message, website } = req.body;

  // --- 2. Honeypot Check ---
  // If the hidden "website" field has a value, it's a bot.
  // Return 200 to silently discard without alerting the bot.
  if (website) {
    return res.status(200).json({ message: 'Message sent successfully' });
  }

  // --- 3. Form Token Verification ---
  // Token is issued by /api/form-token when the form loads.
  // A bot hitting /api/contact directly won't have a valid signed token.
  const { formToken } = req.body;
  const tokenResult = verifyToken(formToken);
  if (!tokenResult.valid) {
    return res.status(400).json({ message: 'Invalid or expired form session' });
  }

  // --- 4. Input Validation ---
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  if (typeof name !== 'string' || name.length > 200) {
    return res.status(400).json({ message: 'Invalid name' });
  }

  if (typeof email !== 'string' || !isValidEmail(email) || email.length > 320) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  if (message && (typeof message !== 'string' || message.length > 5000)) {
    return res.status(400).json({ message: 'Message too long' });
  }

  // --- 5. reCAPTCHA v3 Verification (if configured) ---
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
  const recaptchaToken = req.body.recaptchaToken;

  if (recaptchaSecret) {
    if (!recaptchaToken) {
      return res.status(400).json({ message: 'CAPTCHA verification failed' });
    }

    try {
      const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `secret=${recaptchaSecret}&response=${recaptchaToken}`,
      });
      const verifyData = await verifyRes.json();

      if (!verifyData.success || verifyData.score < 0.5) {
        return res.status(400).json({ message: 'CAPTCHA verification failed' });
      }
    } catch (err) {
      console.error('reCAPTCHA verification error:', err);
      return res.status(500).json({ message: 'CAPTCHA verification error' });
    }
  }

  // --- 6. Sanitize inputs before embedding in HTML ---
  const safeName = sanitizeHtml(name);
  const safeEmail = sanitizeHtml(email);
  const safeMessage = sanitizeHtml(message || 'No message provided');

  try {
    // Email to your team
    await transporter.sendMail({
      from: `"Techneith Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email,
      subject: `New Contact Form: ${safeName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    // Confirmation email to the sender
    await transporter.sendMail({
      from: `"Techneith"`,
      to: email,
      subject: 'We received your message - Techneith',
      html: `
        <h2>Thank you for contacting us, ${safeName}!</h2>
        <p>We have received your message and will get back to you within 24 hours.</p>
        <p>Here's a copy of what you sent:</p>
        <blockquote style="border-left: 3px solid #1a3454; padding-left: 12px; color: #555;">
          ${safeMessage}
        </blockquote>
        <br/>
        <p>Best regards,<br/>Techneith Team</p>
        <p style="color: #999; font-size: 12px;">info@techneith.com</p>
      `,
    });

    return res.status(200).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Email send error:', error);
    return res.status(500).json({ message: 'Failed to send email' });
  }
}
