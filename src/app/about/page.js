import { Reveal } from '@/components/effects';
import { Title } from '@/components/ui';

const POINTS = [
  ['The problem', 'Buying second-hand through social media groups is messy. Sellers are unknown, search is poor and manual money transfer is risky.'],
  ['Our answer', 'One organised marketplace with approved sellers, checked listings, online payment and reviews from real buyers.'],
  ['Our promise', 'Useful things should find a second owner instead of gathering dust. That saves money and reduces waste.'],
];

export default function About() {
  return (
    <div className="wrap max-w-3xl py-12">
      <Title sub="Community buy and sell marketplace for pre-owned goods">About Bechedaw.com</Title>
      <div className="space-y-4">
        {POINTS.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.1} className="panel"><h2 className="text-xl font-bold text-primary">{title}</h2><p className="mt-2">{text}</p></Reveal>
        ))}
      </div>
    </div>
  );
}
