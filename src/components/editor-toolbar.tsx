"use client";

import { useRef, useEffect, useCallback } from 'react';
import { FilePlus, FolderOpen, Save, Settings, PanelLeft, Moon, Sun, WrapText, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEditorStore } from '@/lib/editor-store';

const extensions: Record<string, string> = {
  js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript',
  py: 'python', java: 'java', kt: 'kotlin', cpp: 'cpp', c: 'c', h: 'cpp',
  html: 'html', css: 'css', scss: 'scss', json: 'json', md: 'markdown',
  xml: 'xml', yaml: 'yaml', yml: 'yaml', sql: 'sql', sh: 'shell',
  rs: 'rust', go: 'go', php: 'php', rb: 'ruby', txt: 'plaintext',
};

export function EditorToolbar() {
  const { tabs, activeTabId, theme, fontSize, addTab, updateTab, setTheme, setFontSize, toggleWordWrap, toggleMinimap, toggleSidebar } = useEditorStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeTab = tabs.find((t) => t.id === activeTabId);

  const saveFile = useCallback(() => {
    if (!activeTab) return;
    const blob = new Blob([activeTab.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeTab.name;
    link.click();
    URL.revokeObjectURL(url);
    updateTab(activeTab.id, { isModified: false });
  }, [activeTab, updateTab]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      if (e.key.toLowerCase() === 'n') { e.preventDefault(); addTab(); }
      if (e.key.toLowerCase() === 'o') { e.preventDefault(); fileInputRef.current?.click(); }
      if (e.key.toLowerCase() === 's') { e.preventDefault(); saveFile(); }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('editor-save', saveFile);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('editor-save', saveFile);
    };
  }, [addTab, saveFile]);

  const openFiles = async (files: FileList | null) => {
    if (!files) return;
    for (const file of Array.from(files)) {
      if (file.size > 10 * 1024 * 1024) { alert(`${file.name} exceeds 10 MB`); continue; }
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      addTab({ name: file.name, content: await file.text(), language: extensions[ext] || 'plaintext' });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 border-b bg-background">
      <span className="font-bold text-primary px-2 mr-3">GreenNote Pro</span>
      <Button variant="ghost" size="sm" onClick={() => addTab()} title="New (Ctrl+N)"><FilePlus className="h-4 w-4 mr-1" /> New</Button>
      <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} title="Open (Ctrl+O)"><FolderOpen className="h-4 w-4 mr-1" /> Open</Button>
      <Button variant="ghost" size="sm" onClick={saveFile} disabled={!activeTab} title="Save (Ctrl+S)"><Save className="h-4 w-4 mr-1" /> Save</Button>
      <input ref={fileInputRef} type="file" multiple className="hidden" onChange={(e) => openFiles(e.target.files)} />
      <div className="flex-1" />
      <Button variant="ghost" size="icon" onClick={toggleSidebar} title="Toggle sidebar"><PanelLeft className="h-4 w-4" /></Button>
      <Button variant="ghost" size="icon" onClick={toggleWordWrap} title="Toggle word wrap"><WrapText className="h-4 w-4" /></Button>
      <Button variant="ghost" size="icon" onClick={toggleMinimap} title="Toggle minimap"><Map className="h-4 w-4" /></Button>
      <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'vs-dark' ? 'vs' : 'vs-dark')} title="Toggle theme">
        {theme === 'vs-dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
      <div className="flex items-center gap-1 text-xs ml-2" title="Font size">
        <Settings className="h-4 w-4" />
        <input type="number" min="10" max="32" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-12 border rounded px-1 bg-background" />
      </div>
    </div>
  );
}
