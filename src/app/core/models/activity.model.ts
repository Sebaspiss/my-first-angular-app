export type ActivityType = 'buy' | 'sell';

export type ActivityStatus = 'Executed' | 'Pending' | 'Rejected';

export interface Activity {
  id: string | number;
  type: ActivityType;
  title: string;
  date: string;
  status: ActivityStatus;
  /** Order amount in EUR */
  baseAmount: number;
  shares: string;
}
