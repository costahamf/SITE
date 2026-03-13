'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function PayoutsPage() {
  const [showForm, setShowForm] = useState(false);
  const [rows, setRows] = useState([{ date: '2025-02-10', amount: 10000, status: 'На проверке' }]);
  const [form, setForm] = useState({ amount: '', method: 'card', comment: '' });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Выплаты</h1>
      <div className="card flex items-center justify-between">
        <div><p className="text-sm text-zinc-500">Текущий доход</p><p className="text-2xl font-bold">25 400 ₽</p></div>
        <button className="btn-primary" onClick={() => setShowForm((v) => !v)}>Создать заявку на выплату</button>
      </div>
      {showForm && (
        <div className="card grid gap-2 md:grid-cols-3">
          <input className="rounded-lg border p-2" placeholder="Сумма выплаты" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
          <select className="rounded-lg border p-2" onChange={(e) => setForm({ ...form, method: e.target.value })}><option value="card">Карта</option><option value="account">Счет</option></select>
          <input className="rounded-lg border p-2" placeholder="Комментарий" onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          <button className="btn-primary md:col-span-3" onClick={() => { setRows([{ date: new Date().toISOString().slice(0,10), amount: Number(form.amount || 0), status: 'На проверке' }, ...rows]); toast.success('Заявка отправлена'); setShowForm(false); }}>Отправить заявку</button>
        </div>
      )}
      <div className="card overflow-auto">
        <table className="w-full text-sm"><thead><tr className="border-b"><th className="py-2">Дата</th><th>Сумма</th><th>Статус</th></tr></thead><tbody>{rows.map((r, idx) => <tr key={idx} className="border-b"><td className="py-2">{r.date}</td><td>{r.amount} ₽</td><td>{r.status}</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}
