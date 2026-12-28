// Creates test accounts, categories and sample listings. Run once: npm run seed
import { readFileSync, existsSync } from 'node:fs';

for (const file of ['.env.local', '.env']) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}
const password = process.env.SEED_PASSWORD;
if (!process.env.MONGODB_URI || !password) throw new Error('Set MONGODB_URI and SEED_PASSWORD in .env.local');

const { auth } = await import('../src/lib/auth.js');
const { db, client } = await import('../src/lib/db.js');
const users = db.collection('users');

async function account(name, email, accountType, extra = {}) {
  if (!(await users.findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name, email, password, accountType, businessName: extra.businessName } });
  }
  await users.updateOne({ email }, { $set: extra });
  return users.findOne({ email });
}

await account('Site Admin', 'ahmedintekhab76@gmail.com', 'buy', { role: 'admin' });
await account('Demo Buyer', 'buyer@bechedaw.com', 'buy', { phone: '01700000001', address: 'Chattogram' });
const seller = await account('Demo Seller', 'seller@bechedaw.com', 'sell', { sellerStatus: 'approved', businessName: 'Haat Corner', phone: '01700000002' });
await db.collection('sellerApplications').updateMany({ userId: String(seller._id) }, { $set: { status: 'approved' } });

const categories = [['Electronics', 'phone'], ['Furniture', 'chair'], ['Vehicles', 'bicycle'], ['Books', 'books'], ['Fashion', 'jacket'], ['Home Appliances', 'fan']];
const ids = {};
for (const [name, art] of categories) {
  await db.collection('categories').updateOne(
    { name },
    { $setOnInsert: { name, description: `Pre-owned ${name.toLowerCase()}`, image: `/seed/${art}.svg`, isActive: true, createdAt: new Date() } },
    { upsert: true }
  );
  ids[name] = String((await db.collection('categories').findOne({ name }))._id);
}

const samples = [
  ['Used iPhone 11, 128GB', 'Electronics', 'phone', 28500, 'used', 'Dhaka'],
  ['Samsung Galaxy A52', 'Electronics', 'phone', 17500, 'like-new', 'Chattogram'],
  ['HP EliteBook laptop', 'Electronics', 'laptop', 32000, 'refurbished', 'Chattogram'],
  ['Core i5 study laptop', 'Electronics', 'laptop', 24000, 'used', 'Sylhet'],
  ['Wooden study chair', 'Furniture', 'chair', 1800, 'used', 'Chattogram'],
  ['Office revolving chair', 'Furniture', 'chair', 4200, 'like-new', 'Dhaka'],
  ['Phoenix bicycle', 'Vehicles', 'bicycle', 7500, 'used', 'Rajshahi'],
  ['Engineering book set', 'Books', 'books', 1200, 'used', 'Chattogram'],
  ['Winter leather jacket', 'Fashion', 'jacket', 2600, 'like-new', 'Khulna'],
  ['Walton table fan', 'Home Appliances', 'fan', 1500, 'used', 'Chattogram'],
  ['BSc mathematics books', 'Books', 'books', 650, 'used', 'Dhaka'],
];
for (const [i, [title, category, art, price, condition, location]] of samples.entries()) {
  const createdAt = new Date(Date.now() - i * 3600000);
  await db.collection('listings').updateOne(
    { title, sellerId: String(seller._id) },
    {
      $setOnInsert: {
        title, price, condition, location, categoryId: ids[category], sellerId: String(seller._id),
        description: `${title} in ${condition} condition. Everything works well. You are welcome to check it before receiving.`,
        images: [`/seed/${art}.svg`], status: 'active', isFeatured: i % 3 === 0, views: 40 - i * 3, createdAt, updatedAt: createdAt,
      },
    },
    { upsert: true }
  );
}
console.log('Seed finished. Accounts: admin@, buyer@, seller@bechedaw.com');
await client.close();
