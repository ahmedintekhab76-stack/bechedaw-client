'use client';
// Detail page behind every "How it works" and "Why choose us" card
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, BadgeCheck, Bot, CreditCard, MessageSquareHeart, PackageCheck, ShieldCheck, Tags, UserPlus } from 'lucide-react';
import { Magnetic, Reveal } from '@/components/effects';

const GUIDES = {
  account: { icon: UserPlus, title: 'Create your account', intro: 'Join in a minute as a buyer or a seller.', action: ['/register', 'Create account'],
    points: [['Choose Buy or Sell', 'Buyers can shop immediately. Sellers wait for admin approval.'], ['Safe password', 'At least 6 characters with a capital and a small letter.'], ['Google login', 'When it is turned on, you can also continue with your Google account.']] },
  browse: { icon: Tags, title: 'List or browse', intro: 'Find what you need or post what you no longer use.', action: ['/listings', 'Browse products'],
    points: [['Smart search', 'Search by word, category, price, condition and location.'], ['Post an item', 'Approved sellers add photos, price and description.'], ['Wishlist', 'Save items and get a notification when the price drops.']] },
  payment: { icon: CreditCard, title: 'Pay securely', intro: 'Card payment through Stripe.', action: ['/listings', 'Find something to buy'],
    points: [['Press Buy Now', 'Confirm your name, phone and address.'], ['Pay on Stripe', 'Your card number never reaches our server.'], ['Verified order', 'Our server asks Stripe before marking the order paid.']] },
  review: { icon: PackageCheck, title: 'Receive and review', intro: 'Get your item and share your experience.', action: ['/dashboard', 'My orders'],
    points: [['Track the order', 'Confirmed, shipped and delivered are shown as steps.'], ['Mark as delivered', 'Do this after the item reaches you.'], ['Leave one review', 'Rate the seller from 1 to 5 stars.']] },
  'verified-sellers': { icon: BadgeCheck, title: 'Verified sellers', intro: 'Nobody can sell without admin approval.', action: ['/become-seller', 'Become a seller'],
    points: [['Application', 'The seller gives business details and a document.'], ['Admin check', 'The admin approves or rejects it.'], ['Suspension', 'A seller who breaks rules can be suspended.']] },
  'moderated-listings': { icon: ShieldCheck, title: 'Moderated listings', intro: 'Every post is checked before it becomes public.', action: ['/listings', 'See approved products'],
    points: [['Pending first', 'A new or edited listing stays hidden until reviewed.'], ['Approve or reject', 'The seller gets a notification of the decision.'], ['Remove', 'Unsuitable items are removed.']] },
  'secure-payments': { icon: CreditCard, title: 'Secure payments', intro: 'Money is checked on the server, not in the browser.', action: ['/terms', 'Read the terms'],
    points: [['Price from database', 'The amount cannot be changed from the browser.'], ['No double payment', 'One order can be paid only once.'], ['Refunds', 'A paid order can be cancelled before it is shipped.']] },
  'community-reviews': { icon: MessageSquareHeart, title: 'Community reviews', intro: 'Only real buyers can write reviews.', action: ['/listings', 'Check seller ratings'],
    points: [['After delivery', 'The review form opens when the order is delivered.'], ['Once per order', 'Repeat reviews are blocked.'], ['Moderation', 'Abusive reviews can be removed by the admin.']] },
  'ai-assistant': { icon: Bot, title: 'AI shopping assistant', intro: 'Describe what you want in your own words.', chat: true,
    points: [['Ask naturally', 'For example: used phone under 30000 in Dhaka.'], ['Real products only', 'It recommends items that exist on this site.'], ['Questions', 'Ask about payment, selling or reviews.']] },
};

export default function Guide() {
  const { slug } = useParams();
  const guide = GUIDES[slug];
  if (!guide) return <div className="wrap py-20 text-center"><h1 className="text-3xl font-extrabold">Page not found</h1><Link href="/" className="btn btn-primary mt-4">Go home</Link></div>;
  const Icon = guide.icon;
  return (
    <div className="wrap max-w-4xl py-12">
      <Link href="/" className="btn btn-ghost btn-sm mb-6"><ArrowLeft size={15} /> Home</Link>
      <Reveal className="text-center">
        <span className="float mx-auto grid size-20 place-items-center rounded-3xl bg-primary text-primary-content shadow-2xl"><Icon size={38} /></span>
        <h1 className="gradient-text mt-6 text-4xl font-extrabold sm:text-5xl">{guide.title}</h1>
        <p className="mt-3 text-lg opacity-75">{guide.intro}</p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {guide.points.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.12} className="h-full">
            <div className="panel glow-card h-full">
              <span className="price-tag">{i + 1}</span>
              <h2 className="mt-3 text-lg font-bold">{title}</h2>
              <p className="mt-1 text-sm opacity-75">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Magnetic>
          {guide.chat
            ? <button type="button" className="btn btn-primary btn-lg rounded-full" onClick={() => window.dispatchEvent(new Event('open-assistant'))}>Open the assistant <Bot size={18} /></button>
            : <Link href={guide.action[0]} className="btn btn-primary btn-lg rounded-full">{guide.action[1]} <ArrowRight size={18} /></Link>}
        </Magnetic>
      </div>
    </div>
  );
}
