export interface Tab {
  id: string;
  title: string;
  url: string;
  isPinned: boolean;
  content?: React.ReactNode;
}

export interface TabsState {
  tabs: Tab[];
  activeTabId: string | null;
  visibleTabs: Tab[];
  hiddenTabs: Tab[];
}

export interface TabsContextType {
  state: TabsState;
  addTab: (tab: Omit<Tab, 'id'>) => void;
  removeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  togglePinTab: (id: string) => void;
  renameTab: (id: string, newTitle: string) => void;
  reorderTabs: (activeId: string, overId: string) => void;
  updateVisibleTabs: (containerWidth: number) => void;
}