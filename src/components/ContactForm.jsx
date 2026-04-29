import { useState, useEffect, useCallback } from 'react';

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState(''); // hidden field — bots fill this
  const [formToken, setFormToken] = useState(null);
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'error' | 'ratelimit'

  // Fetch a signed form token when the component mounts
  useEffect(() => {
    fetch('/api/form-token')
      .then((res) => res.json())
      .then((data) => setFormToken(data.token))
      .catch(() => setFormToken(null));
  }, []);

  // Load reCAPTCHA v3 script (only if key is configured)
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;
    if (document.getElementById('recaptcha-v3-script')) return;

    const script = document.createElement('script');
    script.id = 'recaptcha-v3-script';
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  const getRecaptchaToken = useCallback(async () => {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) return null;

    return new Promise((resolve) => {
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute(RECAPTCHA_SITE_KEY, { action: 'contact_form' })
          .then(resolve)
          .catch(() => resolve(null));
      });
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Get reCAPTCHA token if available
      const recaptchaToken = await getRecaptchaToken();

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          website: honeypot, // honeypot field
          formToken,         // signed server token
          recaptchaToken,
        }),
      });

      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else if (res.status === 429) {
        setStatus('ratelimit');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4">
      {/* Honeypot field — hidden from real users, bots will fill it */}
      <div className="absolute opacity-0 top-0 left-0 h-0 w-0 -z-10" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full border-2 border-gray-200 rounded-lg py-2.5 px-4 text-sm focus:border-brand-blue focus:outline-none transition-colors"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full border-2 border-gray-200 rounded-lg py-2.5 px-4 text-sm focus:border-brand-blue focus:outline-none transition-colors"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full border-2 border-gray-200 rounded-lg py-2.5 px-4 text-sm focus:border-brand-blue focus:outline-none transition-colors resize-none"
          placeholder="Write your message here"
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary disabled:opacity-50 disabled:cursor-wait"
        >
          {status === 'sending' ? 'Sending...' : 'Submit'}
        </button>
      </div>
      {status === 'sent' && <p className="text-green-600 text-sm font-medium">Message sent successfully!</p>}
      {status === 'error' && <p className="text-red-600 text-sm font-medium">Something went wrong. Please try again.</p>}
      {status === 'ratelimit' && <p className="text-red-600 text-sm font-medium">Too many submissions. Please try again later.</p>}
    </form>
  );
}
