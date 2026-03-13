'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { writeUser } from '../../../lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', login: '', password: '' });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-semibold">Регистрация рекрутера</h1>
        <div className="space-y-3">
          <input className="w-full rounded-lg border p-2" placeholder="ФИО" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="w-full rounded-lg border p-2" placeholder="Телефон или Email" onChange={(e) => setForm({ ...form, login: e.target.value })} />
          <input type="password" className="w-full rounded-lg border p-2" placeholder="Пароль" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button
            className="btn-primary w-full"
            onClick={() => {
              if (!form.name || !form.login || !form.password) {
                toast.error('Заполните все поля');
                return;
              }
              writeUser({ id: 1, name: form.name, role: 'recruiter', login: form.login });
              toast.success('Аккаунт создан');
              router.push('/dashboard/leads');
            }}
          >
            Зарегистрироваться
          </button>
        </div>
        <p className="mt-4 text-sm">
          Уже есть аккаунт? <Link className="text-blue-600" href="/login">Войти</Link>
        </p>
      </div>
    </div>
  );
}
