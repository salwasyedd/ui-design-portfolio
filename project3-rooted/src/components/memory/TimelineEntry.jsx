import { Link } from 'react-router-dom'
import { categoryById } from '../../data/memories.js'
import { getMember } from '../../data/members.js'
import Avatar from '../ui/Avatar.jsx'

const excerpt = (text, max = 120) => {
  if (!text) return ''
  const first = text.split(/(?<=[.!?])\s/)[0]
  return first.length > max ? first.slice(0, max).trimEnd() + '…' : first
}

export default function TimelineEntry({ memory }) {
  const contributor = getMember(memory.contributorId)
  const rawWhen = memory.yearLabel || memory.dateLabel
  const when = rawWhen && rawWhen !== String(memory.year) ? rawWhen : null  
  const teaser = memory.blurb || excerpt(memory.story) || (memory.type === 'voice' ? 'Voice note' : '')

  return (
    <Link to={`/archive/${memory.id}`} className="timeline-entry">
      <div className={`timeline-thumb tint-${memory.categories[0]}`}>
        {memory.image ? (
          <img src={memory.image} alt="" />
        ) : (
          <span className="timeline-thumb-mark" aria-hidden="true">“</span>
        )}
      </div>
      <div className="timeline-entry-body">
        {when && <p className="timeline-when">{when}</p>}
        <p className="memory-cat">{categoryById(memory.categories[0]).label}</p>
        <h4 className="timeline-title">{memory.title}</h4>
        {teaser && <p className="timeline-blurb">{teaser}</p>}
        <div className="memory-by">
          <Avatar member={contributor} size="sm" />
          <span>Shared by {contributor.name.split(' ')[0]}</span>
        </div>
      </div>
    </Link>
  )
}