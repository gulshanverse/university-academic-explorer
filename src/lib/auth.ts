export type Role = 'STUDENT'|'MODERATOR'|'ADMIN';
export type AuthContext = { userId: string; role: Role };
export class AuthError extends Error { constructor(public status:401|403, message:string){super(message);} }
/** Development bypass is intentionally opt-in and is rejected in production. */
export async function getAuthContext(request: Request): Promise<AuthContext|null> {
  if (process.env.NODE_ENV !== 'production' && process.env.AUTH_DEV_BYPASS === 'true') {
    const role=request.headers.get('x-development-role') as Role|null;
    if(role && ['STUDENT','MODERATOR','ADMIN'].includes(role)) return { userId:'development-user', role };
  }
  // Avoid invoking Auth.js for requests that cannot carry a session. This also
  // keeps API authorization deterministic in tests and during health checks.
  if (!request.headers.get('cookie')) return null;
  const { auth } = await import('@/auth');
  const session=await auth();
  if(!session?.user?.id || !session.user.role) return null;
  return { userId:session.user.id, role:session.user.role as Role };
}
export async function requireRole(request:Request, allowed:Role[]) { const context=await getAuthContext(request); if(!context) throw new AuthError(401,'Authentication required'); if(!allowed.includes(context.role)) throw new AuthError(403,'Insufficient permissions'); return context; }
