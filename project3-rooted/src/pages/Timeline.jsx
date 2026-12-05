import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownUp } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { getMember } from '../data/members.js'
import { categories } from '../data/memories.js'
import TimelineEntry from '../components/memory/TimelineEntry.jsx'

export default function Timeline() {
  const { currentSpace, spaceMemories } = useArchive()
  const [category, setCategory] = useState('all')
  const [person, setPerson] = useState('all')
  const [oldestFirst, setOldestFirst] = useState(true)

  // People you can filter by: anyone who shared, or appears in, a memory in this space
  const peopleOptions = useMemo(() => {
    const ids = new Set()
    spaceMemories.forEach((m) => {
      ids.add(m.contributorId)
      m.peopleIds.forEach((id) => ids.add(id))
    })
    return Array.from(ids)
      .map(getMember)
      .filter(Boolean)
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [spaceMemories])

  // If you switch spaces and the chosen person isn't there, fall back to everyone
  const activePerson = peopleOptions.some((p) => p.id === person) ? person : 'all'

  const filtered = spaceMemories.filter((m) => {
    const matchesCategory = category === 'all' || m.categories.includes(category)
    const matchesPerson =
      activePerson === 'all' || m.contributorId === activePerson || m.peopleIds.includes(activePerson)
    return matchesCategory && matchesPerson
  })

  const dated = filtered.filter((m) => m.year)
  const undated = filtered.filter((m) => !m.year)

  const byYear = {}
  dated.forEach((m) => {
    if (!byYear[m.year]) byYear[m.year] = []
    byYear[m.year].push(m)
  })
  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => (oldestFirst ? a - b : b - a))

  const sortWithinYear = (list) =>
    [...list].sort((a, b) => ((a.month || 0) - (b.month || 0)) * (oldestFirst ? 1 : -1))

  const isFiltered = category !== 'all' || activePerson !== 'all'
  const clearFilters = () => {
    setCategory('all')
    setPerson('all')
  }

  const firstYear = dated.length ? Math.min(...dated.map((m) => m.year)) : null
  const lastYear = dated.length ? Math.max(...dated.map((m) => m.year)) : null

  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">{currentSpace.name}</p>
        <h2>Timeline</h2>
        <p>
          {firstYear
            ? firstYear === lastYear
              ? `Memories from ${firstYear}.`
              : `${lastYear - firstYear} years of memories, from ${firstYear} to ${lastYear}.`
            : "Your family's story, year by year."}
        </p>
      </div>

      {spaceMemories.length === 0 ? (
        <div className="empty-state">
          <h3>No memories to place yet.</h3>
          <p>Once memories are added, they will line up here by year.</p>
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
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip ${category === c.id ? 'chip-active' : ''}`}
                  aria-pressed={category === c.id}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="filter-tools">
              <label className="sr-only" htmlFor="person-filter">Filter by person</label>
              <select
                id="person-filter"
                className="filter-select"
                value={activePerson}
                onChange={(e) => setPerson(e.target.value)}
              >
                <option value="all">Everyone</option>
                {peopleOptions.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>

              <button type="button" className="btn btn-ghost" onClick={() => setOldestFirst(!oldestFirst)}>
                <ArrowDownUp size={16} aria-hidden="true" />
                {oldestFirst ? 'Oldest first' : 'Newest first'}
              </button>
            </div>
          </div>

          {isFiltered && (
            <p className="results-note">
              Showing {filtered.length} of {spaceMemories.length}{' '}
              {spaceMemories.length === 1 ? 'memory' : 'memories'}.{' '}
              <button type="button" className="link-button" onClick={clearFilters}>
                Clear filters
              </button>
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>Nothing matches those filters.</h3>
              <p>Try a different category or person.</p>
              <button type="button" className="btn btn-ghost" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="timeline">
              {years.map((year) => (
                <section className="timeline-year" key={year} aria-label={`Memories from ${year}`}>
                  <h3 className="timeline-year-label">{year}</h3>
                  <div className="timeline-entries">
                    {sortWithinYear(byYear[year]).map((m) => (
                      <TimelineEntry key={m.id} memory={m} />
                    ))}
                  </div>
                </section>
              ))}

              {undated.length > 0 && (
                <section className="timeline-year" aria-label="Memories without a date">
                  <h3 className="timeline-year-label timeline-undated">Undated</h3>
                  <div className="timeline-entries">
                    {undated.map((m) => (
                      <TimelineEntry key={m.id} memory={m} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}