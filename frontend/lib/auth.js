export const readUser = () => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('demo_user');
  return raw ? JSON.parse(raw) : null;
};

export const writeUser = (payload) => {
  localStorage.setItem('demo_user', JSON.stringify(payload));
};

export const logout = () => {
  localStorage.removeItem('demo_user');
};
