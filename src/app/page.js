'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, BadgeCheck, Bot, CreditCard, MessageSquareHeart, ShieldCheck, Star, UserPlus, PackageCheck, Tags } from 'lucide-react';
import { useApi } from '@/lib/api';
import { Magnetic, Reveal, Tilt } from '@/components/effects';
import { CardSkeletons, Empty, ErrorBox } from '@/components/ui';
import ListingCard from '@/components/ListingCard';
import Photo from '@/components/Photo';

const STEPS = [
  [UserPlus, 'Create your account', 'Join as a Buyer or a Seller.'],
  [Tags, 'List or browse', 'Post your item or search what you need.'],
  [CreditCard, 'Pay securely', 'Complete the transaction online.'],
  [PackageCheck, 'Receive and review', 'Get the product and rate the seller.'],
];
const WHY = [
  [BadgeCheck, 'Verified Sellers', 'Admin approves every seller.'],
  [ShieldCheck, 'Moderated Listings', 'Every post is checked first.'],
  [CreditCard, 'Secure Payments', 'Paid through Stripe and verified on our server.'],
  [MessageSquareHeart, 'Community Reviews', 'Only real buyers can review.'],
  [Bot, 'AI Shopping Assistant', 'Describe it and let the assistant find it.'],
];
const HERO = [['hero-1', 'phone', 'Phones', 'top-0 left-4'], ['hero-2', 'bicycle', 'Bicycles', 'top-16 right-0'], ['hero-3', 'chair', 'Furniture', 'bottom-0 left-16']];
const SLUGS = ['account', 'browse', 'payment', 'review'];
const WHY_SLUGS = ['verified-sellers', 'moderated-listings', 'secure-payments', 'community-reviews', 'ai-assistant'];
const COUNTERS = [[BadgeCheck, 'Verified sellers only'], [ShieldCheck, 'Every post checked'], [CreditCard, 'Server verified payment'], [MessageSquareHeart, 'Real buyer reviews']];

// A row of products for one sort order
function Shelf({ title, path, more }) {
  const state = useApi(path, { auth: false });
  if (!state.data?.items.length) return null;
  return (
    <section className="wrap py-10">
      <Reveal className="mb-8 flex items-end justify-between">
        <h2 className="gradient-text text-3xl font-extrabold">{title}</h2>
        <Link href={more} className="btn btn-outline btn-sm rounded-full">See more <ArrowRight size={15} /></Link>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {state.data.items.map((item, i) => <Reveal key={item._id} delay={(i % 4) * 0.08}><ListingCard item={item} /></Reveal>)}
      </div>
    </section>
  );
}

function Featured() {
  const featured = useApi('/listings?featured=true&limit=4', { auth: false });
  return (
    <section className="wrap py-16">
      <Reveal className="mb-8 flex items-end justify-between">
        <h2 className="text-3xl font-extrabold">Featured listings</h2>
        <Link href="/listings" className="link link-primary">See all</Link>
      </Reveal>
      {featured.loading && <CardSkeletons />}
      {featured.error && <ErrorBox message={featured.error} />}
      {featured.data && !featured.data.items.length && <Empty title="No featured listings yet" text="Please check back soon." />}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.data?.items.map((item, i) => <Reveal key={item._id} delay={i * 0.08}><ListingCard item={item} /></Reveal>)}
      </div>
    </section>
  );
}

export default function Home() {
  const categories = useApi('/categories', { auth: false });
  const reviews = useApi('/reviews/latest', { auth: false });
  const names = categories.data?.map((c) => c.name) || [];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="price-tag text-sm">পুরনো জিনিস, নতুন মালিক</span>
            <h1 className="mt-5 text-4xl leading-tight font-extrabold sm:text-6xl">
              Don&apos;t let it gather dust. <span className="gradient-text">Beche daw!</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg opacity-75">Buy and sell pre-owned phones, furniture, books and more with verified people in your community.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Magnetic><Link href="/become-seller" className="btn btn-primary btn-lg rounded-full">Start Selling <ArrowRight size={18} /></Link></Magnetic>
              <Magnetic><Link href="/listings" className="btn btn-outline btn-lg rounded-full">Explore Listings</Link></Magnetic>
            </div>
          </motion.div>
          <div className="relative mx-auto h-96 w-full max-w-md">
            {HERO.map(([photo, art, label, spot], i) => (
              <div key={photo} className={`absolute ${spot} float`} style={{ animationDelay: `${i * -2}s` }}>
                <Tilt>
                  <Link href="/listings" className="glow-card block w-48 rounded-box border border-base-300 bg-base-100 p-2 shadow-2xl sm:w-60">
                    <Photo name={photo} fallback={`/seed/${art}.svg`} alt={`Pre-owned ${label}`} className="aspect-[4/3] w-full rounded-xl object-cover" />
                    <span className="mt-2 flex items-center justify-between px-1 font-bold">{label}<ArrowRight size={16} /></span>
                  </Link>
                </Tilt>
              </div>
            ))}
          </div>
        </div>
      </section>

      {names.length > 0 && (
        <div className="-rotate-1 overflow-hidden bg-accent py-3 font-display font-bold text-accent-content">
          <div className="marquee">
            {[...names, ...names, ...names, ...names].map((name, i) => <span key={i} className="px-6 whitespace-nowrap">✦ {name}</span>)}
          </div>
        </div>
      )}

      <section className="wrap grid grid-cols-2 gap-4 pt-12 lg:grid-cols-4">
        {COUNTERS.map(([Icon, label], i) => (
          <Reveal key={label} delay={i * 0.08} className="panel glow-card flex items-center gap-3">
            <Icon className="shrink-0 text-primary" /><span className="text-sm font-bold">{label}</span>
          </Reveal>
        ))}
      </section>

      <Featured />
      <Shelf title="Just arrived" path="/listings?limit=8" more="/listings" />
      <Shelf title="Most loved right now" path="/listings?sort=popular&limit=4" more="/listings?sort=popular" />
      <Shelf title="Budget friendly finds" path="/listings?sort=price-low&limit=4" more="/listings?sort=price-low" />

      <section className="bg-base-200 py-16">
        <div className="wrap">
          <h2 className="mb-8 text-center text-3xl font-extrabold">How Bechedaw.com works</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([Icon, title, text], i) => (
              <li key={title}>
                <Reveal delay={i * 0.1} className="h-full">
                  <Link href={`/guide/${SLUGS[i]}`} className="panel glow-card block h-full text-center">
                  <span className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl bg-primary text-primary-content"><Icon /></span>
                  <h3 className="font-bold">{i + 1}. {title}</h3>
                  <p className="mt-1 text-sm opacity-70">{text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-secondary">Learn more <ArrowRight size={14} /></span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className="mb-8 text-3xl font-extrabold">Popular categories</h2>
        {categories.loading && <CardSkeletons count={4} />}
        {categories.error && <ErrorBox message={categories.error} />}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.data?.slice(0, 12).map((c) => (
            <Tilt key={c._id}>
              <Link href={`/listings?category=${c._id}`} className="panel block h-full p-3 text-center hover:border-primary">
                <img src={c.image} alt={c.name} className="aspect-square w-full rounded-xl object-cover" />
                <p className="mt-2 font-bold">{c.name}</p>
                <p className="text-xs opacity-60">{c.count} items</p>
              </Link>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="wrap py-8">
        <h2 className="mb-8 text-3xl font-extrabold">Why choose Bechedaw.com?</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i * 0.07} className="h-full">
              <Link href={`/guide/${WHY_SLUGS[i]}`} className="panel glow-card block h-full">
                <Icon className="mb-3 text-secondary" size={30} />
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm opacity-70">{text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-secondary">Explore <ArrowRight size={14} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {reviews.data?.length > 0 && (
        <section className="wrap py-12">
          <h2 className="mb-8 text-3xl font-extrabold">What buyers say</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.data.map((r) => (
              <Reveal key={r._id} className="panel">
                <p className="flex text-accent">{Array.from({ length: r.rating }, (_, i) => <Star key={i} size={16} fill="currentColor" />)}</p>
                <p className="my-3">{r.comment}</p>
                <p className="text-sm font-bold">{r.reviewerName}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="wrap py-10">
        <Reveal className="rounded-box bg-primary px-6 py-14 text-center text-primary-content">
          <h2 className="text-3xl font-extrabold">Got something you no longer use?</h2>
          <p className="my-3 opacity-90">Turn it into money and help someone nearby.</p>
          <Magnetic><Link href="/become-seller" className="btn btn-accent btn-lg rounded-full">Start selling today</Link></Magnetic>
        </Reveal>
      </section>
    </>
  );
}
