const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export const storage = {
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  removeToken: () => localStorage.removeItem(TOKEN_KEY),

  setUser: (user: unknown) => localStorage.setItem(USER_KEY, JSON.stringify(user)),
  getUser: <T = any>(): T | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? (JSON.parse(data) as T) : null;
  },
  removeUser: () => localStorage.removeItem(USER_KEY),

  clearAll: () => localStorage.clear(),
};
