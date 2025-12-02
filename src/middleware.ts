
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check for the admin path
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Check if the auth token cookie exists
    const authToken = request.cookies.get('firebaseIdToken');

    // If no token, redirect to login page
    if (!authToken) {
      const loginUrl = new URL('/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: '/admin/:path*',
}
