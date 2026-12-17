import { Link } from 'react-router-dom'
import { journalPosts } from '../data/journalPosts.js'
import PageHero from '../components/PageHero.jsx'
import { s } from '../tailwindStyles.js'

function JournalPage() {
  return (
    <main className={s.journalPage}>
      <PageHero className={s.journalHero} eyebrow="Notes from the studio" title="THE" accent="JOURNAL." />
      <div className={s.postGrid}>
        {journalPosts.map((post, index) => (
          <Link className={`group ${s.postCard}`} to={`/journal/${post.slug}`} key={post.slug}>
            <div className={s.postImage}>
              <img className={s.postImg} src={post.image} alt={post.imageAlt} />
              <span className={s.postNumber}>0{index + 1}</span>
            </div>
            <small className={s.postMeta}>{post.read} read</small>
            <h2 className={s.postTitle}>{post.title}</h2>
            <p className={s.postCopy}>{post.copy}</p>
            <span className={s.postAction}>Read story →</span>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default JournalPage
