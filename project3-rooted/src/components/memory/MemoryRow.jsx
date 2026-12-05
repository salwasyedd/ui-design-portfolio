import { Link } from 'react-router-dom'
import { categoryById } from '../../data/memories.js'
import { getMember } from '../../data/members.js'
import Avatar from '../ui/Avatar.jsx'

const excerpt = (text, max = 140) => {
  const first = text.split(/(?<=[.!?])\s/)[0]
  return first.length > max ? first.slice(0, max).trimEnd() + '…' : first
}

export default function MemoryRow({ memory }) {
  const contributor = getMember(memory.contributorId)
  const categoryLabels = memory.categories.map((c) => categoryById(c).label).join(' · ')
  const meta = [memory.dateLabel, memory.location].filter(Boolean).join(' · ')

  return (
    <Link to={`/archive/${memory.id}`} className="memory-row">
      <div className={`row-thumb tint-${memory.categories[0]}`}>
        {memory.image ? (
          <img src={memory.image} alt="" />
        ) : (
          <span className="row-thumb-mark" aria-hidden="true">“</span>
        )}
      </div>
      <div className="row-main">
        <p className="memory-cat">{categoryLabels}</p>
        <h3 className="row-title">{memory.title}</h3>
        <p className="row-excerpt">
          {memory.blurb || (memory.story ? excerpt(memory.story) : memory.type === 'voice' ? 'Voice note' : '')}
        </p>
        {meta && <p className="memory-meta">{meta}</p>}
      </div>
      <div className="row-by">
        <Avatar member={contributor} size="sm" />
        <span>{contributor.name.split(' ')[0]}</span>
      </div>
    </Link>
  )
}