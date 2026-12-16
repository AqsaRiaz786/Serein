import { Navigate, useParams } from 'react-router-dom'
import ArticleLayout from '../components/ArticleLayout.jsx'
import { journalPosts } from '../data/journalPosts.js'
import { s } from '../tailwindStyles.js'

function JournalArticlePage() {
  const { slug } = useParams()
  const post = journalPosts.find((item) => item.slug === slug)

  if (!post) {
    return <Navigate to="/journal" replace />
  }

  return (
    <ArticleLayout
      backTo="/journal"
      backLabel="← Back to journal"
      eyebrow={`${post.read} read · Notes from the studio`}
      title={post.title}
      lead={post.copy}
      image={post.image}
      imageAlt={post.imageAlt}
      imageLabel={`SEREIN JOURNAL / ${post.read}`}
      imageBeforeIntro
    >
      <p className={s.articleBody}>{post.body}</p>
      <p className={s.articleBody}>We share these notes because coffee is more than a drink. It is a small daily ritual, a point of connection, and a reason to slow down.</p>
    </ArticleLayout>
  )
}

export default JournalArticlePage
