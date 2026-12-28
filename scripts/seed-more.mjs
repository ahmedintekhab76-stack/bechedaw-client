// Adds more categories and products, and attaches your photos from public/photos
// Safe to run many times: npm run seed:more
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { CATEGORIES, ITEMS, slugOf } from './catalog.mjs';

for (const file of ['.env.local', '.env']) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}
if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in .env.local');

const { db, client } = await import('../src/lib/db.js');
const files = existsSync('public/photos') ? readdirSync('public/photos') : [];
const photo = (name) => {
  const found = files.find((f) => new RegExp(`^${name}\\.(jpe?g|png|webp)$`, 'i').test(f));
  return found ? `/photos/${found}` : null;
};

const seller = await db.collection('users').findOne({ email: 'seller@bechedaw.com' });
if (!seller) throw new Error('Run "npm run seed" first');

const ids = {};
for (const [name, art] of CATEGORIES) {
  const image = photo(slugOf(name));
  await db.collection('categories').updateOne(
    { name },
    {
      $setOnInsert: { name, description: `Pre-owned ${name.toLowerCase()}`, isActive: true, createdAt: new Date(), ...(!image && { image: `/seed/${art}.svg` }) },
      ...(image && { $set: { image } }),
    },
    { upsert: true }
  );
  ids[name] = String((await db.collection('categories').findOne({ name }))._id);
}

let withPhoto = 0;
for (const [i, [slug, title, category, price, condition, location, description]] of ITEMS.entries()) {
  const images = [photo(slug), photo(`${slug}-2`), photo(`${slug}-3`)].filter(Boolean);
  if (images.length) withPhoto++;
  const art = CATEGORIES.find(([name]) => name === category)[1];
  const createdAt = new Date(Date.now() - i * 5400000);
  await db.collection('listings').updateOne(
    { title, sellerId: String(seller._id) },
    {
      $setOnInsert: {
        title, price, condition, location, sellerId: String(seller._id), status: 'active',
        isFeatured: i % 6 === 0, views: (i * 37) % 90, createdAt, updatedAt: createdAt,
        ...(!images.length && { images: [`/seed/${art}.svg`] }),
      },
      $set: { description, categoryId: ids[category], ...(images.length && { images }) },
    },
    { upsert: true }
  );
}
console.log(`Done: ${CATEGORIES.length} categories, ${ITEMS.length} products (${withPhoto} with your photos).`);
const missing = ITEMS.filter(([slug]) => !photo(slug)).map(([slug]) => slug);
if (missing.length) console.log('Photos still missing:', missing.join(', '));
await client.close();
