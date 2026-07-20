import createMiddleware from 'next-intl/middleware';
import {routing} from './lib/routing'; // Sửa lại đường dẫn nếu bạn để ở lib/routing.ts

export default createMiddleware(routing);

export const config = {
  // Khớp tất cả các đường dẫn trừ file tĩnh, api, v.v.
  matcher: ['/', '/(vi|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};