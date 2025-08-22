export const auth = {
  isAuthenticated: () => !!localStorage.getItem('token'),
  logout: () => localStorage.removeItem('token'),
};

