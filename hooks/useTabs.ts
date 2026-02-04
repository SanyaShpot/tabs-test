import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Tab, TabsState } from '@/types/tabs';
import {
  saveTabsToStorage,
  loadTabsFromStorage,
  calculateTabWidth,
  generateId,
} from '@/utils/tabs';

const CONTAINER_PADDING = 100;

export const useTabs = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [state, setState] = useState<TabsState>({
    tabs: [],
    activeTabId: null,
    visibleTabs: [],
    hiddenTabs: [],
  });

  useEffect(() => {
    const savedTabs = loadTabsFromStorage();
    setState(prev => ({
      ...prev,
      tabs: savedTabs,
      activeTabId: savedTabs[0]?.id || null,
    }));
  }, []);

  useEffect(() => {
    if (state.tabs.length > 0) {
      saveTabsToStorage(state.tabs);
    }
  }, [state.tabs]);

  useEffect(() => {
    if (state.tabs.length > 0 && pathname) {
      const activeTab = state.tabs.find(tab => tab.url === pathname);
      if (activeTab && activeTab.id !== state.activeTabId) {
        setState(prev => ({
          ...prev,
          activeTabId: activeTab.id,
        }));
      }
    }
  }, [pathname, state.tabs, state.activeTabId]);

  const addTab = useCallback(
    (tabData: Omit<Tab, 'id'>) => {
      const newTab: Tab = {
        ...tabData,
        id: generateId(),
      };

      setState(prev => ({
        ...prev,
        tabs: [...prev.tabs, newTab],
      }));
    },
    []
  );

  const removeTab = useCallback((id: string) => {
    setState(prev => {
      const newTabs = prev.tabs.filter(tab => tab.id !== id);
      let newActiveId = prev.activeTabId;

      if (prev.activeTabId === id) {
        const currentIndex = prev.tabs.findIndex(tab => tab.id === id);
        const nextTab = newTabs[currentIndex] || newTabs[currentIndex - 1] || newTabs[0];
        newActiveId = nextTab?.id || null;
      }

      return {
        ...prev,
        tabs: newTabs,
        activeTabId: newActiveId,
      };
    });
  }, []);

  const setActiveTab = useCallback((id: string) => {
    const tab = state.tabs.find(t => t.id === id);
    if (tab) {
      setState(prev => ({
        ...prev,
        activeTabId: id,
      }));
      router.push(tab.url);
    }
  }, [state.tabs, router]);

  const togglePinTab = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      tabs: prev.tabs.map(tab =>
        tab.id === id ? { ...tab, isPinned: !tab.isPinned } : tab
      ),
    }));
  }, []);

  const renameTab = useCallback((id: string, newTitle: string) => {
    setState(prev => ({
      ...prev,
      tabs: prev.tabs.map(tab =>
        tab.id === id ? { ...tab, title: newTitle } : tab
      ),
    }));
  }, []);

  const reorderTabs = useCallback((activeId: string, overId: string) => {
    setState(prev => {
      const tabs = [...prev.tabs];
      const activeIndex = tabs.findIndex(tab => tab.id === activeId);
      const overIndex = tabs.findIndex(tab => tab.id === overId);

      if (activeIndex === -1 || overIndex === -1) return prev;

      const activeTab = tabs[activeIndex];
      const overTab = tabs[overIndex];

      if (activeTab.isPinned !== overTab.isPinned) return prev;

      tabs.splice(activeIndex, 1);
      tabs.splice(overIndex, 0, activeTab);

      return {
        ...prev,
        tabs,
      };
    });
  }, []);

  const updateVisibleTabs = useCallback((containerWidth: number) => {
    if (!containerWidth || state.tabs.length === 0) return;

    let currentWidth = 0;
    const visibleTabs: Tab[] = [];
    const hiddenTabs: Tab[] = [];
    let hasOverflowTab = false;

    const pinnedTabs = state.tabs.filter(tab => tab.isPinned);
    const unpinnedTabs = state.tabs.filter(tab => !tab.isPinned);

    [...pinnedTabs, ...unpinnedTabs].forEach(tab => {
      const tabWidth = calculateTabWidth(tab.title);
      const availableWidth = containerWidth - CONTAINER_PADDING;

      if (!hasOverflowTab && currentWidth + tabWidth > availableWidth) {
        visibleTabs.push(tab);
        hasOverflowTab = true;
        return;
      }

      if (!hasOverflowTab) {
        visibleTabs.push(tab);
        currentWidth += tabWidth;
      } else {
        hiddenTabs.push(tab);
      }
    });

    setState(prev => ({
      ...prev,
      visibleTabs,
      hiddenTabs,
    }));
  }, [state.tabs]);

  const resetToDefaults = useCallback(() => {
    localStorage.removeItem('tabs-state');
    const defaultTabs = loadTabsFromStorage();
    setState(prev => ({
      ...prev,
      tabs: defaultTabs,
      activeTabId: defaultTabs[0]?.id || null,
    }));
    if (defaultTabs[0]?.url) {
      router.push(defaultTabs[0].url);
    }
  }, [router]);

  return {
    state,
    addTab,
    removeTab,
    setActiveTab,
    togglePinTab,
    renameTab,
    reorderTabs,
    updateVisibleTabs,
    resetToDefaults,
  };
};