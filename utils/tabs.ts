import { Tab } from '@/types/tabs';

const STORAGE_KEY = 'tabs-state';

const TABS_CONFIG = [
  { id: '1', title: 'Dashboard', url: '/dashboard', isPinned: true },
  { id: '2', title: 'Banking', url: '/banking', isPinned: false },
  { id: '3', title: 'Telefonie', url: '/telefonie', isPinned: false },
  { id: '4', title: 'Accounting', url: '/accounting', isPinned: false },
  { id: '5', title: 'Verkauf', url: '/verkauf', isPinned: false },
  { id: '6', title: 'Statistik', url: '/statistik', isPinned: false },
  { id: '7', title: 'Post Office', url: '/post-office', isPinned: false },
  { id: '8', title: 'Administration', url: '/administration', isPinned: false },
  { id: '9', title: 'Help', url: '/help', isPinned: false },
  { id: '10', title: 'Warenbestand', url: '/warenbestand', isPinned: false },
  { id: '11', title: 'Auswahllisten', url: '/auswahllisten', isPinned: false },
  { id: '12', title: 'Einkauf', url: '/einkauf', isPinned: false },
  { id: '13', title: 'Rechnung', url: '/rechnung', isPinned: false },
  { id: '14', title: 'Lagerverwaltung', url: '/lagerverwaltung', isPinned: false },
] as const;

export const saveTabsToStorage = (tabs: Tab[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
  } catch (error) {
    console.error('Failed to save tabs to localStorage:', error);
  }
};

export const loadTabsFromStorage = (): Tab[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getDefaultTabs();
  } catch (error) {
    console.error('Failed to load tabs from localStorage:', error);
    return getDefaultTabs();
  }
};

export const getDefaultTabs = (): Tab[] =>
  TABS_CONFIG.map(tab => ({ ...tab }));

export const getAvailablePages = (): Array<{ title: string; url: string }> => [
  ...TABS_CONFIG.map(({ title, url }) => ({ title, url })),
  { title: 'Home', url: '/' },
];

export const calculateTabWidth = (title: string): number => {
  const baseWidth = 40;
  const charWidth = 8;
  const minWidth = 120;
  const maxWidth = 200;

  const calculatedWidth = baseWidth + (title.length * charWidth);
  return Math.max(minWidth, Math.min(maxWidth, calculatedWidth));
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};