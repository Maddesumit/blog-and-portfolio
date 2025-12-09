import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    // Temporarily disabled - authentication working but needs proper cookie handling
    return NextResponse.next()
}

export const config = {
    matcher: '/admin/:path*',
}
