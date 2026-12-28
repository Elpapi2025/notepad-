"use client";

import { X, Plus, FileCode, FileText } from 'lucide-react';
import { useEditorStore } from '@/lib/editor-store';
import { cn } from '@/lib/utils';

export function EditorTabs() {
  const { tabs, activeTabId, setActiveTab, closeTab, addTab } = useEditorStore();

  const handleClose = (e: React.MouseEvent, id: string, isModified: boolean) => {
    e.stopPropagation();
    if (isModified && !confirm('This file has unsaved changes. Close anyway?')) return;
    closeTab(id);
  };

  return (
    <div className="flex items-center bg-muted/50 border-b overflow-x-auto min-h-10">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            'group flex items-center gap-2 px-4 py-2 border-r text-sm whitespace-nowrap min-w-32 max-w-48',
            activeTabId === tab.id ? 'bg-background border-b-2 border-b-primary' : 'hover:bg-muted'
          )}
        >
          {tab.language === 'plaintext' ? <FileText className="h-4 w-4 shrink-0" /> : <FileCode className="h-4 w-4 shrink-0" />}
          <span className="truncate">{tab.name}</span>
          {tab.isModified && <span className="w-2 h-2 rounded-full bg-primary shrink-0" title="Unsaved changes" />}
          <X
            className="h-4 w-4 ml-auto shrink-0 opacity-0 group-hover:opacity-100 hover:text-destructive"
            onClick={(e) => handleClose(e, tab.id, tab.isModified)}
          />
        </button>
      ))}
      <button onClick={() => addTab()} className="p-2 hover:bg-muted" title="New file (Ctrl+N)">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
