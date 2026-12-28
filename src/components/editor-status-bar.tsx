"use client";

import { useEditorStore } from '@/lib/editor-store';

export function EditorStatusBar() {
  const { tabs, activeTabId, theme } = useEditorStore();
  const tab = tabs.find((t) => t.id === activeTabId);
  const text = tab?.content || '';
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text.split('\n').length;

  return (
    <div className="flex items-center gap-4 px-4 py-1 border-t bg-primary text-primary-foreground text-xs">
      <span>{tab?.name || 'No file open'}</span>
      <div className="flex-1" />
      <span>{lines} lines</span>
      <span>{words} words</span>
      <span>{text.length} characters</span>
      <span>{tab?.language || 'plaintext'}</span>
      <span>{theme === 'vs-dark' ? 'Dark' : 'Light'}</span>
    </div>
  );
}
