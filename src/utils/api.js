// API utility functions for movie data
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:2005/api';

const fetchAPI = async (endpoint, params = {}) => {
  const url = new URL(`${API_URL}${endpoint}`);
  Object.entries(params).forEach(([key, val]) => url.searchParams.append(key, val));
  const res = await fetch(url);
  if (!res.ok) throw new Error('API request failed');
  return res.json();
};

export const movieAPI = {
  searchMovies: (query) => fetchAPI('/movies/search', { query }),
  getPopular: () => fetchAPI('/movies/popular'),
  getDetails: (id) => fetchAPI(`/movies/details/${id}`),
  getTrending: () => fetchAPI('/enhanced/trending'),
  getTopRated: () => fetchAPI('/enhanced/top-rated'),
  getNowPlaying: () => fetchAPI('/enhanced/now-playing')
};
