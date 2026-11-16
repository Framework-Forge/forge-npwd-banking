import React, { useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { balanceAtom, activePageAtom, themeAtom, ActivePage } from '../atoms/banking';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import SettingsIcon from '@mui/icons-material/Settings';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styled from '@emotion/styled';
import bhrpLogo from '../bhrplogo.png';

export const HEADER_HEIGHT = '3.5rem';

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: ${HEADER_HEIGHT};
  padding: 0 0.875rem 0 1rem;
  background-color: var(--bk-surface);
  border-bottom: 1px solid var(--bk-border);
  flex-shrink: 0;
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BackBtn = styled.button`
  background: none;
  border: none;
  color: var(--bk-primary);
  display: flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.78rem;
  transition: all 0.15s;

  &:hover {
    background: var(--bk-p-a10);
    color: var(--bk-alt);
  }
`;

const AppTitle = styled.span`
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--bk-text);
  letter-spacing: 0.01em;
`;

const AccountRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

const CitizenId = styled.span`
  font-size: 0.66rem;
  color: var(--bk-muted);
  font-family: monospace;
  letter-spacing: 0.04em;
`;

const CopyButton = styled.button`
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: var(--bk-muted);
  display: flex;
  align-items: center;
  border-radius: 4px;
  transition: all 0.2s;
  position: relative;

  &:hover {
    color: var(--bk-primary);
    background: var(--bk-p-a10);
  }
`;

const Tooltip = styled.span<{ visible: boolean }>`
  position: absolute;
  bottom: calc(100% + 4px);
  right: 0;
  background: var(--bk-primary);
  color: var(--bk-bg);
  font-size: 0.62rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transition: opacity 0.15s;
`;

const PAGE_TITLES: Record<ActivePage, string> = {
  home: 'Forge Banking',
  pix: 'Área PIX',
  transfer: 'Transferir Dinheiro',
  transactions: 'Extrato de Transações',
  atm: 'Caixas Eletrônicos',
  settings: 'Configurações',
};

const Header: React.FC = () => {
  const balance = useRecoilValue(balanceAtom);
  const theme = useRecoilValue(themeAtom);
  const [activePage, setActivePage] = useRecoilState(activePageAtom);
  const citizenId = balance?.citizenid;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!citizenId) return;
    navigator.clipboard.writeText(citizenId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Container>
      <BrandRow>
        {activePage !== 'home' ? (
          <BackBtn onClick={() => setActivePage('home')}>
            <ArrowBackIcon sx={{ fontSize: '1rem' }} />
            Voltar
          </BackBtn>
        ) : (
          <>
            <img src={bhrpLogo} alt="Logo" style={{ height: '28px', width: '28px', objectFit: 'contain' }} />
            <AppTitle>Forge Banking</AppTitle>
          </>
        )}
      </BrandRow>

      {activePage !== 'home' ? (
        <AppTitle style={{ fontWeight: 800, fontSize: '0.85rem' }}>{PAGE_TITLES[activePage]}</AppTitle>
      ) : (
        <AccountRow>
          {citizenId && (
            <>
              <CitizenId>#{citizenId}</CitizenId>
              <CopyButton onClick={handleCopy} title="Copiar ID da conta">
                {copied ? (
                  <CheckIcon sx={{ fontSize: '0.82rem', color: 'var(--bk-primary)' }} />
                ) : (
                  <ContentCopyIcon sx={{ fontSize: '0.82rem' }} />
                )}
                <Tooltip visible={copied}>Copiado!</Tooltip>
              </CopyButton>
            </>
          )}
          <CopyButton onClick={() => setActivePage('settings')} title="Configurações">
            <SettingsIcon sx={{ fontSize: '0.9rem' }} />
          </CopyButton>
        </AccountRow>
      )}
    </Container>
  );
};

export default Header;
