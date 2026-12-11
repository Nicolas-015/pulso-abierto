import { useCallback, useMemo, useState } from 'react';
import SearchControls from '../components/SearchControls'; import OperationStatus from '../components/OperationStatus'; import CoinList from '../components/CoinList'; import { searchCoins } from '../services/coins'; import type { Coin, Currency } from '../types';
import { useFavoritesStore } from '../store/favorites';
type Status = 'initial' | 'loading' | 'success' | 'empty' | 'error';
export default function SearchPage() {
  const [coins, setCoins] = useState<Coin[]>([]); const [status, setStatus] = useState<Status>('initial'); const [error, setError] = useState(''); const [query, setQuery] = useState(''); const [currency, setCurrency] = useState<Currency>('usd'); const [filter, setFilter] = useState('');
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds); const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const runSearch = useCallback(async (q: string, c: Currency) => { setQuery(q); setCurrency(c); setStatus('loading'); setError(''); try { const data = await searchCoins(q, c); setCoins(data); setStatus(data.length ? 'success' : 'empty'); } catch (e) { setError(e instanceof Error ? e.message : 'Error inesperado.'); setStatus('error'); } }, []);
  const retry = () => runSearch(query, currency);
  const visible = useMemo(() => coins.filter((coin) => `${coin.name} ${coin.symbol}`.toLowerCase().includes(filter.trim().toLowerCase())), [coins, filter]);
  const viewStatus = status === 'success' && !visible.length ? 'empty' : status;
  return <main className="container"><header className="hero"><p className="eyebrow">PULSO ABIERTO · MERCADOS</p><h1>Criptomonedas, con claridad.</h1><p>Consulta precios y capitalización de las principales criptomonedas.</p><p aria-label="Cantidad de favoritos">Favoritos: {favoriteIds.length}</p></header><SearchControls onSearch={runSearch} busy={status === 'loading'} />{status === 'success' && <div className="filter"><label htmlFor="filter">Filtrar resultados</label><input id="filter" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Nombre o símbolo"/><p className="hint">Resultados visibles calculados desde la consulta.</p></div>}<OperationStatus status={viewStatus} message={error} onRetry={retry} />{status === 'success' && visible.length > 0 && <CoinList coins={visible} currency={currency} favoriteIds={favoriteIds} onToggle={toggleFavorite} />}<footer>Datos de mercado proporcionados por CoinGecko. Los valores pueden variar.</footer></main>;
}
