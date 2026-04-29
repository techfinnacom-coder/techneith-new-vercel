import { generateToken } from '@/utils/formToken';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const token = generateToken();
  return res.status(200).json({ token });
}
