import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyTokenEdge } from '@/lib/auth-edge';

export async function middleware(request: NextRequest) {
  // 보호된 라우트 정의
  const protectedPaths = ['/farmer', '/operator', '/dashboard'];
  const isProtectedPath = protectedPaths.some(path =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedPath) {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      // 토큰이 없으면 로그인 페이지로 리다이렉트
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('from', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      const payload = await verifyTokenEdge(token);

      if (!payload) {
        throw new Error('Invalid token');
      }

      // 역할 기반 접근 제어
      const pathname = request.nextUrl.pathname;

      if (pathname.startsWith('/farmer') && payload.role === 'OPERATOR') {
        return NextResponse.redirect(new URL('/operator/dashboard', request.url));
      }

      if (pathname.startsWith('/operator') && payload.role === 'FARMER') {
        return NextResponse.redirect(new URL('/farmer/dashboard', request.url));
      }

      // 토큰 정보를 헤더에 추가
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', payload.userId);
      requestHeaders.set('x-user-role', payload.role);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch (error) {
      // 토큰이 유효하지 않으면 로그인 페이지로 리다이렉트
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/farmer/:path*', '/operator/:path*', '/dashboard/:path*'],
};