import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

export const NEXTAUTH_ROUTE_VERSION = "0.23";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
