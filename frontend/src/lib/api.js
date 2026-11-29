import axios from 'axios';

// One configured client for the whole app.
// withCredentials makes the browser send our httpOnly login cookie.
const api = axios.create({ baseURL: '/api', withCredentials: true });

// Turns any failed request into a friendly message
export const getErrorMessage = (err, fallback = 'Something went wrong. Please try again.') => {
  const status = err?.response?.status;
  if (err?.response?.data?.message) return err.response.data.message;
  if ([502, 503, 504].includes(status)) return 'The server is waking up or took too long. Please try again in a moment.';
  if (err?.request && !err?.response) return 'Cannot reach the server. Please check your connection.';
  return fallback;
};

export default api;