import React, { useCallback, useEffect, useMemo, useState } from 'react';
import fetchNui from '../utils/fetchNui';
import { Balance, NuiResponse, PixInvoice, Transaction } from '../types';

interface WidgetProps { width: number; height: number }

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const hidden = () => {
  try { return JSON.parse(localStorage.getItem('bankingapp_balanceHidden') || 'false') === true; }
  catch { return false; }
};

export const BankingWidget: React.FC<WidgetProps> = ({ width, height }) => {
  const [balance, setBalance] = useState<Balance | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [invoice, setInvoice] = useState<PixInvoice | null>(null);
  const [privateMode, setPrivateMode] = useState(hidden);
  const [bankLocked, setBankLocked] = useState(true);

  const refresh = useCallback(async () => {
    const security = await fetchNui<NuiResponse<{ configured: boolean; unlocked: boolean }>>('getBankSecurityState', {}).catch(() => null);
    if (!security?.ok || !security.data?.unlocked) {
      setBankLocked(true);
      setBalance(null);
      setTransactions([]);
      setInvoice(null);
      return;
    }
    setBankLocked(false);
    const [balanceResponse, transactionsResponse, invoiceResponse] = await Promise.all([
      fetchNui<NuiResponse<Balance>>('getBalance', {}).catch(() => null),
      fetchNui<NuiResponse<Transaction[]>>('getTransactions', {}).catch(() => null),
      fetchNui<NuiResponse<PixInvoice | null>>('getPendingInvoice', {}).catch(() => null),
    ]);
    if (balanceResponse?.ok && balanceResponse.data) setBalance(balanceResponse.data);
    if (transactionsResponse?.ok) setTransactions(transactionsResponse.data || []);
    if (invoiceResponse?.ok) setInvoice(invoiceResponse.data || null);
    setPrivateMode(hidden());
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(refresh, 30000);
    const onMessage = (event: MessageEvent) => {
      if (['incomingTransfer', 'incomingPixInvoice', 'pixInvoicePaid'].includes(event.data?.method)) void refresh();
    };
    const onStorage = () => setPrivateMode(hidden());
    window.addEventListener('message', onMessage);
    window.addEventListener('storage', onStorage);
    return () => { window.clearInterval(timer); window.removeEventListener('message', onMessage); window.removeEventListener('storage', onStorage); };
  }, [refresh]);

  const latest = useMemo(() => transactions[0], [transactions]);
  const showMoney = (value: number) => privateMode ? 'R$ •••••' : money(value);
  const compact = width === 2 && height === 1;

  return (
    <div style={{ width: '100%', height: '100%', boxSizing: 'border-box', overflow: 'hidden', borderRadius: 16, padding: compact ? '9px 11px' : '10px 14px', color: '#eafff6', background: 'linear-gradient(145deg,#0d3d2b,#071d16)', border: '1px solid rgba(110,231,183,.25)', boxShadow: '0 10px 24px rgba(0,0,0,.28)', fontFamily: 'inherit' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.08em', color: '#6ee7b7' }}>FORGE BANK</span>
        {balance?.isFrozen && <span style={{ borderRadius: 8, padding: '2px 6px', background: '#ef4444', fontSize: 8, fontWeight: 800 }}>BLOQUEADA</span>}
      </div>
      <div style={{ marginTop: 4, fontSize: compact ? 20 : 25, fontWeight: 750, lineHeight: 1.05 }}>{bankLocked ? 'R$ •••••' : balance ? showMoney(balance.bank) : 'Carregando…'}</div>
      {bankLocked && <div style={{ marginTop: 6, fontSize: 10, color: '#fbbf24', fontWeight: 700 }}>Abra o Forge Bank para desbloquear</div>}
      {compact ? (
        <div style={{ marginTop: 4, fontSize: 9, opacity: .7 }}>{invoice ? `PIX pendente: ${showMoney(invoice.amount)}` : 'Saldo bancário'}</div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 10, opacity: .8 }}>
            <span>Em mãos: {balance ? showMoney(balance.cash) : '—'}</span>
            {invoice && <span style={{ color: '#fbbf24', fontWeight: 700 }}>PIX pendente</span>}
          </div>
          {height >= 2 && (
            <div style={{ marginTop: 8, paddingTop: 7, borderTop: '1px solid rgba(255,255,255,.12)' }}>
              <div style={{ marginBottom: 4, fontSize: 9, fontWeight: 700, opacity: .55 }}>MOVIMENTAÇÕES RECENTES</div>
              {transactions.slice(0, 3).map((tx) => {
                const incoming = tx.type === 'deposit' || tx.type === 'transfer_in';
                return <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 3, fontSize: 9 }}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', opacity: .8 }}>{tx.description || tx.other_party || tx.type}</span><b style={{ flexShrink: 0, color: incoming ? '#6ee7b7' : '#fca5a5' }}>{incoming ? '+' : '-'}{privateMode ? '•••' : money(tx.amount)}</b></div>;
              })}
              {!latest && <div style={{ fontSize: 9, opacity: .55 }}>Nenhuma movimentação recente.</div>}
            </div>
          )}
        </>
      )}
    </div>
  );
};
