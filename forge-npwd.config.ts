import App from './src/App';
import { AppIcon } from './icon';
import { BankingWidget } from './src/widgets/BankingWidget';

interface Settings {
  language: 'en';
}

export const path = '/bankingapp';
export default (settings: Settings) => ({
  id: 'BANKING_APP',
  path,
  nameLocale: 'Banking App',
  color: '#E2F4ED',
  backgroundColor: '#0D3D2B',
  icon: AppIcon,
  app: App,
  homeWidgets: [{
    id: 'summary',
    name: 'Resumo bancário',
    description: 'Saldo, dinheiro, PIX e movimentações recentes.',
    sizes: [
      { width: 2, height: 1, label: 'Compacto 2×1' },
      { width: 4, height: 1, label: 'Resumo 4×1' },
      { width: 4, height: 2, label: 'Completo 4×2' },
    ],
    Component: BankingWidget,
    path,
  }],
});
