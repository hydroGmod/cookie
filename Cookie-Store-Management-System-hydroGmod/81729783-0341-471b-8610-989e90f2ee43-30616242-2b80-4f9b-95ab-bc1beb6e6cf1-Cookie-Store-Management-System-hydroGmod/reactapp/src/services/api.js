import axios from 'axios';

const API_BASE_URL = '/api/cookies';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const addCookie = (cookie) => api.post('/addCookie', cookie);
export const getAllCookies = () => api.get('/allCookies');
export const getCookiesByFlavor = (flavor) => api.get(`/byFlavor?flavor=${flavor}`);
export const getCookiesSortedByPrice = () => api.get('/sortedByPrice');
export const deleteCookie = (id) => api.delete(`/${id}`);