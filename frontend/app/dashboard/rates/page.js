'use client';

import { useMemo, useState } from 'react';
import { cityRates } from '../../../lib/mock-data';

export default function RatesPage() {
  const [query, setQuery] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const rows = useMemo(() => {
    return [...cityRates]
      .filter((r) => r.city.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (sortAsc ? a.rate - b.rate : b.rate - a.rate));
  }, [query, sortAsc]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Ставки по городам</h1>
      <div className="card space-y-3">
        <div className="flex flex-wrap gap-2">
          <input className="rounded-lg border p-2" placeholder="Поиск по городу" onChange={(e) => setQuery(e.target.value)} />
          <button className="btn-secondary" onClick={() => setSortAsc((v) => !v)}>Сортировка по ставке {sortAsc ? '↑' : '↓'}</button>
        </div>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b"><th className="py-2">Город</th><th>Дата начала</th><th>Дата окончания</th><th>Ставка</th><th>Макс. доход</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b hover:bg-zinc-50"><td className="py-2">{r.city}</td><td>{r.start}</td><td>{r.end}</td><td>{r.rate} ₽</td><td>{r.maxIncome} ₽</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
