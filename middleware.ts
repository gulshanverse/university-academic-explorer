import { NextResponse } from 'next/server';
import { auth } from '@/auth';
export default auth((request) => {
  const path=request.nextUrl.pathname;
  const adminPage=path.startsWith('/admin');
  const academicApi=path.startsWith('/api/academic');
  const mutatingApi=academicApi && ['POST','PATCH','PUT','DELETE'].includes(request.method);
  if ((adminPage || mutatingApi) && !request.auth) {
    if (path.startsWith('/api/')) return NextResponse.json({error:'Authentication required',code:'UNAUTHORIZED'},{status:401});
    return NextResponse.redirect(new URL('/api/auth/signin', request.url));
  }
  if ((adminPage || mutatingApi) && request.auth?.user?.role !== 'ADMIN') {
    if (path.startsWith('/api/')) return NextResponse.json({error:'Insufficient permissions',code:'FORBIDDEN'},{status:403});
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  return NextResponse.next();
});
export const config = { matcher: ['/admin/:path*','/api/academic/:path*'] };
