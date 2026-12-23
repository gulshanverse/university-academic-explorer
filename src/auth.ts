import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { prisma } from '@/lib/prisma';
import type { UserRole } from '@prisma/client';

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: 'jwt' },
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      try {
        await prisma.user.upsert({
          where: { email: user.email },
          update: { displayName: user.name ?? undefined },
          create: { email: user.email, displayName: user.name ?? undefined, role: 'STUDENT' },
        });
        return true;
      } catch {
        return false;
      }
    },
    async jwt({ token }) {
      if (!token.email) return token;
      try {
        const user = await prisma.user.findUnique({ where: { email: token.email }, select: { id: true, role: true } });
        if (user) { token.userId = user.id; token.role = user.role; }
      } catch { /* session remains unavailable rather than trusting client input */ }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.userId ?? '');
        session.user.role = (token.role as UserRole | undefined) ?? 'STUDENT';
      }
      return session;
    },
  },
});
