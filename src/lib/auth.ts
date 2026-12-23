import { timingSafeEqual } from 'node:crypto';
export type Role = 'STUDENT' | 'MODERATOR' | 'ADMIN';
export type AuthContext = { userId: string; role: Role };
export class AuthError extends Error { constructor(public status: 401|403, message: string) { super(message); } }
/** Session adapter boundary. Replace the development adapter with Auth.js/another trusted server session provider. */
export async function getAuthContext(request: Request): Promise<AuthContext | null> {
  if (process.env.NODE_ENV !== 'production' && process.env.AUTH_DEV_BYPASS === 'true') {
    const role = request.headers.get('x-development-role') as Role | null;
    if (role && ['STUDENT','MODERATOR','ADMIN'].includes(role)) return { userId: 'development-user', role };
  }
  return null;
}
export async function requireRole(request: Request, allowed: Role[]) { const context=await getAuthContext(request); if(!context) throw new AuthError(401,'Authentication required'); if(!allowed.includes(context.role)) throw new AuthError(403,'Insufficient permissions'); return context; }
export function verifyInternalToken(request: Request) { const expected=process.env.ADMIN_API_TOKEN; const received=request.headers.get('x-admin-api-token'); if(!expected||!received) return false; const a=Buffer.from(received), b=Buffer.from(expected); return a.length===b.length && timingSafeEqual(a,b); }
