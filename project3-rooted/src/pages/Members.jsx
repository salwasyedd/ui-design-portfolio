import { useArchive } from '../context/ArchiveContext.jsx'
import Avatar from '../components/ui/Avatar.jsx'

export default function Members() {
  const { currentSpace, currentSpaceId, spaceHouseholds, spaceMembers } = useArchive()

  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">{currentSpace.name}</p>
        <h2>Members</h2>
        {currentSpaceId !== 'archive' && (
          <p>
            {spaceMembers.length} people across {spaceHouseholds.length} households. Everyone who is part of this family's story.
          </p>
        )}
      </div>

      {currentSpaceId === 'archive' ? (
        <div className="private-note">
          <h3>My Archive is just for you.</h3>
          <p className="muted">Switch to a family space to see who belongs to it.</p>
        </div>
      ) : (
        <div className="household-grid">
          {spaceHouseholds.map((h) => (
            <section className="household" key={h.id} aria-label={h.name}>
              <h3>{h.name}</h3>
              <ul>
                {h.members.map((m) => (
                  <li key={m.id}>
                    <Avatar member={m} />
                    <div>
                      <div className="person-name">{m.name}</div>
                      <div className="person-rel">{m.relation}</div>
                    </div>
                    {m.late && <span className="memoriam">In loving memory</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
