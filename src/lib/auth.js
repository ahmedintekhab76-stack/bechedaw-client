// BetterAuth server settings
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { createAuthMiddleware, APIError } from 'better-auth/api';
import { jwt } from 'better-auth/plugins';
import { ObjectId } from 'mongodb';
import { db } from './db.js';

const googleReady = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET;
const hidden = (type = 'string', extra = {}) => ({ type, required: false, input: false, ...extra });

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: googleReady
    ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } }
    : {},
  user: {
    modelName: 'users',
    additionalFields: {
      // The visitor may only choose "buy" or "sell". Role is decided by the server
      accountType: { type: 'string', required: false, input: true },
      businessName: { type: 'string', required: false, input: true },
      role: hidden('string', { defaultValue: 'user' }),
      sellerStatus: hidden(),
      businessDescription: hidden(),
      phone: hidden(),
      address: hidden(),
      isBanned: hidden('boolean', { defaultValue: false }),
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== '/sign-up/email') return;
      const password = ctx.body?.password || '';
      if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
        throw new APIError('BAD_REQUEST', { message: 'Password needs 6+ characters with an uppercase and a lowercase letter' });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const sell = user.accountType === 'sell';
          return { data: { ...user, role: sell ? 'seller' : 'user', sellerStatus: sell ? 'pending' : null, isBanned: false, wishlist: [] } };
        },
        // A new seller also gets an application for the admin to review
        after: async (user) => {
          if (user.role !== 'seller') return;
          await db.collection('sellerApplications').insertOne({
            userId: String(user.id),
            businessName: user.businessName || user.name,
            businessDescription: 'Registered as a seller',
            status: 'pending',
            createdAt: new Date(),
          });
        },
      },
    },
    session: {
      create: {
        before: async (session) => {
          const user = await db.collection('users').findOne({ _id: new ObjectId(String(session.userId)) });
          if (user?.isBanned) throw new APIError('FORBIDDEN', { message: 'Your account has been banned' });
          return { data: session };
        },
      },
    },
  },
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ role: user.role }), expirationTime: '15m' } })],
});
