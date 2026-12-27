// MongoDB connection used by BetterAuth on the frontend server
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';

export const client = globalThis.mongoClient || new MongoClient(uri);
globalThis.mongoClient = client;

export const db = client.db(process.env.DB_NAME || 'bechedaw');
