export type Currency = 'usd' | 'eur' | 'ars';
export interface Coin { id: string; symbol: string; name: string; image: string; current_price: number; market_cap: number; price_change_percentage_24h: number | null; market_cap_rank: number | null; last_updated: string; total_volume: number }
