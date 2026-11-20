import React, { useCallback, useEffect, useState } from 'react';
import { Theme, StyledEngineProvider } from '@mui/material';
import { i18n } from 'i18next';
import styled from '@emotion/styled';
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil';
import ThemeSwitchProvider from './ThemeSwitchProvider';
import Header, { HEADER_HEIGHT } from './components/Header';
import BalanceCard from './components/BalanceCard';
import ActionButtons from './components/ActionButtons';
import TransactionList from './components/TransactionList';
import PixPage from './components/PixPage';
import TransferPage from './components/TransferPage';
import SettingsPage from './components/SettingsPage';
import ToastContainer from './components/ToastContainer';
import PixInvoiceModal from './components/PixInvoiceModal';
import { activePageAtom, balanceAtom, themeAtom, pixInvoiceAtom } from './atoms/banking';
import { useBanking } from './hooks/useBanking';
import { useNuiEvent } from './hooks/useNuiEvent';
import { themeVars } from './themes/tokens';
import { formatCurrency } from './utils/currency';
import fetchNui from './utils/fetchNui';
import './index.css';

const Container = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  max-height: 100%;
  position: relative;
  overflow: hidden;
  background-color: var(--bk-bg);
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 0.875rem;
  max-height: calc(100% - ${HEADER_HEIGHT});
  overflow-y: auto;
`;

const FreezeBanner = styled.div`
  background: linear-gradient(135deg, rgba(244,63,94,0.95), rgba(225,29,72,0.95));
  color: #F8FAFC;
  padding: 0.45rem 1rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--bk-debit);
  flex-shrink: 0;
`;

const SecurityScreen = styled.div`
  flex: 1;
  width: 100%;
  min-height: 0;
  max-height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem 1.25rem 1.15rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: #f8fafc;
  background: radial-gradient(circle at 50% 18%, #174737 0, #091c17 42%, #050b09 100%);
`;

const PinDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.55rem;
  min-height: 1rem;
  margin: 0.8rem 0;
`;

const PinDot = styled.span<{ filled: boolean }>`
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.7);
  background: ${({ filled }) => filled ? '#6ee7b7' : 'transparent'};
`;

const Keypad = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 3.15rem);
  gap: 0.5rem 0.65rem;
  justify-content: center;
`;

const Key = styled.button`
  width: 3.15rem;
  height: 3.15rem;
  border: 0;
  border-radius: 999px;
  color: #f8fafc;
  background: rgba(255,255,255,.11);
  font: inherit;
  font-size: 1.15rem;
  font-weight: 700;
  cursor: pointer;
  &:active { transform: scale(.94); background: rgba(110,231,183,.28); }
  &:disabled { cursor: default; opacity: .35; }
`;

interface SecurityState {
  configured: boolean;
  unlocked: boolean;
  pinLength?: number;
  lockedSeconds?: number;
}

interface SecurityResponse {
  ok: boolean;
  data?: SecurityState;
  error?: string;
  setupRequired?: boolean;
}

function BankSecurityGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SecurityState | null>(null);
  const [pin, setPin] = useState('');
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    const response = await fetchNui<SecurityResponse>('getBankSecurityState', {}).catch(() => null);
    if (response?.ok && response.data) setState(response.data);
    else setError(response?.error || 'Não foi possível consultar a segurança do banco.');
  }, []);

  useEffect(() => {
    void refresh();
    return () => { void fetchNui('lockBankApp', {}).catch(() => undefined); };
  }, [refresh]);

  const unlock = useCallback(async (value: string) => {
    if (busy) return;
    setBusy(true);
    setError('');
    const response = await fetchNui<SecurityResponse>('verifyBankPin', { pin: value }).catch(() => null);
    setBusy(false);
    if (response?.ok) setState((current) => ({ ...(current || { configured: true }), configured: true, unlocked: true }));
    else {
      setPin('');
      setError(response?.error || 'Senha bancária incorreta.');
      if (response?.setupRequired) setState({ configured: false, unlocked: false });
    }
  }, [busy]);

  const appendDigit = (digit: string) => {
    if (busy || pin.length >= 8) return;
    const next = pin + digit;
    setPin(next);
    setError('');
    if (state?.configured && state.pinLength && next.length === state.pinLength) void unlock(next);
  };

  const submitSetup = async () => {
    if (pin.length < 4 || pin.length > 8) {
      setError('Use uma senha numérica de 4 a 8 dígitos.');
      return;
    }
    if (confirmation === null) {
      setConfirmation(pin);
      setPin('');
      setError('');
      return;
    }
    if (pin !== confirmation) {
      setConfirmation(null);
      setPin('');
      setError('As senhas não coincidem. Cadastre novamente.');
      return;
    }
    setBusy(true);
    const response = await fetchNui<SecurityResponse>('setupBankPin', { pin }).catch(() => null);
    setBusy(false);
    if (response?.ok) setState({ configured: true, unlocked: true, pinLength: pin.length });
    else {
      setConfirmation(null);
      setPin('');
      setError(response?.error || 'Não foi possível cadastrar a senha bancária.');
    }
  };

  if (state?.unlocked) return <>{children}</>;

  const configured = state?.configured === true;
  const dots = configured ? Math.max(4, state?.pinLength || 4) : Math.max(4, pin.length);
  return (
    <Container id="bank-security-root">
      <SecurityScreen>
        <div style={{ width: 50, height: 50, flexShrink: 0, borderRadius: 16, display: 'grid', placeItems: 'center', background: 'rgba(110,231,183,.14)', color: '#6ee7b7', fontSize: 24 }}>▣</div>
        <h2 style={{ margin: '.7rem 0 .25rem', fontSize: '1.15rem' }}>{configured ? 'Forge Bank bloqueado' : 'Proteja seu banco'}</h2>
        <p style={{ margin: 0, maxWidth: 260, textAlign: 'center', opacity: .7, fontSize: '.8rem', lineHeight: 1.45 }}>
          {!state ? 'Carregando segurança…' : configured ? 'Digite a senha exclusiva deste aplicativo.' : confirmation === null ? 'Crie uma senha numérica diferente da senha do aparelho.' : 'Digite novamente para confirmar.'}
        </p>
        <PinDots>{Array.from({ length: dots }).map((_, index) => <PinDot key={index} filled={index < pin.length} />)}</PinDots>
        <Keypad>
          {[1,2,3,4,5,6,7,8,9].map((digit) => <Key key={digit} disabled={!state || busy} onClick={() => appendDigit(String(digit))}>{digit}</Key>)}
          <Key disabled={!state || busy || pin.length === 0} onClick={() => setPin((value) => value.slice(0, -1))}>⌫</Key>
          <Key disabled={!state || busy} onClick={() => appendDigit('0')}>0</Key>
          <Key disabled={!state || busy || pin.length === 0 || (!configured && pin.length < 4)} onClick={() => configured ? void unlock(pin) : void submitSetup()}>✓</Key>
        </Keypad>
        {error && <div style={{ marginTop: '.8rem', color: '#fca5a5', textAlign: 'center', fontSize: '.75rem' }}>{error}</div>}
      </SecurityScreen>
    </Container>
  );
}

interface AppProps {
  theme: Theme;
  i18n: i18n;
  settings: any;
}

function BankingApp() {
  const activePage = useRecoilValue(activePageAtom);
  const balance = useRecoilValue(balanceAtom);
  const theme = useRecoilValue(themeAtom);
  const setPixInvoice = useSetRecoilState(pixInvoiceAtom);
  const { fetchBalance, fetchTransactions, fetchPendingInvoice, showToast } = useBanking();
  const isFrozen = balance?.isFrozen ?? false;

  useEffect(() => {
    fetchBalance();
    fetchTransactions();
    fetchPendingInvoice();
  }, []);

  useNuiEvent('BANKING_APP', 'incomingTransfer', (_data: { amount: number; from: string }) => {
    fetchBalance();
    fetchTransactions();
  });

  useNuiEvent('BANKING_APP', 'incomingPixInvoice', (invoice: any) => {
    if (invoice && invoice.id) {
      setPixInvoice(invoice);
    }
  });

  useNuiEvent('BANKING_APP', 'pixInvoicePaid', (data: { amount: number; payer: string }) => {
    fetchBalance();
    fetchTransactions();
    if (data?.amount) {
      showToast(`PIX Recebido! ${data.payer} pagou sua cobrança de ${formatCurrency(data.amount)}!`, 'success');
    }
  });

  useNuiEvent('BANKING_APP', 'pixInvoiceRejected', (data: { amount: number; payer: string }) => {
    showToast(`Cobrança de ${formatCurrency(data?.amount || 0)} recusada por ${data?.payer || 'destinatário'}.`, 'error');
  });

  const handleRefresh = () => {
    fetchBalance();
    fetchTransactions();
  };

  return (
    <Container id="banking-app-root" style={themeVars[theme] as React.CSSProperties}>
      <Header />
      {isFrozen && <FreezeBanner>⚠ Conta Congelada — Entre em Contato com o Suporte</FreezeBanner>}
      <ToastContainer />
      <PixInvoiceModal />
      <Content>
        {activePage === 'home' && (
          <>
            <BalanceCard />
            <ActionButtons disabled={isFrozen} />
            <TransactionList limit={5} onRefresh={handleRefresh} />
          </>
        )}
        {activePage === 'transactions' && (
          <TransactionList onRefresh={handleRefresh} />
        )}
        {activePage === 'atm' && (
          <TransactionList showAtm onRefresh={handleRefresh} />
        )}
        {activePage === 'pix' && <PixPage />}
        {activePage === 'transfer' && <TransferPage />}
        {activePage === 'settings' && <SettingsPage />}
      </Content>
    </Container>
  );
}

export function App(props: AppProps) {
  if (props.theme && !(props.theme as any).applyStyles) {
    (props.theme as any).applyStyles = (_scheme: string, styles: any) => styles;
  }
  return (
    <StyledEngineProvider injectFirst>
      <ThemeSwitchProvider mode={props.theme?.palette?.mode ?? 'dark'}>
        <BankSecurityGate>
          <BankingApp />
        </BankSecurityGate>
      </ThemeSwitchProvider>
    </StyledEngineProvider>
  );
}

export default function WithProviders(props: AppProps) {
  return (
    <RecoilRoot override key="bankingapp">
      <App {...props} />
    </RecoilRoot>
  );
}
