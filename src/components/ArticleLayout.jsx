import { Link } from 'react-router-dom'
import { s } from '../tailwindStyles.js'

function ArticleLayout({
  backTo,
  backLabel,
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imageLabel,
  imageBeforeIntro = false,
  children,
}) {
  const imageBlock = (
    <div className={s.articleImage}>
      <img className={s.articleImageImg} src={image} alt={imageAlt} />
      {imageLabel && <span className={s.footerLabel}>{imageLabel}</span>}
    </div>
  )

  return (
    <main className={s.article}>
      <article className={s.articleInner}>
        <Link className={s.articleBack} to={backTo}>{backLabel}</Link>
        {imageBeforeIntro && imageBlock}
        <p className={s.eyebrow}>{eyebrow}</p>
        <h1 className={s.articleTitle}>{title}</h1>
        <p className={s.articleLead}>{lead}</p>
        {!imageBeforeIntro && imageBlock}
        <div className="h-px w-full my-[55px] bg-black/25" />
        {children}
      </article>
    </main>
  )
}

export default ArticleLayout
