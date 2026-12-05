import { Link } from 'react-router-dom'
import { useArchive } from '../../context/ArchiveContext.jsx'

export default function CollectionCard({ collection }) {
  const { memories } = useArchive()
  const items = collection.memoryIds
    .map((id) => memories.find((m) => m.id === id))
    .filter(Boolean)
  const images = items.filter((m) => m.image).slice(0, 3).map((m) => m.image)
  const count = items.length

  return (
    <Link to={`/collections/${collection.id}`} className="collection-card">
      <div className={`collection-cover cover-${images.length}`}>
        {images.length === 0 ? (
          <span className="collection-mark" aria-hidden="true">{collection.name.charAt(0)}</span>
        ) : (
          images.map((src) => <img key={src} src={src} alt="" />)
        )}
      </div>
      <div className="collection-body">
        <h3 className="collection-name">{collection.name}</h3>
        {collection.description && <p className="collection-desc">{collection.description}</p>}        
        <p className="collection-count">
          {count} {count === 1 ? 'memory' : 'memories'}
        </p>
      </div>
    </Link>
  )
}