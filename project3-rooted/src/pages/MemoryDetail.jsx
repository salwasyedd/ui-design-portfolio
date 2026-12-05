import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { CURRENT_USER_ID, getMember } from '../data/members.js'
import { categoryById } from '../data/memories.js'
import MemoryCard from '../components/memory/MemoryCard.jsx'
import Avatar from '../components/ui/Avatar.jsx'
import AudioPlayer from '../components/memory/AudioPlayer.jsx'

export default function MemoryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { memories, deleteMemory, showToast } = useArchive()  
  const [confirming, setConfirming] = useState(false)
  const [ratios, setRatios] = useState({})
  const memory = memories.find((m) => m.id === id)

  if (!memory) {
    return (
      <div className="container page">
        <div className="page-head">
          <h2>Memory not found</h2>
          <p><Link to="/archive" className="text-link">Back to the archive</Link></p>
        </div>
      </div>
    )
  }

  const contributor = getMember(memory.contributorId)
  const people = memory.peopleIds.map(getMember).filter(Boolean)
  const related = memory.relatedIds.map((rid) => memories.find((m) => m.id === rid)).filter(Boolean)
  const meta = [memory.dateLabel, memory.location].filter(Boolean).join(' · ')
  const isOwner = memory.contributorId === CURRENT_USER_ID

  // Go back to wherever you came from. If this page was opened directly, go to the archive.
  const goBack = () => {
    if (location.key !== 'default') navigate(-1)
    else navigate('/archive')
  }

  const handleDelete = () => {
    deleteMemory(memory.id)
    showToast('Memory deleted')
    navigate('/archive', { replace: true })
  }

  const gallery =
    memory.images && memory.images.length ? memory.images : memory.image ? [memory.image] : []
  const ratioSum = gallery.reduce((sum, src) => sum + (ratios[src] || 1.5), 0)

  return (
    <div className="container page">
      <button type="button" className="text-link back-link" onClick={goBack}>
        <ArrowLeft size={16} aria-hidden="true" /> Back
      </button>

      <article className="detail">
        <p className="eyebrow">
          {memory.categories.map((c) => categoryById(c).label).join(' · ')}
        </p>
        <h1 className="detail-title">{memory.title}</h1>
        {meta && <p className="muted detail-meta">{meta}</p>}

        {gallery.length > 0 && (
          <div
            className={`detail-gallery ${gallery.length > 1 ? 'multi' : ''}`}
            style={
              gallery.length > 1
                ? { '--ratio-sum': ratioSum, '--gap-total': `${(gallery.length - 1) * 0.75}rem` }
                : undefined
            }
          >
            {gallery.map((src, i) => (
              <div
                className="gallery-item"
                key={src}
                style={gallery.length > 1 ? { flexGrow: ratios[src] || 1.5 } : undefined}
              >
                <img
                  className={`detail-image ${gallery.length === 1 ? 'single' : ''}`}
                  src={src}
                  alt={gallery.length > 1 ? `${memory.title}, photo ${i + 1}` : memory.title}
                  onLoad={(e) => {
                    const { naturalWidth, naturalHeight } = e.target
                    if (naturalHeight) {
                      setRatios((r) => ({ ...r, [src]: naturalWidth / naturalHeight }))
                    }
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {memory.type === 'voice' && memory.audioSeconds > 0 && (
          <AudioPlayer duration={memory.audioSeconds} />
        )}

        {memory.story && (
          <div className="detail-story">
            {memory.story.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}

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

        {isOwner && (
          <div className="detail-actions" aria-live="polite">
            {confirming ? (
              <div className="confirm-box">
                <p><strong>Delete this memory?</strong> This can&rsquo;t be undone.</p>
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
                <Link to={`/archive/${memory.id}/edit`} className="btn btn-ghost">
                  <Pencil size={16} aria-hidden="true" /> Edit
                </Link>
                <button type="button" className="btn btn-ghost btn-delete" onClick={() => setConfirming(true)}>
                  <Trash2 size={16} aria-hidden="true" /> Delete
                </button>
              </>
            )}
          </div>
        )}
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