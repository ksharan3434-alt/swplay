import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { DEMO } from "@/lib/demo";

const nextAuth = NextAuth({
  secret: process.env.AUTH_SECRET || (DEMO ? "demo-only-secret" : undefined),
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(c) {
        const email = String(c?.email || "").toLowerCase().trim();
        const u = await db.user.findUnique({ where: { email } });
        if (!u) return null;
        const ok = await bcrypt.compare(String(c.password || ""), u.passwordHash);
        return ok ? { id: u.id, name: u.name, email: u.email, handle: u.handle } : null;
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) { if (user) { token.id = user.id; token.handle = user.handle; } return token; },
    session({ session, token }) { session.user.id = token.id; session.user.handle = token.handle; return session; }
  }
});

export const { handlers, signIn, signOut } = nextAuth;

// Demo mode me login system chalta hi nahi. Kabhi auth fail ho to page crash ki jagah "login nahi hai" maana jata hai.
export const auth = async (...args) => {
  if (DEMO) return null;
  try { return await nextAuth.auth(...args); } catch { return null; }
};
