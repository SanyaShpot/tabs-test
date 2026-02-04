"use client";

import React, { useState, useRef } from 'react';
import { Tab } from '@/types/tabs';
import { TabIcon } from './TabIcon';
import { useClickOutside } from '@/hooks/useClickOutside';

interface TabsDropdownProps {
  hiddenTabs: Tab[];
  activeTabId: string | null;
  onTabSelect: (tab: Tab) => void;
  onTabClose: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export const TabsDropdown: React.FC<TabsDropdownProps> = ({
  hiddenTabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onTogglePin,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

  if (hiddenTabs.length === 0) {
    return null;
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          px-3 py-2 border-r border-gray-300 flex items-center justify-center transition-colors duration-150
          ${isOpen
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800'
          }
        `}
        title={`${hiddenTabs.length} hidden tabs`}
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
            d={isOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
          />
        </svg>
      </button>

      {isOpen && (
        <div className="
          absolute top-full right-0 mt-1 w-64 bg-white border border-gray-300 
          rounded-md shadow-lg z-50 max-h-80 overflow-y-auto
        ">
          {hiddenTabs.map(tab => (
            <div
              key={tab.id}
              className={`
                flex items-center gap-2 px-3 py-2 hover:bg-gray-100 
                cursor-pointer border-b border-gray-100 last:border-b-0
                ${activeTabId === tab.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}
              `}
            >
              <TabIcon url={tab.url} />
              <div
                className="flex-1 truncate text-sm font-medium cursor-pointer"
                onClick={() => {
                  onTabSelect(tab);
                  setIsOpen(false);
                }}
              >
                {tab.title}
              </div>

              {!tab.isPinned && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTabClose(tab.id);
                  }}
                  className="
                    w-4 h-4 rounded-full hover:bg-gray-300 
                    flex items-center justify-center text-gray-500 hover:text-gray-700
                    text-xs shrink-0
                  "
                  title="Close tab"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};