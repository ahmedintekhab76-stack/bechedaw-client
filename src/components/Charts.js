'use client';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CountUp, Reveal, Tilt } from './effects';

const COLORS = ['#3b2fb5', '#ff5a36', '#ffb703', '#15803d', '#0ea5e9', '#a855f7'];

export function Stats({ items }) {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map(([label, value, format], i) => (
        <Tilt key={label}>
          <div className="panel h-full border-t-4" style={{ borderTopColor: COLORS[i % COLORS.length] }}>
            <p className="text-sm opacity-70">{label}</p>
            <p className="font-display text-3xl font-extrabold"><CountUp value={value} format={format} /></p>
          </div>
        </Tilt>
      ))}
    </div>
  );
}

export function Chart({ title, data, type = 'bar', x = 'name', keys = ['value'] }) {
  return (
    <Reveal className="panel">
      <h2 className="mb-3 font-bold">{title}</h2>
      {!data?.length ? <p className="py-16 text-center opacity-60">No data yet</p> : (
        <ResponsiveContainer width="100%" height={240}>
          {type === 'pie' ? (
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85}>{data.map((row, i) => <Cell key={row.name} fill={COLORS[i % COLORS.length]} />)}</Pie>
              <Tooltip /><Legend />
            </PieChart>
          ) : type === 'line' ? (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} /><XAxis dataKey={x} fontSize={12} /><YAxis fontSize={12} /><Tooltip /><Legend />
              {keys.map((key, i) => <Line key={key} dataKey={key} stroke={COLORS[i]} strokeWidth={3} />)}
            </LineChart>
          ) : (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} /><XAxis dataKey={x} fontSize={12} /><YAxis fontSize={12} allowDecimals={false} /><Tooltip /><Legend />
              {keys.map((key, i) => <Bar key={key} dataKey={key} fill={COLORS[i]} radius={[8, 8, 0, 0]} />)}
            </BarChart>
          )}
        </ResponsiveContainer>
      )}
    </Reveal>
  );
}
