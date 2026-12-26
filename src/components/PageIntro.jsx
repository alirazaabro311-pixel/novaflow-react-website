export default function PageIntro({ eyebrow, title, accent, description }) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow"><i />{eyebrow}</span>
        <h1>{title} <span>{accent}</span></h1>
        <p>{description}</p>
      </div>
    </section>
  )
}