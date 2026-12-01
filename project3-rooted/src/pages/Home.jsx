import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'

export default function Home() {
  const { currentSpace, spaceMembers, spaceHouseholds, spaceMemories } = useArchive()

  return (
    <div className="container">
      <section className="hero">
        <p className="eyebrow">{currentSpace.name} · {currentSpace.tagline}</p>
        <h1>Every family has stories worth keeping.</h1>
        <p className="lede">{currentSpace.description}</p>
        <div className="hero-actions">
          <Link to="/add" className="btn btn-primary">
            <Plus size={18} aria-hidden="true" /> Add a memory
          </Link>
          <Link to="/archive" className="btn btn-ghost">Browse the archive</Link>
        </div>
      </section>

      <section className="stat-row" aria-label="Space summary">
        <div className="stat">
          <div className="stat-num">{spaceMembers.length}</div>
          <div className="stat-label">People</div>
        </div>
        <div className="stat">
          <div className="stat-num">{spaceHouseholds.length || 1}</div>
          <div className="stat-label">{spaceHouseholds.length > 1 ? 'Households' : 'Household'}</div>
        </div>
        <div className="stat">
          <div className="stat-num">{spaceMemories.length}</div>
          <div className="stat-label">Memories saved</div>
        </div>
      </section>

      <section style={{ marginTop: 'var(--space-7)' }}>
        <h2>Recent memories</h2>
        {spaceMemories.length === 0 && (
          <div className="empty-state">
            <h3>The first memory is waiting.</h3>
            <p>Start with something small: a photo from a gathering, a story someone always tells, a tradition you never want to forget.</p>
            <Link to="/add" className="btn btn-primary">Add a memory</Link>
          </div>
        )}
      </section>
    </div>
  )
}
