import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      referralCode?: string;
      isPro?: boolean;
      proExpiresAt?: Date | null;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    referralCode?: string;
    isPro?: boolean;
    proExpiresAt?: Date | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id?: string;
    referralCode?: string;
    isPro?: boolean;
    proExpiresAt?: Date | null;
  }
}
