'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { couriers, partnerLink } from '../../../lib/mock-data';

const badge = {
  Создан: 'bg-zinc-200 text-zinc-700',
  Принят: 'bg-green-100 text-green-700',
  'Приглашен в хаб': 'bg-yellow-100 text-yellow-800'
};

export default function LeadsPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 5;

  const filtered = useMemo(
    () => couriers.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) && (status === 'all' || c.status === status)),
    [query, status]
  );

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Лиды</h1>
        <div className="flex gap-2">
          <button
            className="btn-primary"
            onClick={async () => {
              await navigator.clipboard.writeText(partnerLink);
              toast.success('Ссылка скопирована');
            }}
          >
            Партнерская ссылка
          </button>
          <a href={partnerLink} target="_blank" rel="noreferrer" className="btn-secondary">Открыть ссылку</a>
        </div>
      </div>

      <div className="card space-y-3">
        <div className="grid gap-2 md:grid-cols-2">
          <input className="rounded-lg border p-2" placeholder="Поиск по ФИО" onChange={(e) => setQuery(e.target.value)} />
          <select className="rounded-lg border p-2" onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Все статусы</option>
            <option value="Создан">Создан</option>
            <option value="Принят">Принят</option>
            <option value="Приглашен в хаб">Приглашен в хаб</option>
          </select>
        </div>
        <div className="overflow-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2">ФИО</th><th>Город</th><th>Дата регистрации</th><th>Вознаграждение</th><th>Статус</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((c) => (
                <tr key={c.id} className="border-b hover:bg-zinc-50">
                  <td className="py-2">{c.name}</td><td>{c.city}</td><td>{c.createdAt}</td><td>{c.reward} ₽</td>
                  <td><span className={`rounded-full px-2 py-1 text-xs ${badge[c.status]}`}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary" onClick={() => setPage((p) => Math.max(1, p - 1))}>Назад</button>
          <span>Страница {page}</span>
          <button className="btn-secondary" onClick={() => setPage((p) => (p * perPage < filtered.length ? p + 1 : p))}>Вперед</button>
        </div>
      </div>
    </div>
  );
}
