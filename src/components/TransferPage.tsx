import React, { useState } from 'react';
import {
  Button, TextField, InputAdornment, CircularProgress,
  Typography, Box, Stepper, Step, StepLabel, Alert
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { activePageAtom, balanceAtom } from '../atoms/banking';
import { useBanking } from '../hooks/useBanking';
import { formatCurrency } from '../utils/currency';

type TransferStep = 'phone' | 'amount' | 'confirm';
const STEP_LABELS = ['Destinatário', 'Valor', 'Confirmar'];
const STEP_INDEX: Record<TransferStep, number> = { phone: 0, amount: 1, confirm: 2 };

const PRIMARY_BTN_SX = {
  flex: 1,
  minWidth: 0,
  background: 'linear-gradient(135deg, #059669, #10B981) !important',
  backgroundColor: '#10B981 !important',
  color: '#0B0F17 !important',
  fontWeight: 800,
  borderRadius: 2.5,
  textTransform: 'uppercase',
  boxShadow: '0 2px 10px rgba(16, 185, 129, 0.3) !important',
  '&:hover': {
    background: 'linear-gradient(135deg, #10B981, #34D399) !important',
    backgroundColor: '#34D399 !important',
    color: '#0B0F17 !important',
    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.45) !important',
  },
  '&.Mui-disabled': {
    background: 'rgba(255, 255, 255, 0.08) !important',
    backgroundColor: 'rgba(255, 255, 255, 0.08) !important',
    color: 'rgba(255, 255, 255, 0.3) !important',
    border: '1px solid rgba(255, 255, 255, 0.1) !important',
  }
};

const OUTLINED_BTN_SX = {
  flex: 1,
  minWidth: 0,
  backgroundColor: 'rgba(21, 29, 42, 0.8) !important',
  border: '1px solid #222F43 !important',
  color: '#94A3B8 !important',
  borderRadius: 2.5,
  fontWeight: 700,
  textTransform: 'uppercase',
  '&:hover': {
    backgroundColor: 'rgba(6, 182, 212, 0.12) !important',
    border: '1px solid #06B6D4 !important',
    color: '#F8FAFC !important',
  }
};

export const TransferPage: React.FC = () => {
  const setActivePage = useSetRecoilState(activePageAtom);
  const balance = useRecoilValue(balanceAtom);
  const { transfer, lookupPhone, fetchTransactions } = useBanking();

  const [step, setStep] = useState<TransferStep>('phone');
  const [phone, setPhone] = useState('');
  const [amountStr, setAmountStr] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [lookingUp, setLookingUp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const parsedAmount = parseInt(amountStr, 10);
  const maxBank = balance?.bank ?? 0;
  const isAmountValid = !isNaN(parsedAmount) && parsedAmount > 0 && parsedAmount <= maxBank;
  const showAmountError = amountStr !== '' && !isNaN(parsedAmount) && parsedAmount > maxBank;

  const handlePhoneNext = () => {
    if (!phone.trim()) return;
    setError('');
    setStep('amount');
  };

  const handleAmountNext = async () => {
    if (!isAmountValid) return;
    setLookingUp(true);
    setError('');
    const result = await lookupPhone(phone.trim());
    setLookingUp(false);
    if (result.ok && result.name) {
      setRecipientName(result.name);
      setStep('confirm');
    } else {
      setError(result.error ?? 'Jogador não encontrado ou offline.');
    }
  };

  const handleConfirmSubmit = async () => {
    setSubmitting(true);
    const ok = await transfer({ phoneNumber: phone.trim(), amount: parsedAmount });
    if (ok) await fetchTransactions();
    setSubmitting(false);
    if (ok) setActivePage('home');
  };

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto', pt: 1 }}>
      <Stepper activeStep={STEP_INDEX[step]} sx={{ mb: 2, flexShrink: 0 }} alternativeLabel>
        {STEP_LABELS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, minHeight: 0 }}>
        {step === 'phone' && (
          <Box sx={{ bgcolor: 'var(--bk-surface)', p: 2, borderRadius: 3, border: '1px solid var(--bk-border)', flexShrink: 0 }}>
            <Typography variant="body2" fontWeight={700} sx={{ color: 'var(--bk-text)', mb: 1.5 }}>
              Informe o número de telefone de quem irá receber a transferência:
            </Typography>
            <TextField
              autoFocus
              label="Telefone do Destinatário"
              fullWidth
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && phone.trim()) {
                  e.preventDefault();
                  handlePhoneNext();
                }
              }}
              inputMode="tel"
              placeholder="Ex: 555-0123"
            />
            {error && <Alert severity="error" sx={{ mt: 1.5, borderRadius: 2 }}>{error}</Alert>}
          </Box>
        )}

        {step === 'amount' && (
          <Box sx={{ bgcolor: 'var(--bk-surface)', p: 2, borderRadius: 3, border: '1px solid var(--bk-border)', flexShrink: 0 }}>
            <Typography variant="body2" fontWeight={700} sx={{ color: 'var(--bk-text)', mb: 1.5 }}>
              Digite a quantia a ser transferida:
            </Typography>
            <TextField
              autoFocus
              label="Valor"
              fullWidth
              value={amountStr}
              onChange={(e) => {
                setAmountStr(e.target.value.replace(/\D/g, ''));
                setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && isAmountValid && !lookingUp) {
                  e.preventDefault();
                  handleAmountNext();
                }
              }}
              inputMode="numeric"
              error={showAmountError}
              helperText={
                showAmountError
                  ? `Valor máximo disponível: ${formatCurrency(maxBank)}`
                  : `Saldo bancário disponível: ${formatCurrency(maxBank)}`
              }
              InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            />
            {error && <Alert severity="error" sx={{ mt: 1.5, borderRadius: 2 }}>{error}</Alert>}
          </Box>
        )}

        {step === 'confirm' && (
          <Box sx={{ bgcolor: 'var(--bk-surface)', p: 2, borderRadius: 3, border: '1px solid var(--bk-border)', flexShrink: 0 }}>
            <Typography variant="body1" sx={{ color: 'var(--bk-text)', mb: 1 }}>
              Confirmar transferência de{' '}
              <Box component="span" fontWeight={800} sx={{ color: 'var(--bk-primary)' }}>
                {formatCurrency(parsedAmount)}
              </Box>{' '}
              para{' '}
              <Box component="span" fontWeight={800} sx={{ color: 'var(--bk-text)' }}>
                {recipientName}
              </Box>?
            </Typography>
            <Typography variant="caption" sx={{ color: 'var(--bk-muted)', display: 'block', mt: 1 }}>
              Telefone: {phone.trim()}
            </Typography>
            <Typography variant="caption" sx={{ color: 'var(--bk-muted)', display: 'block', mt: 0.5 }}>
              O valor será debitado imediatamente do seu saldo bancário.
            </Typography>
            {error && <Alert severity="error" sx={{ mt: 1.5, borderRadius: 2 }}>{error}</Alert>}
          </Box>
        )}

        {/* Permanent Bottom Action Bar with 50/50 Side-by-Side Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, mt: 'auto', pt: 1.5, flexShrink: 0, width: '100%' }}>
          {step === 'phone' && (
            <>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setActivePage('home')}
                sx={OUTLINED_BTN_SX}
              >
                Cancelar
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handlePhoneNext}
                disabled={!phone.trim()}
                sx={PRIMARY_BTN_SX}
              >
                Próximo
              </Button>
            </>
          )}

          {step === 'amount' && (
            <>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setStep('phone')}
                disabled={lookingUp}
                sx={OUTLINED_BTN_SX}
              >
                Voltar
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleAmountNext}
                disabled={!isAmountValid || lookingUp}
                startIcon={lookingUp ? <CircularProgress size={18} color="inherit" /> : undefined}
                sx={PRIMARY_BTN_SX}
              >
                {lookingUp ? 'Verificando…' : 'Próximo'}
              </Button>
            </>
          )}

          {step === 'confirm' && (
            <>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setStep('amount')}
                disabled={submitting}
                sx={OUTLINED_BTN_SX}
              >
                Voltar
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleConfirmSubmit}
                disabled={submitting}
                startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                sx={PRIMARY_BTN_SX}
              >
                {submitting ? 'Transferindo…' : 'Confirmar'}
              </Button>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default TransferPage;
