const API_BASE = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'a7051d32351cee4b3d15188e46b50c08';

function withKey(url) {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}api_key=${API_KEY}`;
}

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function getTrendingMovies(period = 'week') {
  return getJson(withKey(`${API_BASE}/trending/movie/${period}`));
}

export async function getTrendingTV(period = 'week') {
  return getJson(withKey(`${API_BASE}/trending/tv/${period}`));
}

export async function getTrendingAll(period = 'week') {
  return getJson(withKey(`${API_BASE}/trending/all/${period}`));
}
