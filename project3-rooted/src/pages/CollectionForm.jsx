import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useArchive } from '../context/ArchiveContext.jsx'
import { CURRENT_USER_ID } from '../data/members.js'

export default function CollectionForm() {
  const navigate = useNavigate()
  const routerLocation = useLocation()
  const { id } = useParams()
  const { collections, memories, spaces, currentSpaceId, addCollection, updateCollection, showToast } = useArchive()

  const isEdit = Boolean(id)
  const existing = isEdit ? collections.find((c) => c.id === id) : null

  const [name, setName] = useState(existing ? existing.name : '')
  const [description, setDescription] = useState(existing ? existing.description : '')
  const [selected, setSelected] = useState(existing ? existing.memoryIds : [])

  const spaceId = existing ? existing.spaceId : currentSpaceId
  const space = spaces.find((s) => s.id === spaceId)
  const options = memories.filter((m) => m.spaceId === spaceId)

  const goBack = () => {
    if (routerLocation.key !== 'default') navigate(-1)
    else navigate(isEdit ? `/collections/${id}` : '/collections')
  }

  const toggle = (mid) =>
    setSelected((prev) => (prev.includes(mid) ? prev.filter((x) => x !== mid) : [...prev, mid]))

  const canSave = name.trim() !== ''

  const handleSave = (e) => {
    e.preventDefault()
    if (!canSave) return

    // Keep memories in the same order as the archive
    const memoryIds = options.filter((m) => selected.includes(m.id)).map((m) => m.id)

    if (isEdit && existing) {
      updateCollection(existing.id, {
        name: name.trim(),
        description: description.trim(),
        memoryIds,
      })
      showToast('Collection updated')
      goBack()
      return
    }

    const collection = {
      id: `c-${Date.now()}`,
      spaceId,
      name: name.trim(),
      description: description.trim(),
      memoryIds,
      ownerId: CURRENT_USER_ID,
    }
    addCollection(collection)
    showToast('Collection created')
    navigate(`/collections/${collection.id}`, { replace: true })
  }

  // You can only edit collections you made yourself
  if (isEdit && (!existing || existing.ownerId !== CURRENT_USER_ID)) {
    return (
      <div className="container page">
        <div className="page-head">
          <h2>You can only edit collections you made</h2>
          <p><Link to="/collections" className="text-link">Back to collections</Link></p>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <form className="add-page" onSubmit={handleSave}>
        <div className="page-head">
          <p className="eyebrow">{isEdit ? 'Edit collection' : 'New collection'} · {space.name}</p>
          <h2>{isEdit ? 'Edit your collection' : 'Gather memories around a theme'}</h2>
          <p>A collection can be a holiday, a trip, a person, or anything that ties memories together.</p>
        </div>

        <div className="field" style={{ marginTop: 0 }}>
          <label htmlFor="collection-name">Name</label>
          <input
            id="collection-name"
            className="input"
            type="text"
            placeholder="e.g. Summer trips, Stories about Nani"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="collection-desc">
            Description <span className="field-hint">(optional)</span>
          </label>
          <textarea
            id="collection-desc"
            className="input textarea textarea-short"
            placeholder="What brings these memories together?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="field">
          <span className="field-label">
            Memories in this collection <span className="field-hint">({selected.length} selected)</span>
          </span>
          {options.length === 0 ? (
            <p className="field-hint">
              There are no memories in this space yet. <Link to="/add" className="text-link">Add one first</Link>.
            </p>
          ) : (
            <ul className="pick-list">
              {options.map((m) => (
                <li key={m.id}>
                  <label className={`pick-item ${selected.includes(m.id) ? 'picked' : ''}`}>
                    <input
                      type="checkbox"
                      className="pick-check"
                      checked={selected.includes(m.id)}
                      onChange={() => toggle(m.id)}
                    />
                    <span className={`pick-thumb tint-${m.categories[0]}`}>
                      {m.image && <img src={m.image} alt="" />}
                    </span>
                    <span className="pick-text">
                      <span className="pick-title">{m.title}</span>
                      <span className="pick-meta">{m.year || m.dateLabel || ''}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={!canSave}>
            {isEdit ? 'Save changes' : 'Create collection'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={goBack}>Cancel</button>
        </div>
      </form>
    </div>
  )
}