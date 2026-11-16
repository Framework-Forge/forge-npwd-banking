import React, { useEffect, useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, InputAdornment, CircularProgress,
  Typography, Box, List, ListItem,
  ListItemText, Chip, Tab, Tabs, Alert, IconButton
} from '@mui/material';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloseIcon from '@mui/icons-material/Close';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { activeModalAtom, balanceAtom, nearbyLoadingAtom, nearbyPlayersAtom } from '../atoms/banking';
import { useBanking } from '../hooks/useBanking';
import { NearbyPlayer } from '../types';
import { formatCurrency } from '../utils/currency';

const CANCEL_SX = {
  borderColor: 'var(--bk-border)',
  color: 'var(--bk-muted)',
  '&:hover': { borderColor: 'var(--bk-alt)', color: 'var(--bk-alt)', bgcolor: 'var(--bk-p-a06)' },
};

export const PixModal: React.FC = () => {
  const setModal = useSetRecoilState(activeModalAtom);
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

  const handleClose = () => {
    if (submitting) return;
    setModal(null);
  };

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
      if (ok) setModal(null);
    } else if (mode === 'charge') {
      const ok = await chargePlayer({ phoneNumber: phoneToUse, amount: parsedAmount });
      setSubmitting(false);
      if (ok) setModal(null);
    }
  };

  return (
    <Dialog
      open
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      container={() => document.getElementById('banking-app-root')}
      PaperProps={{
        sx: {
          m: 1,
          maxHeight: 'calc(100% - 32px)',
          bgcolor: 'var(--bk-surface)',
          border: '1px solid var(--bk-border)',
        }
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <QrCodeScannerIcon sx={{ color: 'var(--bk-primary)' }} />
          <Typography fontWeight={700} fontSize={16}>
            {mode === 'select' ? 'Área PIX — Próximos' : mode === 'pay' ? 'PIX — Pagar' : 'PIX — Cobrar'}
          </Typography>
        </Box>
        <IconButton size="small" onClick={handleClose} disabled={submitting}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 2, py: 1 }}>
        {mode === 'select' && (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: 'var(--bk-muted)', fontWeight: 600 }}>
                JOGADORES PRÓXIMOS ({nearbyPlayers.length})
              </Typography>
              <IconButton size="small" onClick={fetchNearbyPlayers} disabled={nearbyLoading}>
                {nearbyLoading ? <CircularProgress size={14} color="inherit" /> : <RefreshIcon fontSize="small" />}
              </IconButton>
            </Box>

            {nearbyLoading ? (
              <Box sx={{ display: 'grid', placeItems: 'center', py: 4 }}>
                <CircularProgress size={24} sx={{ color: 'var(--bk-primary)' }} />
                <Typography variant="caption" sx={{ mt: 1, color: 'var(--bk-muted)' }}>
                  Buscando jogadores ao redor…
                </Typography>
              </Box>
            ) : nearbyPlayers.length > 0 ? (
              <List disablePadding sx={{ maxHeight: 220, overflowY: 'auto' }}>
                {nearbyPlayers.map((player) => (
                  <ListItem
                    key={player.serverId}
                    button
                    onClick={() => {
                      setSelectedPlayer(player);
                    }}
                    selected={selectedPlayer?.serverId === player.serverId}
                    sx={{
                      borderRadius: 2,
                      mb: 0.75,
                      border: '1px solid var(--bk-border)',
                      bgcolor: selectedPlayer?.serverId === player.serverId ? 'var(--bk-p-a12)' : 'var(--bk-bg)',
                      '&:hover': { bgcolor: 'var(--bk-p-a08)' }
                    }}
                  >
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        bgcolor: 'var(--bk-p-a14)',
                        color: 'var(--bk-primary)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        mr: 1.5
                      }}
                    >
                      <PersonIcon fontSize="small" />
                    </Box>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight={700} sx={{ color: 'var(--bk-text)' }}>
                          {player.name}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: 'var(--bk-muted)' }}>
                          {player.phoneNumber ? `Tel: ${player.phoneNumber}` : `ID: ${player.citizenId}`}
                        </Typography>
                      }
                    />
                    <Chip
                      size="small"
                      label={`${player.distance}m`}
                      sx={{ fontSize: 10, height: 20, bgcolor: 'var(--bk-p-a10)', color: 'var(--bk-primary)', fontWeight: 700 }}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Box sx={{ p: 2, textAlign: 'center', bgcolor: 'var(--bk-bg)', borderRadius: 2, border: '1px dashed var(--bk-border)', mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'var(--bk-muted)', display: 'block' }}>
                  Nenhum jogador encontrado nas proximidades.
                </Typography>
              </Box>
            )}

            <Typography variant="caption" sx={{ color: 'var(--bk-muted)', display: 'block', mt: 1.5, mb: 0.5, fontWeight: 600 }}>
              OU DIGITE A CHAVE PIX / TELEFONE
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
              InputProps={{ startAdornment: <InputAdornment position="start" sx={{ fontSize: 12 }}>📱</InputAdornment> }}
            />
          </Box>
        )}

        {(mode === 'pay' || mode === 'charge') && (
          <Box py={1}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'var(--bk-bg)', border: '1px solid var(--bk-border)', mb: 2 }}>
              <Typography variant="caption" sx={{ color: 'var(--bk-muted)', display: 'block' }}>
                {mode === 'pay' ? 'PAGANDO PARA' : 'COBRANDO DE'}
              </Typography>
              <Typography variant="body2" fontWeight={800} sx={{ color: 'var(--bk-primary)' }}>
                {selectedPlayer ? selectedPlayer.name : customPhone}
              </Typography>
              {selectedPlayer?.phoneNumber && (
                <Typography variant="caption" sx={{ color: 'var(--bk-muted)' }}>
                  Tel: {selectedPlayer.phoneNumber}
                </Typography>
              )}
            </Box>

            <TextField
              autoFocus
              label="Valor (R$ / $)"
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
                  ? `Saldo máximo disponível: ${formatCurrency(maxBank)}`
                  : mode === 'pay'
                  ? `Saldo bancário: ${formatCurrency(maxBank)}`
                  : 'O destinatário receberá uma notificação para pagar.'
              }
              InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            />

            {error && <Alert severity="error" sx={{ mt: 1.5, py: 0.25, fontSize: 12 }}>{error}</Alert>}
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 2, pb: 2, gap: 0.75 }}>
        {mode === 'select' ? (
          <>
            <Button onClick={handleClose} variant="outlined" size="small" sx={CANCEL_SX}>
              Cancelar
            </Button>
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<SendIcon sx={{ fontSize: 16 }} />}
              disabled={!selectedPlayer && !customPhone.trim()}
              onClick={() => {
                setMode('pay');
                setError('');
              }}
            >
              PIX Pagar
            </Button>
            <Button
              variant="contained"
              color="secondary"
              size="small"
              startIcon={<RequestQuoteIcon sx={{ fontSize: 16 }} />}
              disabled={!selectedPlayer && !customPhone.trim()}
              onClick={() => {
                setMode('charge');
                setError('');
              }}
              sx={{ bgcolor: 'var(--bk-alt)', color: '#0B0F17', '&:hover': { bgcolor: '#22D3EE' } }}
            >
              Cobrar
            </Button>
          </>
        ) : (
          <>
            <Button
              onClick={() => {
                setMode('select');
                setError('');
              }}
              disabled={submitting}
              variant="outlined"
              size="small"
              sx={CANCEL_SX}
            >
              Voltar
            </Button>
            <Button
              variant="contained"
              color={mode === 'pay' ? 'primary' : 'secondary'}
              size="small"
              onClick={handleActionSubmit}
              disabled={!isAmountValid || submitting}
              startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : mode === 'pay' ? <SendIcon /> : <RequestQuoteIcon />}
            >
              {submitting ? 'Enviando…' : mode === 'pay' ? 'Confirmar PIX' : 'Enviar Cobrança'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default PixModal;
