import { useArchive } from '../context/ArchiveContext.jsx'
import CollectionCard from '../components/collection/CollectionCard.jsx'

export default function Collections() {
  const { currentSpace, spaceCollections } = useArchive()

  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">{currentSpace.name}</p>
        <h2>Collections</h2>
        <p>Memories gathered around a theme, so related stories live together.</p>
      </div>

      {spaceCollections.length === 0 ? (
        <div className="empty-state">
          <h3>No collections here yet.</h3>
          <p>Collections group memories around a theme, like a holiday, a trip, or a person.</p>
        </div>
      ) : (
        <div className="collection-grid">
          {spaceCollections.map((c) => (
            <CollectionCard key={c.id} collection={c} />
          ))}
        </div>
      )}
    </div>
  )
}