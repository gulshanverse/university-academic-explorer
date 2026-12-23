import { requireRole } from './auth';
export async function requireAdmin(request: Request) { return requireRole(request, ['ADMIN']); }
