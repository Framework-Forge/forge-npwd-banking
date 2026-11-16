import React from 'react';
import { useSetRecoilState } from 'recoil';
import { activePageAtom } from '../atoms/banking';
import styled from '@emotion/styled';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import SendIcon from '@mui/icons-material/Send';

interface ActionButtonsProps {
  disabled?: boolean;
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.35rem;
  margin-bottom: 0.75rem;
  flex-shrink: 0;
`;

const ActionBtn = styled.button<{ color: string; bg: string; border: string; isDisabled?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.65rem 0.2rem;
  border-radius: 12px;
  border: 1px solid ${({ border }) => border};
  background: ${({ bg }) => bg};
  color: ${({ color, isDisabled }) => (isDisabled ? 'var(--bk-disabled)' : color)};
  cursor: ${({ isDisabled }) => (isDisabled ? 'not-allowed' : 'pointer')};
  font-weight: 700;
  font-size: 0.65rem;
  letter-spacing: 0.01em;
  transition: all 0.18s ease;

  &:hover {
    ${({ isDisabled }) =>
      !isDisabled &&
      `transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); opacity: 0.92;`
    }
  }
`;

const ActionButtons: React.FC<ActionButtonsProps> = ({ disabled = false }) => {
  const setActivePage = useSetRecoilState(activePageAtom);

  return (
    <Grid>
      <ActionBtn
        color="var(--bk-text)"
        bg="var(--bk-surface)"
        border="var(--bk-border)"
        isDisabled={disabled}
        onClick={() => !disabled && setActivePage('transactions')}
      >
        <ReceiptLongIcon style={{ fontSize: '1.1rem', color: 'var(--bk-primary)' }} />
        Extrato
      </ActionBtn>

      <ActionBtn
        color="var(--bk-text)"
        bg="var(--bk-surface)"
        border="var(--bk-border)"
        isDisabled={disabled}
        onClick={() => !disabled && setActivePage('atm')}
      >
        <LocationOnIcon style={{ fontSize: '1.1rem', color: 'var(--bk-primary)' }} />
        ATMs
      </ActionBtn>

      <ActionBtn
        color="var(--bk-alt)"
        bg="rgba(6, 182, 212, 0.12)"
        border="rgba(6, 182, 212, 0.3)"
        isDisabled={disabled}
        onClick={() => !disabled && setActivePage('pix')}
      >
        <QrCodeScannerIcon style={{ fontSize: '1.1rem', color: 'var(--bk-alt)' }} />
        PIX
      </ActionBtn>

      <ActionBtn
        color="#0B0F17"
        bg="var(--bk-grad)"
        border="transparent"
        isDisabled={disabled}
        onClick={() => !disabled && setActivePage('transfer')}
      >
        <SendIcon style={{ fontSize: '1.1rem' }} />
        Enviar
      </ActionBtn>
    </Grid>
  );
};

export default ActionButtons;
