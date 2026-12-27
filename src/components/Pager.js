export default function Pager({ page, pages, onChange }) {
  if (!pages || pages < 2) return null;
  return (
    <div className="join mt-4 flex justify-center">
      {Array.from({ length: pages }, (_, i) => (
        <button key={i} type="button" className={`btn btn-sm join-item ${page === i + 1 ? 'btn-primary' : ''}`} onClick={() => onChange(i + 1)}>{i + 1}</button>
      ))}
    </div>
  );
}
