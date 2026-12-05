import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Camera, ChevronDown, Mic, Pencil, Square, X } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { CURRENT_USER_ID, getMember, households, members } from '../data/members.js'
import { categories } from '../data/memories.js'

const types = [
  { id: 'story', label: 'Write a story', hint: 'Type it out in your own words', Icon: Pencil },
  { id: 'photo', label: 'Add a photo', hint: 'Upload a picture with a caption', Icon: Camera },
  { id: 'voice', label: 'Record a voice note', hint: 'Just talk, like leaving a message', Icon: Mic },
]

// Every memory gets a starting category so it always shows up in the archive.
const defaultCategory = { story: 'stories', photo: 'moments', voice: 'stories' }

const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
// Years you can choose from, newest first (2026 down to 1930)
const yearOptions = Array.from({ length: 2026 - 1929 }, (_, i) => 2026 - i)

export default function AddMemory() {
  const navigate = useNavigate()
  const routerLocation = useLocation()
  const { id } = useParams()
  const { spaces, memories, currentSpaceId, setCurrentSpaceId, addMemory, updateMemory, showToast } = useArchive()

  // If there is an id in the address, we are editing an existing memory
  const isEdit = Boolean(id)
  const existing = isEdit ? memories.find((m) => m.id === id) : null

  // Go back to wherever you came from (or a sensible default if this page was opened directly)
  const goBack = () => {
    if (routerLocation.key !== 'default') navigate(-1)
    else navigate(isEdit ? `/archive/${id}` : '/')
  }

  // Quick capture
  const [type, setType] = useState(existing ? existing.type : 'story')
  const [text, setText] = useState(existing ? existing.story : '')
  const [title, setTitle] = useState(existing ? existing.title : '')
  const [destination, setDestination] = useState(existing ? existing.spaceId : currentSpaceId)
  const [photoUrl, setPhotoUrl] = useState(existing ? existing.image : null)
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(existing && existing.audioSeconds ? existing.audioSeconds : 0)
  const [recorded, setRecorded] = useState(Boolean(existing && existing.audioSeconds))

  // Optional details
  const [showDetails, setShowDetails] = useState(isEdit)
  const [cats, setCats] = useState(existing ? existing.categories : [])
  const [dateLabel, setDateLabel] = useState(
    existing && existing.dateLabel && existing.dateLabel !== String(existing.year) ? existing.dateLabel : ''
  )
  const [year, setYear] = useState(existing && existing.year ? String(existing.year) : '')
  const [location, setLocation] = useState(existing && existing.location ? existing.location : '')
  const [peopleIds, setPeopleIds] = useState(existing ? existing.peopleIds : [])
  const [personQuery, setPersonQuery] = useState('')
  const [relatedIds, setRelatedIds] = useState(existing ? existing.relatedIds : [])

  // Voice recording is simulated: a timer stands in for the microphone.
  useEffect(() => {
    if (!recording) return
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [recording])

  const startRecording = () => {
    setSeconds(0)
    setRecorded(false)
    setRecording(true)
  }
  const stopRecording = () => {
    setRecording(false)
    setRecorded(seconds > 0)
  }

  const handlePhoto = (e) => {
    const file = e.target.files && e.target.files[0]
    if (file) setPhotoUrl(URL.createObjectURL(file))
  }

  // People who can be tagged: everyone in the chosen space
  const destMembers = useMemo(() => {
    if (destination === 'archive') return members
    const seen = new Map()
    households
      .filter((h) => h.spaces.includes(destination))
      .forEach((h) => h.members.forEach((m) => seen.set(m.id, m)))
    return Array.from(seen.values())
  }, [destination])

  const personMatches = personQuery.trim()
    ? destMembers
        .filter(
          (m) =>
            !peopleIds.includes(m.id) &&
            m.name.toLowerCase().includes(personQuery.trim().toLowerCase())
        )
        .slice(0, 6)
    : []

  // Related memories: only ones already in the chosen space (and never itself)
  const relatedOptions = memories.filter(
    (m) => m.spaceId === destination && (!existing || m.id !== existing.id)
  )

  const effectiveCats = cats.length ? cats : [defaultCategory[type]]
  const toggleCat = (catId) => {
    const next = effectiveCats.includes(catId)
      ? effectiveCats.filter((c) => c !== catId)
      : [...effectiveCats, catId]
    if (next.length) setCats(next)
  }

  const toggleRelated = (rid) =>
    setRelatedIds((prev) => (prev.includes(rid) ? prev.filter((r) => r !== rid) : [...prev, rid]))

  const changeDestination = (value) => {
    setDestination(value)
    // People and related memories belong to a specific space, so start fresh
    setPeopleIds([])
    setPersonQuery('')
    setRelatedIds([])
  }

  const hasContent =
    (type === 'story' && text.trim() !== '') ||
    (type === 'photo' && photoUrl) ||
    (type === 'voice' && recorded)
  const canSave = Boolean(destination) && Boolean(hasContent)

  const handleSave = (e) => {
    e.preventDefault()
    if (!canSave) return

    const trimmed = text.trim()
    const words = trimmed.split(/\s+/)
    const autoTitle =
      title.trim() ||
      (type === 'story'
        ? words.slice(0, 6).join(' ') + (words.length > 6 ? '…' : '')
        : type === 'photo'
        ? 'Untitled photo'
        : 'Voice note')

    const yearNum = Number(year)
    const validYear = Number.isInteger(yearNum) && yearNum >= 1900 && yearNum <= 2026
    const cleanDate = dateLabel.trim() || (validYear ? String(yearNum) : null)
    const cleanLocation = location.trim() || null

    const hasDetails =
      cats.length > 0 ||
      Boolean(cleanDate) ||
      Boolean(cleanLocation) ||
      peopleIds.length > 0 ||
      relatedIds.length > 0

    // Editing: update the memory in place and go back to where you came from
    if (isEdit && existing) {
      updateMemory(existing.id, {
        title: autoTitle,
        categories: effectiveCats,
        story: trimmed,
        dateLabel: cleanDate,
        year: validYear ? yearNum : null,
        location: cleanLocation,
        peopleIds,
        image: type === 'photo' ? photoUrl : existing.image,
        audioSeconds: type === 'voice' ? seconds : existing.audioSeconds,
        quickCapture: !hasDetails,
        relatedIds,
      })
      showToast('Changes saved')
      goBack()
      return
    }

    const memory = {
      id: `m-${Date.now()}`,
      title: autoTitle,
      type,
      categories: effectiveCats,
      story: trimmed,
      dateLabel: cleanDate,
      year: validYear ? yearNum : null,
      location: cleanLocation,
      peopleIds,
      spaceId: destination,
      contributorId: CURRENT_USER_ID,
      visibility: destination === 'archive' ? 'private' : 'shared',
      image: type === 'photo' ? photoUrl : null,
      audioSeconds: type === 'voice' ? seconds : null,
      quickCapture: !hasDetails,
      relatedIds,
      addedAt: new Date().toISOString().slice(0, 10),
    }

    addMemory(memory)
    showToast(`Memory saved to ${spaces.find((s) => s.id === destination)?.name}`)
    setCurrentSpaceId(destination)
    // replace: true so Back doesn't return to an empty "Add a memory" form
    navigate(`/archive/${memory.id}`, { replace: true })
  }

  // You can only edit memories you shared yourself
  if (isEdit && (!existing || existing.contributorId !== CURRENT_USER_ID)) {
    return (
      <div className="container page">
        <div className="page-head">
          <h2>You can only edit memories you shared</h2>
          <p><Link to="/archive" className="text-link">Back to the archive</Link></p>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <form className="add-page" onSubmit={handleSave}>
        <div className="page-head">
          <p className="eyebrow">{isEdit ? 'Edit memory' : 'Add a memory'}</p>
          <h2>{isEdit ? 'Edit your memory' : 'What would you like to keep?'}</h2>
          <p>
            {isEdit
              ? 'Change anything you like, then save.'
              : 'Quick capture takes about ten seconds. Everything except where it goes is optional.'}
          </p>
        </div>

        {!isEdit && (
          <div className="type-grid" role="group" aria-label="Type of memory">
            {types.map(({ id: typeId, label, hint, Icon }) => (
              <button
                key={typeId}
                type="button"
                className="type-card"
                aria-pressed={type === typeId}
                onClick={() => setType(typeId)}
              >
                <Icon size={22} aria-hidden="true" />
                <span className="type-label">{label}</span>
                <span className="type-hint">{hint}</span>
              </button>
            ))}
          </div>
        )}

        {type === 'story' && (
          <div className="field">
            <label htmlFor="story-text">Tell the story</label>
            <textarea
              id="story-text"
              className="input textarea"
              placeholder="A few sentences is plenty."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
        )}

        {type === 'photo' && (
          <div className="field">
            <span className="field-label">Photo</span>
            {photoUrl ? (
              <div className="photo-preview">
                <img src={photoUrl} alt="Preview of the photo you chose" />
                <label className="btn btn-ghost" htmlFor="photo-input">Choose a different photo</label>
              </div>
            ) : (
              <label className="photo-drop" htmlFor="photo-input">
                <Camera size={26} aria-hidden="true" />
                <span>Choose a photo from your device</span>
              </label>
            )}
            <input
              id="photo-input"
              className="sr-only"
              type="file"
              accept="image/*"
              onChange={handlePhoto}
            />
            <div className="field">
              <label htmlFor="photo-caption">
                Caption <span className="field-hint">(optional)</span>
              </label>
              <textarea
                id="photo-caption"
                className="input textarea textarea-short"
                placeholder="Who is in it? What was happening?"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          </div>
        )}

        {type === 'voice' && (
          <div className="field">
            <span className="field-label">Voice note</span>
            <div className="voice-box">
              {recording ? (
                <button type="button" className="record-btn recording" onClick={stopRecording} aria-label="Stop recording">
                  <Square size={22} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="record-btn" onClick={startRecording} aria-label={recorded ? 'Record again' : 'Start recording'}>
                  <Mic size={24} aria-hidden="true" />
                </button>
              )}
              <div>
                <div className="voice-time">{formatTime(seconds)}</div>
                <div className="field-hint" aria-live="polite">
                  {recording
                    ? 'Recording… tap the square to stop.'
                    : recorded
                    ? 'Voice note saved. Tap the mic to record again.'
                    : 'Tap the mic and start talking.'}
                </div>
              </div>
            </div>
            <p className="field-hint demo-note">Recording is simulated in this prototype, so no audio is captured.</p>
            <div className="field">
              <label htmlFor="voice-note">
                Add a note <span className="field-hint">(optional)</span>
              </label>
              <textarea
                id="voice-note"
                className="input textarea textarea-short"
                placeholder="What is this recording about?"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="field">
          <label htmlFor="memory-title">
            Title <span className="field-hint">(optional)</span>
          </label>
          <input
            id="memory-title"
            className="input"
            type="text"
            placeholder="Give it a name, or we'll make one"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {isEdit ? (
          <div className="field">
            <span className="field-label">Shared in</span>
            <p className="muted" style={{ margin: 0 }}>
              {spaces.find((s) => s.id === destination)?.name}
            </p>
          </div>
        ) : (
          <div className="field">
            <label htmlFor="destination">Where should this go?</label>
            <select
              id="destination"
              className="input"
              value={destination}
              onChange={(e) => changeDestination(e.target.value)}
            >
              {spaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}{s.kind === 'private' ? ' (just me)' : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="details-block">
          <button
            type="button"
            className="details-toggle"
            aria-expanded={showDetails}
            aria-controls="memory-details"
            onClick={() => setShowDetails(!showDetails)}
          >
            <ChevronDown size={18} aria-hidden="true" className={showDetails ? 'chev open' : 'chev'} />
            <span>{showDetails ? 'Hide extra details' : 'Add more details'}</span>
            <span className="field-hint">category, date, place, people, related memories</span>
          </button>

          {showDetails && (
            <div id="memory-details" className="details-panel">
              <div className="field" style={{ marginTop: 0 }}>
                <span className="field-label">Category</span>
                <div className="chip-group" role="group" aria-label="Categories">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`chip ${effectiveCats.includes(c.id) ? 'chip-active' : ''}`}
                      aria-pressed={effectiveCats.includes(c.id)}
                      onClick={() => toggleCat(c.id)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
                <p className="field-hint">Pick more than one if it fits.</p>
              </div>

              <div className="field-row">
                <div className="field field-year">
                  <label htmlFor="year">Year</label>
                  <select
                    id="year"
                    className="input"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  >
                    <option value="">Not sure</option>
                    {yearOptions.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date-label">
                    Describe when <span className="field-hint">(optional)</span>
                  </label>
                  <input
                    id="date-label"
                    className="input"
                    type="text"
                    placeholder="e.g. Thanksgiving, or when Dad was 5"
                    value={dateLabel}
                    onChange={(e) => setDateLabel(e.target.value)}
                  />
                </div>
              </div>
              <p className="field-hint">Choosing a year adds this memory to the timeline.</p>

              <div className="field">
                <label htmlFor="location">Where?</label>
                <input
                  id="location"
                  className="input"
                  type="text"
                  placeholder="A city, a house, a place that matters"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="person-search">Who is in this memory?</label>
                {peopleIds.length > 0 && (
                  <div className="chip-row selected-people">
                    {peopleIds.map((pid) => {
                      const person = getMember(pid)
                      return (
                        <span className="person-chip" key={pid}>
                          {person.name}
                          <button
                            type="button"
                            aria-label={`Remove ${person.name}`}
                            onClick={() => setPeopleIds(peopleIds.filter((p) => p !== pid))}
                          >
                            <X size={14} aria-hidden="true" />
                          </button>
                        </span>
                      )
                    })}
                  </div>
                )}
                <input
                  id="person-search"
                  className="input"
                  type="text"
                  placeholder="Start typing a name"
                  value={personQuery}
                  onChange={(e) => setPersonQuery(e.target.value)}
                  autoComplete="off"
                />
                {personMatches.length > 0 && (
                  <ul className="suggest-list">
                    {personMatches.map((m) => (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setPeopleIds([...peopleIds, m.id])
                            setPersonQuery('')
                          }}
                        >
                          <span>{m.name}</span>
                          <span className="suggest-rel">{m.relation}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="field">
                <span className="field-label">Connect to other memories</span>
                {relatedOptions.length === 0 ? (
                  <p className="field-hint">There are no memories in this space to connect to yet.</p>
                ) : (
                  <ul className="check-list">
                    {relatedOptions.map((m) => (
                      <li key={m.id}>
                        <label>
                          <input
                            type="checkbox"
                            checked={relatedIds.includes(m.id)}
                            onChange={() => toggleRelated(m.id)}
                          />
                          <span>{m.title}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={!canSave}>
            {isEdit ? 'Save changes' : 'Save memory'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={goBack}>Cancel</button>
        </div>
      </form>
    </div>
  )
}