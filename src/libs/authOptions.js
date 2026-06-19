import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Invalid email or password');
        }

        return data.user; // { name, email, photoURL, role, subscription, ... }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async signIn({ user, account }) {
      // For Google sign-in, find-or-create the user on our own backend
      // (default role "user" is enforced there, per the spec).
      if (account?.provider === 'google') {
        try {
          const res = await fetch(`${API_URL}/auth/google`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: user.name,
              email: user.email,
              photoURL: user.image,
            }),
          });
          const data = await res.json();
          if (!res.ok) return false;

          // Stash the backend user document so the jwt callback below can use it
          user.role = data.user.role;
          user.subscription = data.user.subscription;
          user.photoURL = data.user.photoURL;
        } catch (error) {
          console.error('Google sign-in backend sync failed:', error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      // Runs on initial sign-in (user is defined) and on every subsequent request.
      if (user) {
        token.email = user.email;
        token.name = user.name;
        token.picture = user.photoURL || user.image;
        token.role = user.role;
        token.subscription = user.subscription;

        // Mint our own backend-signed JWT so Express's verifyJWT middleware
        // can independently authorize every API call this user makes.
        try {
          const res = await fetch(`${API_URL}/auth/jwt`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email }),
          });
          const data = await res.json();
          token.accessToken = data.token;
          token.role = data.role;
          token.subscription = data.subscription;
        } catch (error) {
          console.error('Failed to mint backend JWT:', error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user.email = token.email;
      session.user.name = token.name;
      session.user.image = token.picture;
      session.user.role = token.role;
      session.user.subscription = token.subscription;
      session.accessToken = token.accessToken;
      return session;
    },
  },
};
