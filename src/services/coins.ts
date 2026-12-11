import type { Coin, Currency } from '../types';
const API = 'https://api.coingecko.com/api/v3';
type SearchResponse = { coins?: Array<{ id: string }> };
async function readJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`No se puede consultar CoinGecks (HTTP ${response.status}).`);
  return response.json() as Promise<T>;
}
export async function searchCoins(query: string, currency: Currency, signal?: AbortSignal): Promise<Coin[]> {
  const found = await readJson<SearchResponse>(`${API}/search?query=${encodeURIComponent(query.trim())}`, signal);
  const ids = (found.coins ?? []).slice(0, 10).map((coin) => coin.id);
  if (!ids.length) return [];
  const params = new URLSearchParams({ vs_currency: currency, ids: ids.join(','), order: 'market_cap_desc', per_page: '10', page: '1', sparkline: 'false' });
  const data: unknown = await readJson(`${API}/coins/markets?${params}`, signal);
  if (!Array.isArray(data)) throw new Error('La respuesta de la API no tiene el formato esperado.');
  return data as Coin[];
}
export async function fetchCoinById(id: string, signal?: AbortSignal): Promise<Coin | null> {
  const params = new URLSearchParams({ vs_currency: 'usd', ids: id, sparkline: 'false' });
  const data: unknown = await readJson(`${API}/coins/markets?${params}`, signal);
  if (!Array.isArray(data)) throw new Error('La respuesta de la API no tiene el formato esperado.');
  return (data as Coin[])[0] ?? null;
}
