import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { email, password } = req.body;
    
    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    
    // This is a simulation - in a real app, you would:
    // 1. Check if user exists in database
    // 2. Verify password hash
    // 3. Generate JWT token or session
    
    // Mock successful login - replace with actual authentication
    if (email === 'test@example.com' && password === 'password') {
      return res.status(200).json({
        message: 'Login successful',
        user: {
          email,
          name: 'Test User'
        }
      });
    } else {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
} 