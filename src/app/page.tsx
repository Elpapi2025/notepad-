"use client";

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { EditorToolbar } from '@/components/editor-toolbar';
import { EditorTabs } from '@/components/editor-tabs';
import { EditorSidebar } from '@/components/editor-sidebar';
import { EditorStatusBar } from '@/components/editor-status-bar';
import { useEditorStore } from '@/lib/editor-store';

const CodeEditor = dynamic(() => import('@/components/code-editor').then((mod) => mod.CodeEditor), { ssr: false });

export default function Home() {
  const { tabs, addTab } = useEditorStore();

  useEffect(() => {
    if (tabs.length === 0) addTab({ name: 'Welcome.md', language: 'markdown', content: '# Welcome to GreenNote Pro\n\nA powerful code editor for Windows, web, and more.\n\n- Press Ctrl+N to create a new file\n- Press Ctrl+O to open files\n- Press Ctrl+S to save\n- Press Ctrl+F to search\n- Press Ctrl+H to find and replace\n\nHappy coding!' });
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background text-foreground">
      <EditorToolbar />
      <div className="flex flex-1 min-h-0">
        <EditorSidebar />
        <main className="flex-1 flex flex-col min-w-0">
          <EditorTabs />
          <div className="flex-1 min-h-0"><CodeEditor /></div>
        </main>
      </div>
      <EditorStatusBar />
    </div>
  );
}
