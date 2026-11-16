import React, { useEffect, useState } from 'react';
import { useRecoilValue } from 'recoil';
import {
  transactionsAtom,
  transactionsLoadingAtom,
  activePageAtom,
  atmLocationsAtom,
  atmLoadingAtom,
} from '../atoms/banking';
import { Skeleton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import NavigationIcon from '@mui/icons-material/Navigation';
import TransactionItem from './TransactionItem';
import styled from '@emotion/styled';
import { formatCurrency } from '../utils/currency';
import { useBanking } from '../hooks/useBanking';
import { AtmLocation } from '../types';

interface Props {
  onRefresh: () => void;
  limit?: number;
  showAtm?: boolean;
}

const Wrapper = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.4rem;
  flex-shrink: 0;
`;

const SectionTitle = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--bk-muted);
`;

const RefreshBtn = styled.button<{ spinning?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  color: var(--bk-muted);
  display: flex;
  align-items: center;
  padding: 3px;
  border-radius: 6px;
  transition: all 0.2s;

  & svg {
    transition: transform 0.4s;
    ${({ spinning }) => spinning && `transform: rotate(180deg);`}
  }

  &:hover {
    color: var(--bk-alt);
    background: var(--bk-p-a08);
  }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
  flex-shrink: 0;
`;

const FilterChip = styled.button<{ active: boolean }>`
  flex: 1;
  padding: 0.35rem 0.2rem;
  border-radius: 8px;
  border: 1px solid ${({ active }) => (active ? 'var(--bk-primary)' : 'var(--bk-border)')};
  background: ${({ active }) => (active ? 'var(--bk-p-a14)' : 'var(--bk-surface)')};
  color: ${({ active }) => (active ? 'var(--bk-primary)' : 'var(--bk-muted)')};
  font-size: 0.63rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  &:hover {
    background: var(--bk-p-a08);
    color: var(--bk-text);
  }
`;

const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  gap: 0.625rem;
`;

const EmptyHex = styled.div`
  width: 36px;
  height: 36px;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  background: var(--bk-p-a10);
`;

const EmptyText = styled.p`
  color: var(--bk-muted);
  font-size: 0.78rem;
  margin: 0;
  text-align: center;
`;

const SpendingSummary = styled.div`
  display: flex;
  gap: 0.5rem;
  padding-top: 0.5rem;
  margin-top: 0.375rem;
  border-top: 1px solid var(--bk-border);
  flex-shrink: 0;
`;

const StatCard = styled.div`
  flex: 1;
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  padding: 0.45rem 0.625rem;
`;

const StatLabel = styled.div`
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--bk-muted);
  margin-bottom: 0.1rem;
`;

const StatValue = styled.div<{ credit?: boolean }>`
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ credit }) => (credit ? 'var(--bk-credit)' : 'var(--bk-debit)')};
`;

const AtmCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.35rem;
  margin-bottom: 0.35rem;
  background: var(--bk-surface);
  border: 1px solid var(--bk-border);
  border-radius: 10px;
  gap: 0.5rem;

  &:last-of-type {
    margin-bottom: 0;
  }
`;

const AtmLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  flex: 1;
`;

const AtmIcon = styled.div<{ isBank?: boolean }>`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: ${({ isBank }) => (isBank ? 'rgba(16, 185, 129, 0.15)' : 'rgba(6, 182, 212, 0.15)')};
  border: 1px solid ${({ isBank }) => (isBank ? 'rgba(16, 185, 129, 0.3)' : 'rgba(6, 182, 212, 0.3)')};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ isBank }) => (isBank ? 'var(--bk-primary)' : 'var(--bk-alt)')};
`;

const AtmName = styled.div`
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--bk-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const AtmArea = styled.div`
  font-size: 0.63rem;
  color: var(--bk-muted);
  margin-top: 0.05rem;
`;

const AtmRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
`;

const TypeBadge = styled.span<{ isBank?: boolean }>`
  font-size: 0.52rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1px 4px;
  border-radius: 4px;
  color: ${({ isBank }) => (isBank ? 'var(--bk-primary)' : 'var(--bk-alt)')};
  background: ${({ isBank }) => (isBank ? 'var(--bk-p-a14)' : 'rgba(6, 182, 212, 0.12)')};
  border: 1px solid ${({ isBank }) => (isBank ? 'var(--bk-p-a22)' : 'rgba(6, 182, 212, 0.22)')};
  margin-right: 0.25rem;
  flex-shrink: 0;
`;

const AtmDistance = styled.div<{ near: boolean }>`
  font-size: 0.68rem;
  font-weight: 700;
  color: ${({ near }) => (near ? 'var(--bk-credit)' : 'var(--bk-muted)')};
  background: ${({ near }) => (near ? 'var(--bk-crd-a10)' : 'var(--bk-p-a08)')};
  border: 1px solid ${({ near }) => (near ? 'var(--bk-crd-a22)' : 'var(--bk-border)')};
  padding: 2px 6px;
  border-radius: 6px;
  flex-shrink: 0;
`;

const GpsBtn = styled.button`
  background: var(--bk-grad);
  border: none;
  color: #0B0F17;
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 4px 7px;
  border-radius: 6px;
  font-size: 0.62rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
  }
`;

const SkeletonRow: React.FC = () => (
  <div style={{ padding: '0.55rem 0', borderBottom: '1px solid var(--bk-border)' }}>
    <Skeleton variant="rounded" width={66} height={15} sx={{ mb: 0.5 }} />
    <Skeleton variant="text" width={140} height={14} />
    <Skeleton variant="text" width={80} height={12} />
  </div>
);

const TransactionList: React.FC<Props> = ({ onRefresh, limit, showAtm }) => {
  const transactions = useRecoilValue(transactionsAtom);
  const loading      = useRecoilValue(transactionsLoadingAtom);
  const atmLocations = useRecoilValue(atmLocationsAtom);
  const atmLoading   = useRecoilValue(atmLoadingAtom);
  const activePage   = useRecoilValue(activePageAtom);
  const { fetchAtmLocations, setWaypoint } = useBanking();

  const [atmFilter, setAtmFilter] = useState<'all' | 'atm' | 'bank'>('all');

  const isAtmMode = showAtm ?? activePage === 'atm';

  useEffect(() => {
    if (isAtmMode && atmLocations.length === 0) {
      fetchAtmLocations();
    }
  }, [isAtmMode]);

  const displayedTransactions = limit ? transactions.slice(0, limit) : transactions;

  const filteredLocations = atmLocations.filter((loc) => {
    if (atmFilter === 'all') return true;
    return loc.type === atmFilter;
  });

  const totalReceived = transactions
    .filter((tx) => tx.type === 'deposit' || tx.type === 'transfer_in')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalSpent = transactions
    .filter((tx) => tx.type === 'withdrawal' || tx.type === 'transfer_out')
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <Wrapper>
      {!isAtmMode ? (
        <>
          <SectionHeader>
            <SectionTitle>{limit ? 'Últimas Transações' : 'Extrato de Transações'}</SectionTitle>
            <RefreshBtn spinning={loading} onClick={loading ? undefined : onRefresh} title="Atualizar">
              <RefreshIcon style={{ fontSize: '1rem' }} />
            </RefreshBtn>
          </SectionHeader>

          <ScrollArea>
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
            ) : displayedTransactions.length === 0 ? (
              <EmptyState>
                <EmptyHex />
                <EmptyText>Nenhuma transação registrada</EmptyText>
              </EmptyState>
            ) : (
              displayedTransactions.map((tx) => <TransactionItem key={tx.id} tx={tx} />)
            )}
          </ScrollArea>

          {!loading && transactions.length > 0 && !limit && (
            <SpendingSummary>
              <StatCard>
                <StatLabel>Entradas</StatLabel>
                <StatValue credit>+{formatCurrency(totalReceived)}</StatValue>
              </StatCard>
              <StatCard>
                <StatLabel>Saídas</StatLabel>
                <StatValue>−{formatCurrency(totalSpent)}</StatValue>
              </StatCard>
            </SpendingSummary>
          )}
        </>
      ) : (
        <>
          <SectionHeader>
            <SectionTitle>Rede Bancária & ATMs</SectionTitle>
            <RefreshBtn onClick={atmLoading ? undefined : fetchAtmLocations} title="Atualizar distância">
              <RefreshIcon style={{ fontSize: '1rem' }} />
            </RefreshBtn>
          </SectionHeader>

          <FilterBar>
            <FilterChip active={atmFilter === 'all'} onClick={() => setAtmFilter('all')}>
              Todos ({atmLocations.length})
            </FilterChip>
            <FilterChip active={atmFilter === 'atm'} onClick={() => setAtmFilter('atm')}>
              🏧 Caixas ATMs ({atmLocations.filter((l) => l.type === 'atm').length})
            </FilterChip>
            <FilterChip active={atmFilter === 'bank'} onClick={() => setAtmFilter('bank')}>
              🏦 Agências ({atmLocations.filter((l) => l.type === 'bank').length})
            </FilterChip>
          </FilterBar>

          <ScrollArea>
            {atmLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} style={{ padding: '0.625rem 0', borderBottom: '1px solid var(--bk-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Skeleton variant="rounded" width={30} height={30} sx={{ borderRadius: '8px', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <Skeleton variant="text" width={120} height={16} />
                    <Skeleton variant="text" width={80} height={13} />
                  </div>
                  <Skeleton variant="rounded" width={55} height={22} sx={{ borderRadius: '6px' }} />
                </div>
              ))
            ) : filteredLocations.length === 0 ? (
              <EmptyState>
                <EmptyHex />
                <EmptyText>Nenhum local encontrado nesta categoria</EmptyText>
              </EmptyState>
            ) : (
              filteredLocations.map((atm: AtmLocation) => {
                const isBank = atm.type === 'bank';
                return (
                  <AtmCard key={atm.id}>
                    <AtmLeft>
                      <AtmIcon isBank={isBank}>
                        {isBank ? (
                          <AccountBalanceIcon style={{ fontSize: '1rem' }} />
                        ) : (
                          <LocalAtmIcon style={{ fontSize: '1rem' }} />
                        )}
                      </AtmIcon>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <TypeBadge isBank={isBank}>
                            {isBank ? 'Agência' : 'ATM'}
                          </TypeBadge>
                          <AtmName>{atm.name}</AtmName>
                        </div>
                        <AtmArea>{atm.area}</AtmArea>
                      </div>
                    </AtmLeft>

                    <AtmRight>
                      <AtmDistance near={atm.distance <= 150}>
                        {atm.distance}m
                      </AtmDistance>
                      <GpsBtn onClick={() => setWaypoint(atm)} title="Marcar localização no GPS">
                        <NavigationIcon style={{ fontSize: '0.75rem' }} />
                        GPS
                      </GpsBtn>
                    </AtmRight>
                  </AtmCard>
                );
              })
            )}
          </ScrollArea>
        </>
      )}
    </Wrapper>
  );
};

export default TransactionList;
