import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CURRENT_USER_ID, households, members, spaces } from '../data/members.js'
import { seedMemories } from '../data/memories.js'
import { seedCollections } from '../data/collections.js'

const ArchiveContext = createContext(null)

export function ArchiveProvider({ children }) {
  const [currentSpaceId, setCurrentSpaceId] = useState('syed')
  // Memories and collections live in React state only (prototype, no backend).
  // They start from the seed data and reset on refresh.
  const [memories, setMemories] = useState(seedMemories)
  const [collections, setCollections] = useState(seedCollections)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => setToast({ id: Date.now(), message }), [])
  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo(() => {
    const currentSpace = spaces.find((s) => s.id === currentSpaceId)
    const spaceHouseholds =
      currentSpaceId === 'archive' ? [] : households.filter((h) => h.spaces.includes(currentSpaceId))
    const spaceMembers =
      currentSpaceId === 'archive'
        ? members.filter((m) => m.id === CURRENT_USER_ID)
        : spaceHouseholds.flatMap((h) => h.members)
    const spaceMemories = memories.filter((m) => m.spaceId === currentSpaceId)
    const spaceCollections = collections.filter((c) => c.spaceId === currentSpaceId)

    return {
      spaces,
      members,
      currentSpaceId,
      currentSpace,
      setCurrentSpaceId,
      spaceHouseholds,
      spaceMembers,
      memories,
      spaceMemories,
      collections,
      spaceCollections,
      toast,
      showToast,
      dismissToast,

      addMemory: (memory) =>
        setMemories((prev) => [
          memory,
          ...prev.map((m) =>
            memory.relatedIds.includes(m.id) ? { ...m, relatedIds: [...m.relatedIds, memory.id] } : m
          ),
        ]),
      updateMemory: (id, changes) =>
        setMemories((prev) => {
          const old = prev.find((m) => m.id === id)
          if (!old) return prev
          const newRelated = changes.relatedIds ?? old.relatedIds
          return prev.map((m) => {
            if (m.id === id) return { ...m, ...changes }
            const shouldLink = newRelated.includes(m.id)
            const hasLink = m.relatedIds.includes(id)
            if (shouldLink && !hasLink) return { ...m, relatedIds: [...m.relatedIds, id] }
            if (!shouldLink && hasLink) return { ...m, relatedIds: m.relatedIds.filter((r) => r !== id) }
            return m
          })
        }),
      deleteMemory: (id) => {
        setMemories((prev) =>
          prev
            .filter((m) => m.id !== id)
            .map((m) => ({ ...m, relatedIds: m.relatedIds.filter((r) => r !== id) }))
        )
        setCollections((prev) =>
          prev.map((c) => ({ ...c, memoryIds: c.memoryIds.filter((mid) => mid !== id) }))
        )
      },

      addCollection: (collection) => setCollections((prev) => [collection, ...prev]),
      updateCollection: (id, changes) =>
        setCollections((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c))),
      deleteCollection: (id) => setCollections((prev) => prev.filter((c) => c.id !== id)),
    }
  }, [currentSpaceId, memories, collections, toast, showToast, dismissToast])

  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>
}

export function useArchive() {
  const ctx = useContext(ArchiveContext)
  if (!ctx) throw new Error('useArchive must be used inside ArchiveProvider')
  return ctx
}