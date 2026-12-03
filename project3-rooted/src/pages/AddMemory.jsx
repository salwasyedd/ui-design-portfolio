import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Camera, Mic, Pencil, Square } from 'lucide-react'
import { useArchive } from '../context/ArchiveContext.jsx'
import { CURRENT_USER_ID } from '../data/members.js'

const types = [
  { id: 'story', label: 'Write a story', hint: 'Type it out in your own words', Icon: Pencil },
  { id: 'photo', label: 'Add a photo', hint: 'Upload a picture with a caption', Icon: Camera },
  { id: 'voice', label: 'Record a voice note', hint: 'Just talk, like leaving a message', Icon: Mic },
]

// Every quick memory gets a starting category so it always shows up in the archive.
const defaultCategory = { story: 'stories', photo: 'moments', voice: 'stories' }

const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function AddMemory() {
  const navigate = useNavigate()
  const { spaces, currentSpaceId, setCurrentSpaceId, addMemory } = useArchive()

  const [type, setType] = useState('story')
  const [text, setText] = useState('')
  const [title, setTitle] = useState('')
  const [destination, setDestination] = useState(currentSpaceId)
  const [photoUrl, setPhotoUrl] = useState(null)
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [recorded, setRecorded] = useState(false)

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

    const memory = {
      id: `m-${Date.now()}`,
      title: autoTitle,
      type,
      categories: [defaultCategory[type]],
      story: trimmed,
      dateLabel: null,
      year: null,
      location: null,
      peopleIds: [],
      spaceId: destination,
      contributorId: CURRENT_USER_ID,
      visibility: destination === 'archive' ? 'private' : 'shared',
      image: type === 'photo' ? photoUrl : null,
      audioSeconds: type === 'voice' ? seconds : null,
      quickCapture: true,
      relatedIds: [],
      addedAt: new Date().toISOString().slice(0, 10),
    }

    addMemory(memory)
    setCurrentSpaceId(destination)
    navigate(`/archive/${memory.id}`)
  }

  return (
    <div className="container page">
      <form className="add-page" onSubmit={handleSave}>
        <div className="page-head">
          <p className="eyebrow">Add a memory</p>
          <h2>What would you like to keep?</h2>
          <p>Quick capture takes about ten seconds. Everything except where it goes is optional.</p>
        </div>

        <div className="type-grid" role="group" aria-label="Type of memory">
          {types.map(({ id, label, hint, Icon }) => (
            <button
              key={id}
              type="button"
              className="type-card"
              aria-pressed={type === id}
              onClick={() => setType(id)}
            >
              <Icon size={22} aria-hidden="true" />
              <span className="type-label">{label}</span>
              <span className="type-hint">{hint}</span>
            </button>
          ))}
        </div>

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

        <div className="field">
          <label htmlFor="destination">Where should this go?</label>
          <select
            id="destination"
            className="input"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            {spaces.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}{s.kind === 'private' ? ' (just me)' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={!canSave}>
            Save memory
          </button>
          <Link to="/" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </div>
  )
}