'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';

import { TabItem } from './TabItem';
import { TabsDropdown } from './TabsDropdown';
import { useTabs } from '@/hooks/useTabs';

export const TabsContainer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);

  const {
    state,
    removeTab,
    setActiveTab,
    togglePinTab,
    reorderTabs,
    updateVisibleTabs,
    resetToDefaults,
  } = useTabs();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) {
      observer.observe(containerRef.current);
      updateWidth();
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    updateVisibleTabs(containerWidth);
  }, [containerWidth, state.tabs, updateVisibleTabs]);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    setActiveId(null);

    if (active.id !== over?.id) {
      reorderTabs(active.id, over.id);
    }
  };

  return (
    <div className="w-full bg-gray-50 border-b border-gray-300">
      <div className="flex items-center" ref={containerRef}>
        <div className="flex-1 flex items-center overflow-hidden">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={state.visibleTabs.map(tab => tab.id)}
              strategy={horizontalListSortingStrategy}
            >
              {state.visibleTabs.map(tab => (
                <TabItem
                  key={tab.id}
                  tab={tab}
                  isActive={state.activeTabId === tab.id}
                  onActivate={() => setActiveTab(tab.id)}
                  onClose={() => removeTab(tab.id)}
                  onTogglePin={() => togglePinTab(tab.id)}
                />
              ))}
            </SortableContext>

            <DragOverlay>
              {activeId ? (
                <div>
                  <TabItem
                    tab={state.tabs.find(t => t.id === activeId)!}
                    isActive={state.activeTabId === activeId}
                    onActivate={() => { }}
                    onClose={() => { }}
                    onTogglePin={() => { }}
                    isOverlay={true}
                  />
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>

        <TabsDropdown
          hiddenTabs={state.hiddenTabs}
          activeTabId={state.activeTabId}
          onTabSelect={(tab) => setActiveTab(tab.id)}
          onTabClose={removeTab}
          onTogglePin={togglePinTab}
        />

        <button
          onClick={resetToDefaults}
          className="
            px-3 py-2 bg-gray-100 hover:bg-red-100 border-r border-gray-300
            flex items-center justify-center text-gray-600 hover:text-red-600
            transition-colors duration-150
          "
          title="Reset to default tabs (Dashboard, Banking, Telefonie)"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};