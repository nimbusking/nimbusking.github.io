import { ref } from 'vue'

// Keep a page-local copy across CPU changes, including when reads or writes
// are blocked. This cache only holds the current platform's own keys.
export function preferences(platform: string) {
  const prefix = 'nimbusk:mb:v1:' + platform + ':'
  const memory = new Map<string, string | null>()
  const issue = ref(false)
  function read(key: string): unknown {
    try {
      const item = memory.has(key) ? memory.get(key) : localStorage.getItem(prefix + key)
      return item ? JSON.parse(item) : null
    } catch {
      issue.value = true
      return null
    }
  }
  function write(key: string, value: unknown) {
    const serialized = value === null ? null : JSON.stringify(value)
    memory.set(key, serialized)
    try {
      if (serialized === null) localStorage.removeItem(prefix + key)
      else localStorage.setItem(prefix + key, serialized)
    } catch {
      issue.value = true
    }
  }
  return { read, write, issue }
}

export type Preferences = ReturnType<typeof preferences>
