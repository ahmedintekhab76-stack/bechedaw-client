'use client';
import { send } from '@/lib/api';

export default function ReviewForm({ orderId, done }) {
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    send('/reviews', 'POST', { orderId, rating: Number(form.get('rating')), comment: form.get('comment') }, done);
  }
  return (
    <form onSubmit={submit} className="panel space-y-3">
      <h2 className="font-bold">Leave a Review</h2>
      <div className="rating">
        {[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" name="rating" value={n} defaultChecked={n === 5} aria-label={`${n} star`} className="mask mask-star-2 bg-accent" />)}
      </div>
      <textarea name="comment" required minLength={5} maxLength={500} placeholder="How was the product?" aria-label="Comment" className="textarea w-full" />
      <button className="btn btn-primary">Submit review</button>
    </form>
  );
}
