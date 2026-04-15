import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Discord({
      authorization: {
        params: {
          scope: "identify email",
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.discordId = String(profile.id);
        token.avatar = profile.avatar ?? null;
        token.globalName = profile.global_name ?? profile.username ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.discordId = typeof token.discordId === "string" ? token.discordId : "";
        session.user.avatar = typeof token.avatar === "string" ? token.avatar : null;
        session.user.globalName = typeof token.globalName === "string" ? token.globalName : null;
      }
      return session;
    },
  },
  pages: {
    signIn: "/",
  },
});
