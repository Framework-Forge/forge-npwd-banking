import React, { useState } from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import { useRecoilState, useRecoilValue } from 'recoil';
import { pixInvoiceAtom, balanceAtom } from '../atoms/banking';
import { useBanking } from '../hooks/useBanking';
import { formatCurrency } from '../utils/currency';

export const PixInvoiceModal: React.FC = () => {
  const [invoice, setInvoice] = useRecoilState(pixInvoiceAtom);
  const balance = useRecoilValue(balanceAtom);
  const { payPixInvoice, rejectPixInvoice } = useBanking();
  const [paying, setPaying] = useState(false);

  if (!invoice) return null;

  const maxBank = balance?.bank ?? 0;
  const canAfford = maxBank >= invoice.amount;

  const handlePay = async () => {
    if (!canAfford || paying) return;
    setPaying(true);
    const ok = await payPixInvoice(invoice.id);
    setPaying(false);
    if (ok) {
      setInvoice(null);
    }
  };

  const handleReject = async () => {
    if (paying) return;
    await rejectPixInvoice(invoice.id);
    setInvoice(null);
  };

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: 'rgba(11, 15, 23, 0.92)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2.5,
        animation: 'fadeIn 0.2s ease-in-out',
        '@keyframes fadeIn': {
          from: { opacity: 0, transform: 'scale(0.96)' },
          to: { opacity: 1, transform: 'scale(1)' },
        },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 320,
          bgcolor: '#151D2A',
          border: '1px solid #222F43',
          borderRadius: 4,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.7), 0 0 20px rgba(16, 185, 129, 0.2)',
          p: 2.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Badge Header */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            px: 1.5,
            py: 0.5,
            bgcolor: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: 20,
            mb: 1.75,
          }}
        >
          <QrCode2Icon sx={{ color: '#10B981', fontSize: 16 }} />
          <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Cobrança PIX
          </Typography>
        </Box>

        {/* QR Code Graphical Box */}
        <Box
          sx={{
            position: 'relative',
            width: 130,
            height: 130,
            bgcolor: '#0B0F17',
            border: '2px dashed #10B981',
            borderRadius: 3,
            display: 'grid',
            placeItems: 'center',
            p: 1.5,
            mb: 2,
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.15) inset',
          }}
        >
          <QrCode2Icon sx={{ fontSize: 95, color: '#F8FAFC' }} />
        </Box>

        {/* Amount */}
        <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>
          Valor Solicitado
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 900, color: '#10B981', my: 0.5, letterSpacing: '-0.02em' }}>
          {formatCurrency(invoice.amount)}
        </Typography>

        {/* Requester Info */}
        <Box sx={{ width: '100%', bgcolor: '#0B0F17', p: 1.25, borderRadius: 2.5, border: '1px solid #222F43', my: 1.5 }}>
          <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontSize: 11 }}>
            Cobrado por:
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800, color: '#F8FAFC' }}>
            {invoice.requesterName}
          </Typography>
          {invoice.requesterPhone && (
            <Typography variant="caption" sx={{ color: '#06B6D4', fontWeight: 700, display: 'block', mt: 0.25 }}>
              📱 {invoice.requesterPhone}
            </Typography>
          )}
        </Box>

        {/* Balance Status */}
        <Typography variant="caption" sx={{ color: canAfford ? '#94A3B8' : '#F43F5E', mb: 2, display: 'block', fontWeight: 600 }}>
          {canAfford
            ? `Seu saldo bancário: ${formatCurrency(maxBank)}`
            : `Saldo insuficiente! Você tem ${formatCurrency(maxBank)}`}
        </Typography>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, width: '100%' }}>
          <Button
            variant="outlined"
            onClick={handleReject}
            disabled={paying}
            startIcon={<CloseIcon />}
            sx={{
              flex: 1,
              minWidth: 0,
              backgroundColor: 'rgba(21, 29, 42, 0.9) !important',
              border: '1px solid #222F43 !important',
              color: '#94A3B8 !important',
              borderRadius: 2.5,
              fontWeight: 800,
              fontSize: '0.8rem',
              py: 1.1,
              textTransform: 'uppercase',
              '&:hover': {
                backgroundColor: 'rgba(244, 63, 94, 0.15) !important',
                border: '1px solid #F43F5E !important',
                color: '#F43F5E !important',
              },
            }}
          >
            Recusar
          </Button>

          <Button
            variant="contained"
            onClick={handlePay}
            disabled={!canAfford || paying}
            startIcon={paying ? <CircularProgress size={16} color="inherit" /> : <CheckCircleIcon />}
            sx={{
              flex: 1.2,
              minWidth: 0,
              background: 'linear-gradient(135deg, #059669, #10B981) !important',
              backgroundColor: '#10B981 !important',
              color: '#0B0F17 !important',
              fontWeight: 800,
              fontSize: '0.8rem',
              py: 1.1,
              borderRadius: 2.5,
              textTransform: 'uppercase',
              boxShadow: '0 2px 10px rgba(16, 185, 129, 0.35)',
              '&:hover': {
                background: 'linear-gradient(135deg, #10B981, #34D399) !important',
                backgroundColor: '#34D399 !important',
                color: '#0B0F17 !important',
              },
              '&.Mui-disabled': {
                background: 'rgba(255, 255, 255, 0.08) !important',
                backgroundColor: 'rgba(255, 255, 255, 0.08) !important',
                color: 'rgba(255, 255, 255, 0.3) !important',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              },
            }}
          >
            {paying ? 'Pagando…' : 'Pagar PIX'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default PixInvoiceModal;
