import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, RefreshCw } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { getMember } from '../data/members.js'
import { prompts } from '../data/prompts.js'
import MemoryCard from '../components/memory/MemoryCard.jsx'
import Avatar from '../components/ui/Avatar.jsx'

export default function Home() {
  const { currentSpace, spaceMembers, spaceHouseholds, spaceMemories } = useArchive()
  const [promptIndex, setPromptIndex] = useState(0)

  const recent = [...spaceMemories].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 3)

  const counts = {}
  spaceMemories.forEach((m) => {
    counts[m.contributorId] = (counts[m.contributorId] || 0) + 1
  })
  const contributors = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([id, n]) => ({ member: getMember(id), n }))

  return (
    <div className="container">
      <section className={`hero ${currentSpace.cover ? 'hero-with-image' : ''}`}>
        <div className="hero-text">
          <p className="eyebrow">{currentSpace.name} · {currentSpace.tagline}</p>
          <h1>Every family has stories worth keeping.</h1>
          <p className="lede">{currentSpace.description}</p>
          <div className="hero-actions">
            <Link to="/add" className="btn btn-primary">
              <Plus size={18} aria-hidden="true" /> Add a memory
            </Link>
            <Link to="/archive" className="btn btn-ghost">Browse the archive</Link>
          </div>
        </div>
        {currentSpace.cover && (
          <div className="hero-image">
            <img src={currentSpace.cover} alt={`The ${currentSpace.name} together`} />
          </div>
        )}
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
        <div className="stat">
          <div className="stat-num">{contributors.length}</div>
          <div className="stat-label">Contributors</div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <h2>Recent memories</h2>
          {recent.length > 0 && <Link to="/archive" className="text-link">View all</Link>}
        </div>
        {recent.length === 0 ? (
          <div className="empty-state">
            <h3>The first memory is waiting.</h3>
            <p>Start with something small: a photo from a gathering, a story someone always tells, a tradition you never want to forget.</p>
            <Link to="/add" className="btn btn-primary">Add a memory</Link>
          </div>
        ) : (
          <div className="memory-grid">
            {recent.map((m) => (
              <MemoryCard key={m.id} memory={m} />
            ))}
          </div>
        )}
      </section>

      <section className="home-section home-split">
        <div className="prompt-card">
          <p className="prompt-eyebrow">Ask someone this week</p>
          <p className="prompt-text">{prompts[promptIndex]}</p>
          <button
            type="button"
            className="btn btn-light"
            onClick={() => setPromptIndex((promptIndex + 1) % prompts.length)}
          >
            <RefreshCw size={16} aria-hidden="true" /> Another question
          </button>
        </div>

        <div>
          <h2>Who&rsquo;s been sharing</h2>
          {contributors.length === 0 ? (
            <p className="muted">Contributors will appear here once memories are shared.</p>
          ) : (
            <ul className="contrib-list">
              {contributors.map(({ member, n }) => (
                <li key={member.id}>
                  <Avatar member={member} />
                  <div>
                    <div className="person-name">{member.name}</div>
                    <div className="person-rel">{n} {n === 1 ? 'memory' : 'memories'}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
