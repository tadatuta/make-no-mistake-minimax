import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import { generateReferralCode } from "./utils";

const prisma = new PrismaClient();

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (user.email) {
        // Check if user exists
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
        });

        if (!existingUser) {
          // Create new user with referral code
          await prisma.user.create({
            data: {
              email: user.email,
              name: user.name,
              image: user.image,
              referralCode: generateReferralCode(),
            },
          });
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        // Get user from database to include referral code
        const user = await prisma.user.findUnique({
          where: { id: token.sub },
          select: {
            id: true,
            referralCode: true,
            isPro: true,
            proExpiresAt: true,
          },
        });

        if (user) {
          session.user.id = user.id;
          session.user.referralCode = user.referralCode;
          session.user.isPro = user.isPro;
          session.user.proExpiresAt = user.proExpiresAt;
        }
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
};
