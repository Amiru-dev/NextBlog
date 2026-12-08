import NextAuth from "next-auth";
import type { Provider } from "next-auth/providers";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import * as bcrypt from "bcryptjs";

async function upsertOAuthUser(email: string, name?: string | null) {
  const normalizedEmail = email.trim().toLowerCase();

  return prisma.user.upsert({
    where: { email: normalizedEmail },
    update: name ? { name } : {},
    create: {
      email: normalizedEmail,
      name: name || null,
    },
    select: {
      id: true,
      role: true,
    },
  });
}

const providers: Provider[] = [
  Credentials({
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const email =
        typeof credentials?.email === "string"
          ? credentials.email.trim().toLowerCase()
          : "";
      const password =
        typeof credentials?.password === "string" ? credentials.password : "";

      if (!email || !password) {
        return null;
      }

      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user?.passwordHash) {
        return null;
      }

      const match = await bcrypt.compare(password, user.passwordHash);
      if (!match) {
        return null;
      }

      return {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
      };
    },
  }),
];

// Only register OAuth providers that have credentials configured. This
// prevents broken "Sign in with ..." buttons and provider errors.
if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  );
}

if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    })
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers,
  callbacks: {
    async signIn({ user, account }) {
      // OAuth users need an email so we can link them to a database user.
      if (account?.provider !== "credentials" && !user.email) {
        return false;
      }

      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        if (account && account.provider !== "credentials") {
          if (user.email) {
            const dbUser = await upsertOAuthUser(user.email, user.name);
            token.uid = dbUser.id;
            token.role = dbUser.role;
          }
        } else {
          const userId = Number(user.id);
          if (Number.isInteger(userId) && userId > 0) {
            token.uid = userId;
            token.role = user.role ?? "user";
          }
        }
      }

      // Backfill sessions created before the database ID was stored in the
      // JWT (e.g. existing OAuth sessions).
      if (
        token.uid == null &&
        typeof token.email === "string" &&
        token.email.length > 0
      ) {
        const dbUser = await upsertOAuthUser(token.email, token.name);
        token.uid = dbUser.id;
        token.role = dbUser.role;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id =
          typeof token.uid === "number"
            ? String(token.uid)
            : (token.sub ?? "");
        session.user.role =
          typeof token.role === "string" ? token.role : "user";
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
});
