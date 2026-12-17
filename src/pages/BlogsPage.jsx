import { Link } from 'react-router-dom'
import { blogPosts } from '../data/blogPosts.js'
import PageHero from '../components/PageHero.jsx'
import { s } from '../tailwindStyles.js'

function BlogsPage() {
  return (
    <main className={s.blogs}>
      <PageHero
        className={s.blogsHero}
        eyebrow="Stories, guides & coffee notes"
        title="THE"
        accent="BLOGS."
        intro="Ideas for better coffee, slower mornings, and a more thoughtful daily ritual."
      />

      <section className={s.blogsGrid}>
        {blogPosts.map((post, index) => (
          <Link
            className={`group ${s.blogCard} ${index === 0 ? s.blogFeatured : ''}`}
            to={`/blogs/${post.slug}`}
            key={post.slug}
          >
            <div className={s.blogImage}>
              <img className={s.blogImg} src={post.image} alt={post.imageAlt} />
              <span className={s.blogCategory}>{post.category}</span>
            </div>
            <div className={s.blogCopy}>
              <small className={s.blogMeta}>{post.read} read</small>
              <h2 className={s.blogTitle}>{post.title}</h2>
              <p className={s.blogExcerpt}>{post.excerpt}</p>
              <strong className={s.blogAction}>Read article →</strong>
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}

export default BlogsPage
