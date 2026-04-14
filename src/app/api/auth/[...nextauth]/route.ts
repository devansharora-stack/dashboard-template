import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// ── Access Control ──
// Add allowed email domains (e.g., "@yourcompany.com")
const ALLOWED_DOMAINS = (process.env.ALLOWED_DOMAINS || "").split(",").filter(Boolean);
// Add specific external emails
const ALLOWED_EMAILS = (process.env.ALLOWED_EMAILS || "").split(",").filter(Boolean);

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider === "google") {
        const email = profile?.email?.toLowerCase();
        if (!email) return false;

        // Allow if email matches any allowed domain
        if (ALLOWED_DOMAINS.some((domain) => email.endsWith(domain))) return true;
        // Allow if email is in the whitelist
        if (ALLOWED_EMAILS.includes(email)) return true;

        return false;
      }
      return false;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
});

export { handler as GET, handler as POST };
