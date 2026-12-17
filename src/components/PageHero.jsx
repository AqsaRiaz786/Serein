import { s } from '../tailwindStyles.js'

function PageHero({ eyebrow, title, accent, intro, className = '' }) {
  return (
    <div className={`${s.pageHero} ${className}`}>
      <p className={s.eyebrow}>{eyebrow}</p>
      <h1 className={s.pageTitle}>{title}<br /><em className={s.accent}>{accent}</em></h1>
      {intro && <p className={s.pageIntro}>{intro}</p>}
    </div>
  )
}

export default PageHero
