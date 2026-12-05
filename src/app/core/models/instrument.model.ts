export const INSTRUMENT_STATUS = {
  TRADABLE: 'TRADABLE',
  SUSPENDED: 'SUSPENDED',
} as const;

export type InstrumentStatus = (typeof INSTRUMENT_STATUS)[keyof typeof INSTRUMENT_STATUS];

export type InstrumentCategory = 'Crypto' | 'Commodities' | 'Stocks';

/** A tradable instrument with its current market data. Prices are in EUR. */
export interface Instrument {
  id: number;
  symbol: string;
  name: string;
  category: InstrumentCategory;
  price: number;
  /** 24h change in percent, e.g. 3.42 */
  change: number;
  status: InstrumentStatus;
}
