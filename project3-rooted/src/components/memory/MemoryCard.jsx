import { Link } from 'react-router-dom'
import { categoryById } from '../../data/memories.js'
import { getMember } from '../../data/members.js'
import Avatar from '../ui/Avatar.jsx'

const excerpt = (text, max = 130) => {
  const first = text.split(/(?<=[.!?])\s/)[0]
  return first.length > max ? first.slice(0, max).trimEnd() + '…' : first
}

export default function MemoryCard({ memory }) {
  const primary = categoryById(memory.categories[0])
  const contributor = getMember(memory.contributorId)
  const meta = [memory.dateLabel, memory.location].filter(Boolean).join(' · ')

  return (
    <Link to={`/archive/${memory.id}`} className="memory-card">
      <div className={`memory-media tint-${memory.categories[0]}`}>
        {memory.image ? (
          <img src={memory.image} alt={memory.title} />
        ) : (
          <p className="memory-quote">
            {memory.story ? `“${excerpt(memory.story)}”` : 'Voice note'}
          </p>
        )}
      </div>
      <div className="memory-body">
        <p className="memory-cat">{primary.label}</p>
        <h3 className="memory-title">{memory.title}</h3>
        {memory.blurb && <p className="memory-blurb">{memory.blurb}</p>}
        {meta && <p className="memory-meta">{meta}</p>}
        <div className="memory-by">
          <Avatar member={contributor} size="sm" />
          <span>Shared by {contributor.name.split(' ')[0]}</span>
        </div>
      </div>
    </Link>
  )
}
