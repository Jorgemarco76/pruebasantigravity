import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github"
// import BattleNet from "next-auth/providers/battlenet";
// var BnetStrategy = require('passport-bnet').Strategy;
 
// export const { handlers, auth, signIn, signOut } = NextAuth({
//   providers: [BattleNet({
//     clientId: process.env.AUTH_BATTLENET_CLIENT_ID,
//     clientSecret: process.env.AUTH_BATTLENET_CLIENT_SECRET,
//     issuer: process.env.AUTH_BATTLENET_ISSUER,
//     callbackURL: "https://localhost:3000/auth/bnet/callback",
//     region: "eu"
//   })],

// });


 
export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token }) {
      return token;
    },
    async session({ session, token }) {
      (session.user as any).id = token.sub; 
      return session;
    },
  },
});