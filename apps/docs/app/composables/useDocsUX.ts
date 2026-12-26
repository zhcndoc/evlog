import { ref, computed } from 'vue'

export interface RecentPage {
  path: string
  title: string
  section?: string
  visitedAt: number
}

const STORAGE_KEY = 'evlog-docs-recent'
const MAX_RECENT = 6

/** Focus reading mode hides the sidebar and TOC so the 44rem reading column centers calmly. */
export function useFocusReading() {
  return useState<boolean>('docs-focus-mode', () => false)
}

/** Keyboard shortcuts overlay visibility. */
export function useShortcutsModal() {
  return useState<boolean>('docs-shortcuts-open', () => false)
}

/** Persists a lightweight recent-pages list (session-scoped) for quick jumping in the sidebar and palette. */
export function useReadingHistory() {
  const entries = useState<RecentPage[]>('docs-recent-pages', () => [])
  const hydrated = useState<boolean>('docs-recent-hydrated', () => false)

  function load() {
    if (!import.meta.client || hydrated.value) return
    hydrated.value = true
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        entries.value = parsed
          .filter((item): item is RecentPage => Boolean(item && typeof item.path === 'string' && typeof item.title === 'string'))
          .slice(0, MAX_RECENT)
      }
    } catch {
      // Ignore storage errors (private mode / restricted storage).
    }
  }

  function record(page: { path: string, title: string, section?: string }) {
    if (!import.meta.client) return
    load()
    if (!page.path || !page.title) return
    const next: RecentPage[] = [
      { path: page.path, title: page.title, section: page.section, visitedAt: Date.now() },
      ...entries.value.filter(item => item.path !== page.path),
    ].slice(0, MAX_RECENT)
    entries.value = next
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage quota errors.
    }
  }

  function clear() {
    entries.value = []
    if (!import.meta.client) return
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors.
    }
  }

  return {
    entries: computed(() => entries.value),
    load,
    record,
    clear,
  }
}

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

export function createFocusToggle() {
  const focus = useFocusReading()
  return {
    focus,
    toggle: () => {
      focus.value = !focus.value
    },
    exit: () => {
      focus.value = false
    },
  }
}

export const KEYBOARD_SHORTCUTS = [
  { group: '导航', keys: ['⌘', 'K'], label: '搜索文档和章节' },
  { group: '导航', keys: ['/'], label: '快速搜索' },
  { group: '导航', keys: ['['], label: '上一篇指南' },
  { group: '导航', keys: [']'], label: '下一篇指南' },
  { group: '阅读', keys: ['J'], label: '本页的下一个标题' },
  { group: '阅读', keys: ['K'], label: '本页的上一个标题' },
  { group: '阅读', keys: ['F'], label: '切换无干扰的专注模式' },
  { group: '阅读', keys: ['?'], label: '显示键盘快捷键' },
] as const

export const useKeyHintPulse = () => ref(false)
