'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { Bell, LifeBuoy, LogOut, Settings, Users } from 'lucide-react';
import clsx from 'clsx';
import { logout, readUser } from '../lib/auth';

const items = [
  { href: '/dashboard/leads', label: 'Лиды', roles: ['recruiter', 'moderator', 'admin'] },
  { href: '/dashboard/rates', label: 'Ставки по городам', roles: ['recruiter', 'moderator', 'admin'] },
  { href: '/dashboard/payouts', label: 'Выплаты', roles: ['recruiter', 'moderator', 'admin'] },
  { href: '/dashboard/admin', label: 'Админ-панель', roles: ['moderator', 'admin'] }
];

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const current = readUser();
    if (!current) {
      router.push('/login');
      return;
    }
    setUser(current);
  }, [router]);

  const menuItems = useMemo(
    () => items.filter((item) => user && item.roles.includes(user.role)),
    [user]
  );

  if (!user) return null;

  return (
    <div className="min-h-screen md:grid md:grid-cols-[250px_1fr]">
      <aside className="bg-brand-black p-4 text-white">
        <div className="mb-6 flex items-center gap-2 text-lg font-bold">
          <Users size={20} /> Recruiter Hub
        </div>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'block rounded-lg px-3 py-2 transition hover:bg-zinc-800',
                pathname === item.href && 'bg-brand-yellow text-brand-black'
              )}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://t.me/YaEdaRekrut_bot"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg px-3 py-2 transition hover:bg-zinc-800"
          >
            <LifeBuoy size={16} /> Поддержка
          </a>
        </nav>
      </aside>
      <main>
        <header className="flex items-center justify-between border-b bg-white px-4 py-3">
          <div className="font-medium">Здравствуйте, {user.name}</div>
          <div className="flex items-center gap-3">
            <button className="rounded-lg p-2 transition hover:bg-zinc-100"><Bell size={18} /></button>
            <button className="rounded-lg p-2 transition hover:bg-zinc-100"><Settings size={18} /></button>
            <button
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className="rounded-lg p-2 transition hover:bg-zinc-100"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="p-4">{children}</div>
      </main>
    </div>
  );
}
