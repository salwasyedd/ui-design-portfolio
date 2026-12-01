import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { getMember } from '../data/members.js'
import { categoryById } from '../data/memories.js'
import MemoryCard from '../components/memory/MemoryCard.jsx'
import Avatar from '../components/ui/Avatar.jsx'

export default function MemoryDetail() {
  const { id } = useParams()
  const { memories } = useArchive()
  const memory = memories.find((m) => m.id === id)

  if (!memory) {
    return (
      <div className="container page">
        <div className="page-head">
          <h2>Memory not found</h2>
          <p><Link to="/" className="text-link">Back to home</Link></p>
        </div>
      </div>
    )
  }

  const contributor = getMember(memory.contributorId)
  const people = memory.peopleIds.map(getMember).filter(Boolean)
  const related = memory.relatedIds.map((rid) => memories.find((m) => m.id === rid)).filter(Boolean)
  const meta = [memory.dateLabel, memory.location].filter(Boolean).join(' · ')

  return (
    <div className="container page">
      <Link to="/" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Back
      </Link>

      <article className="detail">
        <p className="eyebrow">
          {memory.categories.map((c) => categoryById(c).label).join(' · ')}
        </p>
        <h1 className="detail-title">{memory.title}</h1>
        {meta && <p className="muted detail-meta">{meta}</p>}

        {memory.image && <img className="detail-image" src={memory.image} alt={memory.title} />}

        <div className="detail-story">
          {memory.story.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <hr className="hairline" />

        <div className="detail-people">
          <div>
            <p className="eyebrow">Shared by</p>
            <div className="chip-person">
              <Avatar member={contributor} size="sm" />
              <span>{contributor.name}</span>
            </div>
          </div>
          {people.length > 0 && (
            <div>
              <p className="eyebrow">In this memory</p>
              <div className="chip-row">
                {people.map((p) => (
                  <div className="chip-person" key={p.id}>
                    <Avatar member={p} size="sm" />
                    <span>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="home-section">
          <h2>Related memories</h2>
          <div className="memory-grid">
            {related.map((m) => (
              <MemoryCard key={m.id} memory={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
