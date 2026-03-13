'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { writeUser } from '../../../lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ login: '', password: '', role: 'recruiter' });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-semibold">Вход</h1>
        <div className="space-y-3">
          <input className="w-full rounded-lg border p-2" placeholder="Телефон или Email" onChange={(e) => setForm({ ...form, login: e.target.value })} />
          <input type="password" className="w-full rounded-lg border p-2" placeholder="Пароль" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <select className="w-full rounded-lg border p-2" onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="recruiter">Рекрутер</option>
            <option value="moderator">Модератор</option>
            <option value="admin">Админ</option>
          </select>
          <button
            className="btn-primary w-full"
            onClick={() => {
              if (!form.login || !form.password) {
                toast.error('Введите логин и пароль');
                return;
              }
              writeUser({ id: 1, name: 'Демо пользователь', role: form.role, login: form.login });
              router.push('/dashboard/leads');
            }}
          >
            Войти
          </button>
        </div>
        <p className="mt-4 text-sm">
          Нет аккаунта? <Link className="text-blue-600" href="/register">Регистрация</Link>
        </p>
      </div>
    </div>
  );
}
