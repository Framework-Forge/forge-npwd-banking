import { atom } from 'recoil';
import { AtmLocation, Balance, NearbyPlayer, Transaction } from '../types';
import { BankingThemeName } from '../appConfig';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

export type ModalType = 'transfer' | 'pix' | 'settings' | null;
export type ActiveTab = 'transactions' | 'pix' | 'atm';

const localStorageEffect = (key: string, fallback: any) =>
  ({ setSelf, onSet }: any) => {
    try {
      const saved = localStorage.getItem(key);
      if (saved != null) setSelf(JSON.parse(saved));
    } catch {}
    onSet((val: any, _: any, isReset: boolean) => {
      isReset ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(val));
    });
  };

export const themeAtom = atom<BankingThemeName>({
  key: 'bankingapp_theme',
  default: 'bhrp',
  effects: [localStorageEffect('bankingapp_theme', 'bhrp')],
});

export const balanceHiddenAtom = atom<boolean>({
  key: 'bankingapp_balanceHidden',
  default: false,
  effects: [localStorageEffect('bankingapp_balanceHidden', false)],
});

export const balanceAtom = atom<Balance | null>({
  key: 'bankingapp_balance',
  default: null,
});

export const balanceLoadingAtom = atom<boolean>({
  key: 'bankingapp_balanceLoading',
  default: false,
});

export const transactionsAtom = atom<Transaction[]>({
  key: 'bankingapp_transactions',
  default: [],
});

export const transactionsLoadingAtom = atom<boolean>({
  key: 'bankingapp_transactionsLoading',
  default: false,
});

export const atmLocationsAtom = atom<AtmLocation[]>({
  key: 'bankingapp_atmLocations',
  default: [],
});

export const atmLoadingAtom = atom<boolean>({
  key: 'bankingapp_atmLoading',
  default: false,
});

export const nearbyPlayersAtom = atom<NearbyPlayer[]>({
  key: 'bankingapp_nearbyPlayers',
  default: [],
});

export const nearbyLoadingAtom = atom<boolean>({
  key: 'bankingapp_nearbyLoading',
  default: false,
});

export const toastsAtom = atom<Toast[]>({
  key: 'bankingapp_toasts',
  default: [],
});

export type ActivePage = 'home' | 'pix' | 'transfer' | 'settings' | 'transactions' | 'atm';

export const activePageAtom = atom<ActivePage>({
  key: 'bankingapp_activePage',
  default: 'home',
});

export const pixInvoiceAtom = atom<any | null>({
  key: 'bankingapp_pixInvoice',
  default: null,
});

export const activeModalAtom = atom<ModalType>({
  key: 'bankingapp_activeModal',
  default: null,
});


