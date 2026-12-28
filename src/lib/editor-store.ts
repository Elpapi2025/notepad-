import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface EditorTab {
  id: string;
  name: string;
  content: string;
  language: string;
  isModified: boolean;
  filePath?: string;
}

interface EditorState {
  tabs: EditorTab[];
  activeTabId: string | null;
  theme: 'vs' | 'vs-dark' | 'hc-black';
  fontSize: number;
  wordWrap: 'on' | 'off';
  minimap: boolean;
  sidebarOpen: boolean;
  addTab: (tab?: Partial<EditorTab>) => void;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTab: (id: string, updates: Partial<EditorTab>) => void;
  setTheme: (theme: 'vs' | 'vs-dark' | 'hc-black') => void;
  setFontSize: (size: number) => void;
  toggleWordWrap: () => void;
  toggleMinimap: () => void;
  toggleSidebar: () => void;
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      tabs: [],
      activeTabId: null,
      theme: 'vs-dark',
      fontSize: 14,
      wordWrap: 'on',
      minimap: true,
      sidebarOpen: true,
      addTab: (tab) => set((state) => {
        const id = crypto.randomUUID();
        const newTab: EditorTab = {
          id,
          name: tab?.name || `Untitled-${state.tabs.length + 1}`,
          content: tab?.content || '',
          language: tab?.language || 'plaintext',
          isModified: false,
          filePath: tab?.filePath,
        };
        return { tabs: [...state.tabs, newTab], activeTabId: id };
      }),
      closeTab: (id) => set((state) => {
        const tabs = state.tabs.filter((t) => t.id !== id);
        const activeTabId = state.activeTabId === id
          ? (tabs[tabs.length - 1]?.id || null)
          : state.activeTabId;
        return { tabs, activeTabId };
      }),
      setActiveTab: (id) => set({ activeTabId: id }),
      updateTab: (id, updates) => set((state) => ({
        tabs: state.tabs.map((t) => t.id === id ? { ...t, ...updates } : t),
      })),
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      toggleWordWrap: () => set((state) => ({ wordWrap: state.wordWrap === 'on' ? 'off' : 'on' })),
      toggleMinimap: () => set((state) => ({ minimap: !state.minimap })),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    { name: 'greennote-editor-state' }
  )
);
