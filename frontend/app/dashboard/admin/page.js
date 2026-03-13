'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { readUser } from '../../../lib/auth';

export default function AdminPage() {
  const [role, setRole] = useState('recruiter');

  useEffect(() => {
    const user = readUser();
    if (user) setRole(user.role);
  }, []);

  if (!['admin', 'moderator'].includes(role)) {
    return <div className="card">Недостаточно прав для просмотра раздела.</div>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Админ-панель</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <h2 className="mb-2 font-semibold">1. Заявки на вывод</h2>
          <table className="w-full text-sm"><thead><tr><th>ID</th><th>Рекрутер</th><th>Дата</th><th>Сумма</th><th>Статус</th><th></th></tr></thead><tbody><tr><td>101</td><td>Иван Петров</td><td>2025-02-01</td><td>15000 ₽</td><td>Ожидает</td><td><button className="btn-secondary text-xs" onClick={() => toast.success('Подтверждено')}>Подтвердить</button></td></tr></tbody></table>
        </section>
        <section className="card">
          <h2 className="mb-2 font-semibold">2. Изменить ставки по городам</h2>
          <p className="mb-2 text-sm text-zinc-600">Добавление и редактирование ставок.</p>
          <button className="btn-primary" onClick={() => toast.success('Ставка обновлена')}>Сохранить изменения</button>
        </section>
        <section className="card">
          <h2 className="mb-2 font-semibold">3. Список всех рекрутеров</h2>
          <table className="w-full text-sm"><thead><tr><th>ID</th><th>ФИО</th><th>Телефон</th><th>Email</th><th>Курьеров</th></tr></thead><tbody><tr><td>1</td><td>Иван Петров</td><td>+79990001122</td><td>ivan@mail.ru</td><td>14</td></tr></tbody></table>
        </section>
        <section className="card">
          <h2 className="mb-2 font-semibold">4. Админы и модераторы</h2>
          <table className="w-full text-sm"><thead><tr><th>ID</th><th>ФИО</th><th>Email</th><th>Роль</th></tr></thead><tbody><tr><td>1</td><td>Мария Соколова</td><td>admin@mail.ru</td><td>admin</td></tr><tr><td>2</td><td>Олег Яковлев</td><td>mod@mail.ru</td><td>moderator</td></tr></tbody></table>
          {role === 'admin' ? <button className="btn-secondary mt-2">Добавить модератора</button> : <p className="mt-2 text-xs text-zinc-500">Модератор не может управлять администраторами.</p>}
        </section>
      </div>
    </div>
  );
}
