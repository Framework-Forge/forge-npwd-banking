import React, { useEffect, useState } from 'react';
import {
  Button, TextField, InputAdornment, CircularProgress,
  Typography, Box, Chip, Alert, IconButton
} from '@mui/material';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { activePageAtom, balanceAtom, nearbyLoadingAtom, nearbyPlayersAtom } from '../atoms/banking';
import { useBanking } from '../hooks/useBanking';
import { NearbyPlayer } from '../types';
import { formatCurrency } from '../utils/currency';

const PRIMARY_BTN_SX = {
  flex: 1,
  minWidth: 0,
  background: 'linear-gradient(135deg, #059669, #10B981) !important',
  backgroundColor: '#10B981 !important',
  color: '#0B0F17 !important',
  fontWeight: 800,
  borderRadius: 2.5,
  textTransform: 'uppercase',
  boxShadow: '0 2px 10px rgba(16, 185, 129, 0.35) !important',
  py: 1.1,
  '&:hover': {
    background: 'linear-gradient(135deg, #10B981, #34D399) !important',
    backgroundColor: '#34D399 !important',
    color: '#0B0F17 !important',
    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.5) !important',
  },
  '&.Mui-disabled': {
    background: 'rgba(255, 255, 255, 0.08) !important',
    backgroundColor: 'rgba(255, 255, 255, 0.08) !important',
    color: 'rgba(255, 255, 255, 0.3) !important',
    border: '1px solid rgba(255, 255, 255, 0.1) !important',
  }
};

const SECONDARY_BTN_SX = {
  flex: 1,
  minWidth: 0,
  background: 'linear-gradient(135deg, #0891B2, #06B6D4) !important',
  backgroundColor: '#06B6D4 !important',
  color: '#0B0F17 !important',
  fontWeight: 800,
  borderRadius: 2.5,
  textTransform: 'uppercase',
  boxShadow: '0 2px 10px rgba(6, 182, 212, 0.35) !important',
  py: 1.1,
  '&:hover': {
    background: 'linear-gradient(135deg, #06B6D4, #22D3EE) !important',
    backgroundColor: '#22D3EE !important',
    color: '#0B0F17 !important',
    boxShadow: '0 4px 14px rgba(6, 182, 212, 0.5) !important',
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
  py: 1.1,
  '&:hover': {
    backgroundColor: 'rgba(6, 182, 212, 0.12) !important',
    border: '1px solid #06B6D4 !important',
    color: '#F8FAFC !important',
  }
};

export const PixPage: React.FC = () => {
  const setActivePage = useSetRecoilState(activePageAtom);
  const balance = useRecoilValue(balanceAtom);
  const nearbyPlayers = useRecoilValue(nearbyPlayersAtom);
  const nearbyLoading = useRecoilValue(nearbyLoadingAtom);
  const { fetchNearbyPlayers, transfer, chargePlayer, fetchTransactions } = useBanking();

  const [mode, setMode] = useState<'select' | 'pay' | 'charge'>('select');
  const [selectedPlayer, setSelectedPlayer] = useState<NearbyPlayer | null>(null);
  const [customPhone, setCustomPhone] = useState('');
  const [amountStr, setAmountStr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNearbyPlayers();
  }, []);

  const maxBank = balance?.bank ?? 0;
  const parsedAmount = parseInt(amountStr, 10);
  const isAmountValid = !isNaN(parsedAmount) && parsedAmount > 0;
  const showAmountError = mode === 'pay' && amountStr !== '' && !isNaN(parsedAmount) && parsedAmount > maxBank;

  const handleActionSubmit = async () => {
    if (!isAmountValid) return;
    const phoneToUse = selectedPlayer ? selectedPlayer.phoneNumber : customPhone.trim();
    if (!phoneToUse) {
      setError('Número de telefone ou chave PIX é obrigatório');
      return;
    }

    setSubmitting(true);
    setError('');

    if (mode === 'pay') {
      if (parsedAmount > maxBank) {
        setError('Saldo insuficiente para esta transferência.');
        setSubmitting(false);
        return;
      }
      const ok = await transfer({ phoneNumber: phoneToUse, amount: parsedAmount });
      if (ok) await fetchTransactions();
      setSubmitting(false);
      if (ok) setActivePage('home');
    } else if (mode === 'charge') {
      const ok = await chargePlayer({
        phoneNumber: phoneToUse,
        amount: parsedAmount,
        serverId: selectedPlayer?.serverId
      });
      setSubmitting(false);
      if (ok) setActivePage('home');
    }
  };

  const hasRecipient = Boolean(selectedPlayer || customPhone.trim());

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      {mode === 'select' ? (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5, minHeight: '100%' }}>
          {/* Header Card */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: 'var(--bk-surface)', p: 1.25, borderRadius: 3, border: '1px solid var(--bk-border)', flexShrink: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <QrCodeScannerIcon sx={{ color: 'var(--bk-alt)', fontSize: 24 }} />
              <Box>
                <Typography variant="body2" fontWeight={800} sx={{ color: 'var(--bk-text)' }}>
                  Jogadores Próximos
                </Typography>
                <Typography variant="caption" sx={{ color: 'var(--bk-muted)' }}>
                  Selecione alguém por perto no mapa
                </Typography>
              </Box>
            </Box>
            <IconButton size="small" onClick={fetchNearbyPlayers} disabled={nearbyLoading}>
              {nearbyLoading ? <CircularProgress size={16} color="inherit" /> : <RefreshIcon fontSize="small" sx={{ color: 'var(--bk-primary)' }} />}
            </IconButton>
          </Box>

          {/* Player List */}
          <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
            {nearbyLoading ? (
              <Box sx={{ display: 'grid', placeItems: 'center', py: 5 }}>
                <CircularProgress size={28} sx={{ color: 'var(--bk-primary)' }} />
                <Typography variant="caption" sx={{ mt: 1.5, color: 'var(--bk-muted)' }}>
                  Buscando pessoas ao redor…
                </Typography>
              </Box>
            ) : nearbyPlayers.length > 0 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {nearbyPlayers.map((player) => {
                  const isSelected = selectedPlayer?.serverId === player.serverId;
                  return (
                    <Box
                      key={player.serverId}
                      onClick={() => {
                        setSelectedPlayer(player);
                        setCustomPhone('');
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1.25,
                        borderRadius: 2.5,
                        cursor: 'pointer',
                        border: '1px solid',
                        borderColor: isSelected ? '#06B6D4' : '#222F43',
                        bgcolor: isSelected ? 'rgba(6, 182, 212, 0.18)' : '#151D2A',
                        transition: 'all 0.15s ease',
                        '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.12)' }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0, flex: 1 }}>
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '50%',
                            bgcolor: isSelected ? 'rgba(6, 182, 212, 0.3)' : 'rgba(16, 185, 129, 0.15)',
                            color: isSelected ? '#06B6D4' : '#10B981',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0
                          }}
                        >
                          <PersonIcon fontSize="small" />
                        </Box>
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography variant="body2" fontWeight={700} noWrap sx={{ color: '#F8FAFC' }}>
                            {player.name}
                          </Typography>
                          <Typography variant="caption" noWrap sx={{ color: '#94A3B8', display: 'block' }}>
                            {player.phoneNumber ? `Tel: ${player.phoneNumber}` : `ID: ${player.citizenId}`}
                          </Typography>
                        </Box>
                      </Box>
                      <Chip
                        size="small"
                        label={`${player.distance}m`}
                        sx={{ fontSize: 11, height: 22, bgcolor: 'rgba(6, 182, 212, 0.2)', color: '#22D3EE', fontWeight: 800, flexShrink: 0, ml: 1 }}
                      />
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box sx={{ p: 2.5, textAlign: 'center', bgcolor: '#151D2A', borderRadius: 3, border: '1px dashed #222F43' }}>
                <Typography variant="body2" sx={{ color: '#94A3B8' }}>
                  Nenhum jogador encontrado nas proximidades.
                </Typography>
                <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', mt: 0.5 }}>
                  Use a busca por telefone / chave abaixo.
                </Typography>
              </Box>
            )}
          </Box>

          {/* Manual Phone / PIX Key Input */}
          <Box sx={{ bgcolor: '#151D2A', p: 1.5, borderRadius: 3, border: '1px solid #222F43', flexShrink: 0 }}>
            <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, display: 'block', mb: 0.75 }}>
              OU DIGITE O TELEFONE / CHAVE PIX
            </Typography>
            <TextField
              size="small"
              fullWidth
              placeholder="Ex: 555-0199"
              value={customPhone}
              onChange={(e) => {
                setCustomPhone(e.target.value);
                if (e.target.value) setSelectedPlayer(null);
              }}
              InputProps={{ startAdornment: <InputAdornment position="start" sx={{ fontSize: 13 }}>📱</InputAdornment> }}
            />
          </Box>

          {/* Action Buttons Row with Direct Solid Visible Styles */}
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, mt: 'auto', pt: 1, flexShrink: 0, width: '100%' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<SendIcon />}
              disabled={!hasRecipient}
              onClick={() => { setMode('pay'); setError(''); }}
              sx={PRIMARY_BTN_SX}
            >
              PIX Pagar
            </Button>
            <Button
              variant="contained"
              size="large"
              startIcon={<RequestQuoteIcon />}
              disabled={!hasRecipient}
              onClick={() => { setMode('charge'); setError(''); }}
              sx={SECONDARY_BTN_SX}
            >
              Cobrar
            </Button>
          </Box>
        </Box>
      ) : (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, pt: 1, minHeight: '100%' }}>
          <Box sx={{ p: 2, borderRadius: 3, bgcolor: '#151D2A', border: '1px solid #222F43', flexShrink: 0 }}>
            <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, display: 'block' }}>
              {mode === 'pay' ? 'PAGANDO PARA' : 'SOLICITANDO COBRANÇA DE'}
            </Typography>
            <Typography variant="h6" fontWeight={800} sx={{ color: mode === 'pay' ? '#10B981' : '#06B6D4', mt: 0.25 }}>
              {selectedPlayer ? selectedPlayer.name : customPhone}
            </Typography>
            {selectedPlayer?.phoneNumber && (
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                Telefone: {selectedPlayer.phoneNumber}
              </Typography>
            )}
          </Box>

          <TextField
            autoFocus
            label="Valor a enviar / cobrar"
            fullWidth
            value={amountStr}
            onChange={(e) => {
              setAmountStr(e.target.value.replace(/\D/g, ''));
              setError('');
            }}
            margin="dense"
            inputMode="numeric"
            error={showAmountError}
            helperText={
              showAmountError
                ? `Saldo máximo bancário: ${formatCurrency(maxBank)}`
                : mode === 'pay'
                ? `Saldo bancário disponível: ${formatCurrency(maxBank)}`
                : 'O jogador receberá a cobrança em formato QR Code na tela para pagar.'
            }
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
          />

          {error && <Alert severity="error" sx={{ mt: 1, borderRadius: 2 }}>{error}</Alert>}

          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, mt: 'auto', pt: 1, flexShrink: 0, width: '100%' }}>
            <Button
              variant="outlined"
              size="large"
              onClick={() => setMode('select')}
              disabled={submitting}
              sx={OUTLINED_BTN_SX}
            >
              Voltar
            </Button>
            <Button
              variant="contained"
              size="large"
              onClick={handleActionSubmit}
              disabled={!isAmountValid || submitting}
              startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : mode === 'pay' ? <SendIcon /> : <RequestQuoteIcon />}
              sx={mode === 'pay' ? PRIMARY_BTN_SX : SECONDARY_BTN_SX}
            >
              {submitting ? 'Processando…' : mode === 'pay' ? 'Confirmar PIX' : 'Enviar Cobrança'}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default PixPage;
