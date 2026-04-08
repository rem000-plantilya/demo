import { NextRequest, NextResponse } from 'next/server';
import { signToken } from '@/app/lib/auth';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  // 🔥 DEMO ONLY – replace with real DB check later
  if (email === 'test@example.com' && password === 'password123') {
    const token = await signToken({ userId: '123', email });

    const response = NextResponse.json({ message: 'Login successful' });

    // Set httpOnly cookie (this is your "session")
    response.cookies.set('geniuz-token', token, {
      httpOnly: true,                    // JS cannot read it
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,              // 24 hours
      path: '/',
    });

    return response;
  }

  return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}