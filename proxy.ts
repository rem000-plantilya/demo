import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { userAgent } from 'next/server';
import { User } from './app/model/user';

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/my-store(.*)',
  '/cart(.*)',
  '/home(.*)',
  '/messages(.*)',        // fixed typo: messeges → messages
]);

// Public routes — IMPORTANT: include the catch-all for Clerk
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',   // This covers /sign-in, /sign-in/anything, /sign-in/[[...sign-in]]
  '/sign-up(.*)',
  '/',
  '/about',
  '/content',
  // Add more public pages here if needed
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const { device } = userAgent(req);
  const isMobile = device.type === 'mobile';

  const baseUrl = `${req.nextUrl.protocol}//${req.nextUrl.host}`;
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-base-url', baseUrl);
  requestHeaders.set('x-is-mobile', String(isMobile));

  // === Custom logic for new users / incomplete setup ===
  if (userId) {
    try {
      const res = await fetch(`${baseUrl}/api/user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      if (res.ok) {
        const data: User[] = await res.json();

        if (!data.length || (data[0].step <= 3)) {
          // Force them to finish setup on dashboard
          if (req.nextUrl.pathname !== '/dashboard') {
            return NextResponse.redirect(new URL('/dashboard', req.url));
          }
        }
      }
    } catch (error) {
      console.error('Error checking user setup in middleware:', error);
    }
  }

  // === Protect routes using Clerk ===
  if (isProtectedRoute(req)) {
    // This will automatically redirect unauthenticated users to /sign-in
    await auth.protect();
  }

  // If it's a public route (like sign-in), we still allow it even if logged in
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};