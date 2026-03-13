export const ROLES = ['recruiter', 'moderator', 'admin'];

export const partnerLink =
  'https://reg.eda.yandex.ru/?advertisement_campaign=forms_for_agents&user_invite_code=f570ca2872604481884bbe72291d8ec5&utm_content=blank';

export const couriers = [
  { id: 1, name: 'Иван Кузнецов', city: 'Москва', createdAt: '2025-01-12', reward: 1500, status: 'Создан', recruiterId: 1 },
  { id: 2, name: 'Павел Смирнов', city: 'Казань', createdAt: '2025-02-04', reward: 3000, status: 'Принят', recruiterId: 1 },
  { id: 3, name: 'Алина Белова', city: 'Сочи', createdAt: '2025-02-10', reward: 4300, status: 'Приглашен в хаб', recruiterId: 2 }
];

export const cityRates = [
  { id: 1, city: 'Москва', start: '2025-01-01', end: '2025-12-31', rate: 350, maxIncome: 15000 },
  { id: 2, city: 'Санкт-Петербург', start: '2025-01-01', end: '2025-12-31', rate: 320, maxIncome: 13000 },
  { id: 3, city: 'Казань', start: '2025-01-01', end: '2025-12-31', rate: 280, maxIncome: 11000 }
];
