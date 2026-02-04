// Export all individual icon components
export { DashboardIcon } from './DashboardIcon';
export { BankingIcon } from './BankingIcon';
export { TelefonieIcon } from './TelefonieIcon';
export { AccountingIcon } from './AccountingIcon';
export { VerkaufIcon } from './VerkaufIcon';
export { StatistikIcon } from './StatistikIcon';
export { PostOfficeIcon } from './PostOfficeIcon';
export { AdministrationIcon } from './AdministrationIcon';
export { HelpIcon } from './HelpIcon';
export { WarenbestandIcon } from './WarenbestandIcon';
export { AuswahllistenIcon } from './AuswahllistenIcon';
export { EinkaufIcon } from './EinkaufIcon';
export { RechnungIcon } from './RechnungIcon';
export { LagerverwaltungIcon } from './LagerverwaltungIcon';
export { HomeIcon } from './HomeIcon';
export { DefaultIcon } from './DefaultIcon';
export { PinIcon } from './PinIcon';

// Import for utility function
import React from 'react';
import { DashboardIcon } from './DashboardIcon';
import { BankingIcon } from './BankingIcon';
import { TelefonieIcon } from './TelefonieIcon';
import { AccountingIcon } from './AccountingIcon';
import { VerkaufIcon } from './VerkaufIcon';
import { StatistikIcon } from './StatistikIcon';
import { PostOfficeIcon } from './PostOfficeIcon';
import { AdministrationIcon } from './AdministrationIcon';
import { HelpIcon } from './HelpIcon';
import { WarenbestandIcon } from './WarenbestandIcon';
import { AuswahllistenIcon } from './AuswahllistenIcon';
import { EinkaufIcon } from './EinkaufIcon';
import { RechnungIcon } from './RechnungIcon';
import { LagerverwaltungIcon } from './LagerverwaltungIcon';
import { HomeIcon } from './HomeIcon';
import { DefaultIcon } from './DefaultIcon';

export const getIconForUrl = (url: string): React.ReactNode => {
  if (url.includes('dashboard')) return <DashboardIcon />;
  if (url.includes('banking')) return <BankingIcon />;
  if (url.includes('telefonie')) return <TelefonieIcon />;
  if (url.includes('accounting')) return <AccountingIcon />;
  if (url.includes('verkauf')) return <VerkaufIcon />;
  if (url.includes('statistik')) return <StatistikIcon />;
  if (url.includes('post-office')) return <PostOfficeIcon />;
  if (url.includes('administration')) return <AdministrationIcon />;
  if (url.includes('help')) return <HelpIcon />;
  if (url.includes('warenbestand')) return <WarenbestandIcon />;
  if (url.includes('auswahllisten')) return <AuswahllistenIcon />;
  if (url.includes('einkauf')) return <EinkaufIcon />;
  if (url.includes('rechnung')) return <RechnungIcon />;
  if (url.includes('lagerverwaltung')) return <LagerverwaltungIcon />;
  if (url === '/') return <HomeIcon />;
  return <DefaultIcon />;
};

