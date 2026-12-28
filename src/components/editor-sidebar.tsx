"use client";

import { FileCode, FileText, Plus, X } from 'lucide-react';
import { useEditorStore } from '@/lib/editor-store';
import { cn } from '@/lib/utils';

export function EditorSidebar() {
  const { tabs, activeTabId, sidebarOpen, setActiveTab, addTab, closeTab } = useEditorStore();
  if (!sidebarOpen) return null;

  return (
    <aside className="w-52 shrink-0 border-r bg-muted/30 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase text-muted-foreground">
        <span>Open Files</span>
        <button onClick={() => addTab()} title="New file"><Plus className="h-4 w-4" /></button>
      </div>
      <div className="overflow-y-auto flex-1">
        {tabs.map((tab) => (
          <div key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={cn('group flex items-center gap-2 px-3 py-1.5 text-sm cursor-pointer hover:bg-muted', activeTabId === tab.id && 'bg-muted text-primary')}>
            {tab.language === 'plaintext' ? <FileText className="h-4 w-4 shrink-0" /> : <FileCode className="h-4 w-4 shrink-0" />}
            <span className="truncate flex-1">{tab.name}{tab.isModified ? ' •' : ''}</span>
            <X className="h-3 w-3 opacity-0 group-hover:opacity-100" onClick={(e) => {
              e.stopPropagation();
              if (!tab.isModified || confirm('Discard unsaved changes?')) closeTab(tab.id);
            }} />
          </div>
        ))}
      </div>
    </aside>
  );
}
