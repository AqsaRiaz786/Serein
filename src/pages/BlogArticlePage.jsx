import { Link, Navigate, useParams } from 'react-router-dom'
import ArticleLayout from '../components/ArticleLayout.jsx'
import { blogPosts } from '../data/blogPosts.js'
import { s } from '../tailwindStyles.js'

function BlogArticlePage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return <Navigate to="/blogs" replace />
  }

  return (
    <ArticleLayout
      backTo="/blogs"
      backLabel="← Back to blogs"
      eyebrow={`${post.category} · ${post.read} read`}
      title={post.title}
      lead={post.excerpt}
      image={post.image}
      imageAlt={post.imageAlt}
    >
      <p className={s.articleBody}>{post.body}</p>
      <p className={s.articleBody}>Take it slowly, stay curious, and make the cup your own. The best coffee rituals are the ones that fit naturally into your day.</p>
      <Link className={s.articleNext} to="/blogs">Explore more stories →</Link>
    </ArticleLayout>
  )
}

export default BlogArticlePage
