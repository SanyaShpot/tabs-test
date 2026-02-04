'use client';

import React, { useState, useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Tab } from '@/types/tabs';
import { TabIcon } from './TabIcon';
import { useClickOutside } from '@/hooks/useClickOutside';
import { PinIcon } from '@/components/icons';

interface TabItemProps {
  tab: Tab;
  isActive: boolean;
  onActivate: () => void;
  onClose: () => void;
  onTogglePin: () => void;
  isOverlay?: boolean;
}

export const TabItem: React.FC<TabItemProps> = ({
  tab,
  isActive,
  onActivate,
  onClose,
  onTogglePin,
  isOverlay
}) => {
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: tab.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging && !isOverlay ? 0 : 1,
  };

  useClickOutside(contextMenuRef, () => setContextMenu(null), !!contextMenu);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={`
          flex-none flex items-center border-r border-gray-300 select-none relative
          transition-all duration-150 group
          ${tab.isPinned ? 'px-2 py-2 justify-center' : 'gap-2 px-3 py-2 min-w-30'}
          ${isOverlay
            ? 'z-50 cursor-grabbing bg-gray-600 text-white border-transparent'
            : isActive
              ? 'bg-white border-t-2 border-t-blue-500 text-blue-600 cursor-pointer'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer'
          }
        `}
        onClick={onActivate}
        onContextMenu={handleContextMenu}
      >
        <TabIcon url={tab.url} />

        {!tab.isPinned && (
          <span
            className="truncate flex-1 text-sm font-medium"
          >
            {tab.title}
          </span>
        )}


        {!tab.isPinned && (
          <button
            onMouseDown={(e) => {
              e.stopPropagation();
              if (!tab.isPinned) {
                onClose();
              }
              setContextMenu(null);
            }}
            className="
              w-4 h-4 rounded-full hover:bg-red-500
              flex items-center justify-center text-gray-500 hover:text-white
              text-xs shrink-0 transition-colors
            "
            title="Close tab"
          >
            ×
          </button>
        )}
      </div>

      {contextMenu && (
        <div
          ref={contextMenuRef}
          className="fixed bg-white border border-gray-300 rounded-md shadow-lg z-100 py-1 min-w-37.5"
          style={{
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
          }}
        >
          <button
            onClick={() => {
              onTogglePin();
              setContextMenu(null);
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
          >
            <PinIcon filled={tab.isPinned} />
            {tab.isPinned ? 'Unpin tab' : 'Pin tab'}
          </button>
          {!tab.isPinned && (
            <>
              <div className="border-t border-gray-200 my-1" />
              <button
                onClick={() => {
                  onClose();
                  setContextMenu(null);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600"
              >
                Close tab
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};