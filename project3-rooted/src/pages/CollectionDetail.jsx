import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { CURRENT_USER_ID } from '../data/members.js'
import MemoryCard from '../components/memory/MemoryCard.jsx'

export default function CollectionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { collections, memories, spaces, deleteCollection, showToast } = useArchive()  
  const [confirming, setConfirming] = useState(false)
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
  const isOwner = collection.ownerId === CURRENT_USER_ID

  const handleDelete = () => {
    deleteCollection(collection.id)
    showToast('Collection deleted')
    navigate('/collections', { replace: true })
  }

  return (
    <div className="container page">
      <Link to="/collections" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> All collections
      </Link>

      <div className="page-head">
        <p className="eyebrow">{space ? space.name : 'Collection'}</p>
        <h1 className="detail-title">{collection.name}</h1>
        {collection.description && <p>{collection.description}</p>}
        <p className="muted">
          {items.length} {items.length === 1 ? 'memory' : 'memories'}
        </p>

        {isOwner && (
          <div className="detail-actions" aria-live="polite">
            {confirming ? (
              <div className="confirm-box">
                <p><strong>Delete this collection?</strong> The memories themselves are kept.</p>
                <div className="confirm-buttons">
                  <button type="button" className="btn btn-danger" onClick={handleDelete}>
                    Yes, delete it
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
                    Keep it
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link to={`/collections/${collection.id}/edit`} className="btn btn-ghost">
                  <Pencil size={16} aria-hidden="true" /> Edit
                </Link>
                <button type="button" className="btn btn-ghost btn-delete" onClick={() => setConfirming(true)}>
                  <Trash2 size={16} aria-hidden="true" /> Delete
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>This collection is empty.</h3>
          <p>
            {isOwner
              ? 'Use Edit to add memories to it.'
              : 'Memories added to it will show up here.'}
          </p>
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