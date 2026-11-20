import React from 'react';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { activePageAtom, balanceHiddenAtom } from '../atoms/banking';
import styled from '@emotion/styled';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Typography } from '@mui/material';

const CardSection = styled.div`
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 14px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const SectionLabel = styled.div`
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--bk-muted);
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
`;

const ToggleRow = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bk-bg);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  padding: 0.75rem 0.875rem;
  cursor: pointer;
  transition: border-color 0.18s;
  &:hover { border-color: var(--bk-primary); }
`;

const ToggleLabel = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--bk-text);
`;

const TogglePill = styled.div<{ on: boolean }>`
  width: 36px;
  height: 20px;
  border-radius: 10px;
  background: ${({ on }) => (on ? 'var(--bk-grad)' : 'var(--bk-border)')};
  position: relative;
  transition: background 0.2s;
  flex-shrink: 0;

  &::after {
    content: '';
    position: absolute;
    top: 3px;
    left: ${({ on }) => (on ? '19px' : '3px')};
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
    transition: left 0.2s;
  }
`;

export const SettingsPage: React.FC = () => {
  const [balanceHidden, setBalanceHidden] = useRecoilState(balanceHiddenAtom);

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', pt: 1 }}>
      <CardSection>
        <SectionLabel>
          {balanceHidden
            ? <VisibilityOffIcon sx={{ fontSize: '0.8rem' }} />
            : <VisibilityIcon sx={{ fontSize: '0.8rem' }} />
          }
          Privacidade & Segurança
        </SectionLabel>
        <ToggleRow onClick={() => setBalanceHidden((v) => !v)}>
          <ToggleLabel>Ocultar Saldo Bancário</ToggleLabel>
          <TogglePill on={balanceHidden} />
        </ToggleRow>
      </CardSection>

      <Typography variant="caption" sx={{ color: 'var(--bk-muted)', textAlign: 'center', mt: 'auto', pb: 2 }}>
        Forge Banking v1.0 · Desenvolvido para FiveM
      </Typography>
    </Box>
  );
};

export default SettingsPage;
