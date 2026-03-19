import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "alex@governiq.com" },
        password: { label: "Password", type: "password", placeholder: "Any password works in dev" }
      },
      async authorize(credentials) {
        if (!credentials?.email) return null;
        
        // Find user by email. We skip password hashing checks for this development phase.
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        });

        if (user) {
          return { id: user.id, name: user.name, email: user.email, role: user.role };
        }
        
        return null; // Return null if user data could not be retrieved
      }
    })
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    }
  }
});
