import { initials } from '../../data/members.js'

// Initials avatars: polished, and no photo permissions needed.
const tones = [
  { bg: '#d8c5ad', fg: '#40362f' }, // sand
  { bg: '#53664f', fg: '#f5f0e7' }, // olive
  { bg: '#80593a', fg: '#f5f0e7' }, // deep clay
  { bg: '#40362f', fg: '#f5f0e7' }, // ink
]

const toneFor = (id) => {
  let sum = 0
  for (const ch of id) sum += ch.charCodeAt(0)
  return tones[sum % tones.length]
}

export default function Avatar({ member, size = 'md' }) {
  const tone = toneFor(member.id)
  return (
    <span
      className={`avatar ${size === 'sm' ? 'avatar-sm' : ''}`}
      style={{ background: tone.bg, color: tone.fg }}
      aria-hidden="true"
    >
      {initials(member.name)}
    </span>
  )
}
