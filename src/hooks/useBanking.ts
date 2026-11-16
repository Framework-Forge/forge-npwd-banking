import { useRecoilState, useSetRecoilState } from 'recoil';
import {
  atmLoadingAtom,
  atmLocationsAtom,
  balanceAtom,
  balanceLoadingAtom,
  nearbyLoadingAtom,
  nearbyPlayersAtom,
  toastsAtom,
  transactionsAtom,
  transactionsLoadingAtom,
  pixInvoiceAtom,
} from '../atoms/banking';
import fetchNui from '../utils/fetchNui';
import { AtmLocation, Balance, ChargePayload, NearbyPlayer, NuiResponse, Transaction, TransferPayload, PixInvoice } from '../types';
import { formatCurrency } from '../utils/currency';

let _toastId = 0;

export function useBanking() {
  const [balance, setBalance] = useRecoilState(balanceAtom);
  const setBalanceLoading     = useSetRecoilState(balanceLoadingAtom);
  const setTransactions       = useSetRecoilState(transactionsAtom);
  const setTransactionsLoading= useSetRecoilState(transactionsLoadingAtom);
  const setAtmLocations       = useSetRecoilState(atmLocationsAtom);
  const setAtmLoading         = useSetRecoilState(atmLoadingAtom);
  const setNearbyPlayers      = useSetRecoilState(nearbyPlayersAtom);
  const setNearbyLoading      = useSetRecoilState(nearbyLoadingAtom);
  const setToasts             = useSetRecoilState(toastsAtom);
  const setPixInvoice         = useSetRecoilState(pixInvoiceAtom);

  const showToast = (message: string, type: 'success' | 'error') => {
    const id = ++_toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  };

  const dismissToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const fetchBalance = async () => {
    setBalanceLoading(true);
    try {
      const resp = await fetchNui<NuiResponse<Balance>>('getBalance', {});
      if (resp.ok && resp.data) setBalance(resp.data);
      else showToast(resp.error ?? 'Failed to load balance', 'error');
    } catch { showToast('Failed to load balance', 'error'); }
    finally { setBalanceLoading(false); }
  };

  const fetchTransactions = async () => {
    setTransactionsLoading(true);
    try {
      const resp = await fetchNui<NuiResponse<Transaction[]>>('getTransactions', {});
      if (resp.ok && resp.data) setTransactions(resp.data);
      else showToast(resp.error ?? 'Failed to load transactions', 'error');
    } catch { showToast('Failed to load transactions', 'error'); }
    finally { setTransactionsLoading(false); }
  };

  const fetchAtmLocations = async () => {
    setAtmLoading(true);
    try {
      const resp = await fetchNui<NuiResponse<AtmLocation[]>>('getAtmLocations', {});
      if (resp.ok && resp.data) setAtmLocations(resp.data);
      else showToast(resp.error ?? 'Failed to fetch ATM locations', 'error');
    } catch { showToast('Failed to fetch ATM locations', 'error'); }
    finally { setAtmLoading(false); }
  };

  const transfer = async (payload: TransferPayload): Promise<boolean> => {
    try {
      const resp = await fetchNui<NuiResponse<Balance>>('transfer', payload);
      if (resp.ok && resp.data) {
        setBalance(resp.data);
        showToast(`Transferred ${formatCurrency(payload.amount)}`, 'success');
        return true;
      }
      showToast(resp.error ?? 'Transfer failed', 'error');
      return false;
    } catch { showToast('Transfer failed', 'error'); return false; }
  };

  const fetchNearbyPlayers = async () => {
    setNearbyLoading(true);
    try {
      const resp = await fetchNui<NuiResponse<NearbyPlayer[]>>('getNearbyPlayers', {});
      if (resp.ok && resp.data) setNearbyPlayers(resp.data);
      else showToast(resp.error ?? 'Falha ao buscar jogadores próximos', 'error');
    } catch { showToast('Falha ao buscar jogadores próximos', 'error'); }
    finally { setNearbyLoading(false); }
  };

  const chargePlayer = async (payload: ChargePayload): Promise<boolean> => {
    try {
      const resp = await fetchNui<NuiResponse<any>>('chargePlayer', payload);
      if (resp.ok) {
        showToast(`Cobrança de ${formatCurrency(payload.amount)} enviada com sucesso!`, 'success');
        return true;
      }
      showToast(resp.error ?? 'Falha ao enviar cobrança', 'error');
      return false;
    } catch { showToast('Falha ao enviar cobrança', 'error'); return false; }
  };

  const lookupPhone = async (phoneNumber: string): Promise<{ ok: boolean; name?: string; error?: string }> => {
    try {
      const resp = await fetchNui<NuiResponse<{ name: string }>>('getPlayerByPhone', { phoneNumber });
      if (resp.ok && resp.data) return { ok: true, name: resp.data.name };
      return { ok: false, error: resp.error ?? 'Jogador não encontrado' };
    } catch { return { ok: false, error: 'Falha ao consultar telefone' }; }
  };

  const setWaypoint = async (atm: AtmLocation): Promise<boolean> => {
    if (atm.x == null || atm.y == null) return false;
    try {
      const resp = await fetchNui<NuiResponse<any>>('setWaypoint', { x: atm.x, y: atm.y });
      if (resp.ok) {
        showToast(`GPS marcado para ${atm.name}!`, 'success');
        return true;
      }
      showToast('Falha ao definir GPS', 'error');
      return false;
    } catch {
      showToast('Falha ao definir GPS', 'error');
      return false;
    }
  };

  const payPixInvoice = async (invoiceId: string): Promise<boolean> => {
    try {
      const resp = await fetchNui<NuiResponse<any>>('payPixInvoice', { id: invoiceId });
      if (resp.ok) {
        showToast(resp.message ?? 'PIX pago com sucesso!', 'success');
        await fetchBalance();
        await fetchTransactions();
        return true;
      }
      showToast(resp.error ?? 'Falha ao pagar cobrança PIX', 'error');
      return false;
    } catch {
      showToast('Falha ao processar pagamento do PIX', 'error');
      return false;
    }
  };

  const rejectPixInvoice = async (invoiceId: string): Promise<boolean> => {
    try {
      await fetchNui<NuiResponse<any>>('rejectPixInvoice', { id: invoiceId });
      showToast('Cobrança PIX cancelada.', 'success');
      return true;
    } catch {
      return false;
    }
  };

  const fetchPendingInvoice = async (): Promise<PixInvoice | null> => {
    try {
      const resp = await fetchNui<NuiResponse<PixInvoice | null>>('getPendingInvoice', {});
      if (resp.ok && resp.data) {
        setPixInvoice(resp.data);
        return resp.data;
      }
    } catch {}
    return null;
  };

  return {
    balance,
    fetchBalance,
    fetchTransactions,
    fetchAtmLocations,
    fetchNearbyPlayers,
    fetchPendingInvoice,
    chargePlayer,
    payPixInvoice,
    rejectPixInvoice,
    transfer,
    lookupPhone,
    setWaypoint,
    showToast,
    dismissToast
  };
}

