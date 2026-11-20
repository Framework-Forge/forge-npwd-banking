export interface Balance {
  bank: number;
  cash: number;
  isFrozen?: boolean;
  citizenid?: string;
}

export interface Transaction {
  id: number;
  type: 'deposit' | 'withdrawal' | 'transfer_in' | 'transfer_out';
  amount: number;
  description: string;
  other_party: string | null;
  timestamp: string;
}

export interface AtmLocation {
  id: number;
  name: string;
  area: string;
  distance: number;
  type?: 'bank' | 'atm';
  x?: number;
  y?: number;
}

export interface TransferPayload {
  phoneNumber: string;
  amount: number;
}

export interface ChargePayload {
  phoneNumber: string;
  amount: number;
  serverId?: number;
  note?: string;
}

export interface NearbyPlayer {
  serverId: number;
  phoneNumber: string;
  citizenId: string;
  name: string;
  distance: number;
}

export interface NuiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PixInvoice {
  id: string;
  requesterSrc: number;
  requesterName: string;
  requesterPhone: string;
  amount: number;
}

