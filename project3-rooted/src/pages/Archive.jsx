import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutGrid, List, Search } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { getMember } from '../data/members.js'
import { categories } from '../data/memories.js'
import MemoryCard from '../components/memory/MemoryCard.jsx'
import MemoryRow from '../components/memory/MemoryRow.jsx'


export default function Archive() {
  const { currentSpace, spaceMemories } = useArchive()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')

  const sorted = [...spaceMemories].sort((a, b) => b.addedAt.localeCompare(a.addedAt))

  const searchText = (m) =>
    [
      m.title,
      m.story,
      m.location,
      m.dateLabel,
      getMember(m.contributorId)?.name,
      ...m.peopleIds.map((id) => getMember(id)?.name),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

  const filtered = sorted.filter((m) => {
    const matchesCategory = category === 'all' || m.categories.includes(category)
    const matchesQuery = query.trim() === '' || searchText(m).includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  })

  const countFor = (id) => sorted.filter((m) => m.categories.includes(id)).length
  const isFiltered = category !== 'all' || query.trim() !== ''

  const clearFilters = () => {
    setCategory('all')
    setQuery('')
  }

  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">{currentSpace.name}</p>
        <h2>Archive</h2>
        <p>
          {sorted.length} {sorted.length === 1 ? 'memory' : 'memories'} saved in this space.
        </p>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing here yet.</h3>
          <p>When someone in this space shares a memory, it will show up here.</p>
          <Link to="/add" className="btn btn-primary">Add a memory</Link>
        </div>
      ) : (
        <>
          <div className="filter-bar">
            <div className="chip-group" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`chip ${category === 'all' ? 'chip-active' : ''}`}
                aria-pressed={category === 'all'}
                onClick={() => setCategory('all')}
              >
                All <span className="chip-count">{sorted.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip ${category === c.id ? 'chip-active' : ''}`}
                  aria-pressed={category === c.id}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label} <span className="chip-count">{countFor(c.id)}</span>
                </button>
              ))}
            </div>

            <div className="filter-tools">
              <div className="search-box">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search stories, people, places"
                  aria-label="Search memories"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="view-toggle" role="group" aria-label="Change view">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={view === 'grid'}
                  onClick={() => setView('grid')}
                >
                  <LayoutGrid size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  aria-pressed={view === 'list'}
                  onClick={() => setView('list')}
                >
                  <List size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {isFiltered && (
            <p className="results-note">
              Showing {filtered.length} of {sorted.length}{' '}
              {sorted.length === 1 ? 'memory' : 'memories'}.{' '}
              <button type="button" className="link-button" onClick={clearFilters}>
                Clear filters
              </button>
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No memories match.</h3>
              <p>Try a different word, or look at all categories.</p>
              <button type="button" className="btn btn-ghost" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : view === 'grid' ? (
            <div className="memory-grid">
              {filtered.map((m) => (
                <MemoryCard key={m.id} memory={m} />
              ))}
            </div>
          ) : (
            <div className="memory-list">
              {filtered.map((m) => (
                <MemoryRow key={m.id} memory={m} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}