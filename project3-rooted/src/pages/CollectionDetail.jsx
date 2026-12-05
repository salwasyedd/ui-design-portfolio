import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import MemoryCard from '../components/memory/MemoryCard.jsx'

export default function CollectionDetail() {
  const { id } = useParams()
  const { collections, memories, spaces } = useArchive()
  const collection = collections.find((c) => c.id === id)

  if (!collection) {
    return (
      <div className="container page">
        <div className="page-head">
          <h2>Collection not found</h2>
          <p><Link to="/collections" className="text-link">Back to collections</Link></p>
        </div>
      </div>
    )
  }

  const items = collection.memoryIds
    .map((mid) => memories.find((m) => m.id === mid))
    .filter(Boolean)
  const space = spaces.find((s) => s.id === collection.spaceId)

  return (
    <div className="container page">
      <Link to="/collections" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> All collections
      </Link>

      <div className="page-head">
        <p className="eyebrow">{space ? space.name : 'Collection'}</p>
        <h1 className="detail-title">{collection.name}</h1>
        <p>{collection.description}</p>
        <p className="muted">
          {items.length} {items.length === 1 ? 'memory' : 'memories'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>This collection is empty.</h3>
          <p>Memories added to it will show up here.</p>
        </div>
      ) : (
        <div className="memory-grid">
          {items.map((m) => (
            <MemoryCard key={m.id} memory={m} />
          ))}
        </div>
      )}
    </div>
  )
}