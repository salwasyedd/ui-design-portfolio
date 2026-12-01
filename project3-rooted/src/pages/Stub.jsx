export default function Stub({ title, note }) {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">Coming soon</p>
        <h2>{title}</h2>
        <p>{note || 'This page is being built.'}</p>
      </div>
    </div>
  )
}
