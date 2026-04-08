import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './app/lib/auth';

export async function proxy(request: NextRequest) {
    
  const token = request.cookies.get('geniuz-token')?.value;
  // No token = not logged in
  if (!token) {
    console.log('NO TOKEN???',token)
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    await verifyToken(token);        // ← This checks if token is ACTIVE and not expired
    return NextResponse.next();      // Token is good → continue
  } catch (error) {
    // Token invalid or expired
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('geniuz-token');
    return response;
  }
}

// Protect these routes only
export const config = {
  matcher: ['/dashboard/:path*'],   // add more pages here
};