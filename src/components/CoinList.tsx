import type { Coin, Currency } from '../types'; import CoinCard from './CoinCard';
type Props = { coins: Coin[]; currency: Currency; favoriteIds: string[]; onToggle: (id: string) => void };
export default function CoinList({ coins, currency, favoriteIds, onToggle }: Props) { return <section aria-label="Resultados"><p className="count">{coins.length} {coins.length === 1 ? 'resultado' : 'resultados'}</p><div className="coin-list">{coins.map((coin) => <CoinCard key={coin.id} coin={coin} currency={currency} selected={favoriteIds.includes(coin.id)} onToggle={onToggle} />)}</div></section>; }
