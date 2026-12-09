import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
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
