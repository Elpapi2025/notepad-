"use client";

import { useRef, useCallback } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { useEditorStore } from '@/lib/editor-store';

export function CodeEditor() {
  const { tabs, activeTabId, theme, fontSize, wordWrap, minimap, updateTab } = useEditorStore();
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const activeTab = tabs.find((t) => t.id === activeTabId);

  const handleMount: OnMount = useCallback((instance, monaco) => {
    editorRef.current = instance;
    instance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      window.dispatchEvent(new CustomEvent('editor-save'));
    });
    instance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyH, () => {
      instance.trigger('keyboard', 'editor.action.startFindReplaceAction', null);
    });
  }, []);

  if (!activeTab) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p className="text-lg">Welcome to GreenNote Pro</p>
          <p className="text-sm mt-2">Create a new file or open an existing one to start editing.</p>
          <p className="text-xs mt-4">Ctrl+N: New · Ctrl+O: Open · Ctrl+S: Save</p>
        </div>
      </div>
    );
  }

  return (
    <Editor
      key={activeTab.id}
      height="100%"
      language={activeTab.language}
      value={activeTab.content}
      theme={theme}
      onMount={handleMount}
      onChange={(value) => updateTab(activeTab.id, { content: value || '', isModified: true })}
      options={{
        fontSize,
        wordWrap,
        minimap: { enabled: minimap },
        automaticLayout: true,
        lineNumbers: 'on',
        folding: true,
        bracketPairColorization: { enabled: true },
        autoClosingBrackets: 'always',
        suggestOnTriggerCharacters: true,
        quickSuggestions: true,
        scrollBeyondLastLine: false,
        renderWhitespace: 'selection',
        tabSize: 2,
      }}
    />
  );
}
