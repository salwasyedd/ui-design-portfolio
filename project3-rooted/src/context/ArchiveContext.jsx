import { createContext, useContext, useMemo, useState } from 'react'
import { CURRENT_USER_ID, households, members, spaces } from '../data/members.js'
import { seedMemories } from '../data/memories.js'

const ArchiveContext = createContext(null)

export function ArchiveProvider({ children }) {
  const [currentSpaceId, setCurrentSpaceId] = useState('syed')
  // Memories live in React state only (prototype, no backend). They start from the seed data and reset on refresh.
  const [memories, setMemories] = useState(seedMemories)

  const value = useMemo(() => {
    const currentSpace = spaces.find((s) => s.id === currentSpaceId)
    const spaceHouseholds =
      currentSpaceId === 'archive' ? [] : households.filter((h) => h.spaces.includes(currentSpaceId))
    const spaceMembers =
      currentSpaceId === 'archive'
        ? members.filter((m) => m.id === CURRENT_USER_ID)
        : spaceHouseholds.flatMap((h) => h.members)
    const spaceMemories = memories.filter((m) => m.spaceId === currentSpaceId)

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
      addMemory: (memory) => setMemories((prev) => [memory, ...prev]),
    }
  }, [currentSpaceId, memories])

  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>
}

export function useArchive() {
  const ctx = useContext(ArchiveContext)
  if (!ctx) throw new Error('useArchive must be used inside ArchiveProvider')
  return ctx
}
