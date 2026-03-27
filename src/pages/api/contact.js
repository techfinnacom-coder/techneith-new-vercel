export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  // TODO: Replace with your actual email service (SendGrid, Nodemailer, etc.)
  // Example: send email to info@techneith.com
  try {
    console.log('Contact form submission:', { name, email, message });

    // Placeholder — integrate your email service here:
    // await sendEmail({ to: 'info@techneith.com', subject: `Contact from ${name}`, body: message });

    return res.status(200).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
