import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace with your actual API endpoint
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4">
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
    </form>
  );
}
