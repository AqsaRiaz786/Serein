import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import { s } from '../tailwindStyles.js'

function AboutPage() {
  return (
    <main className={s.inner}>
      <PageHero eyebrow="Our approach · Since 2018" title="COFFEE," accent="WITH CARE." />
      <section className={s.aboutGrid}>
        <div className={s.aboutImage}>
          <img className={s.aboutImg} src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=88" alt="Fresh coffee beans" />
        </div>
        <div className={s.aboutCopy}>
          <span>01 / About SEREIN</span>
          <h2 className={s.aboutTitle}>We believe the best things happen slowly.</h2>
          <p className={s.aboutText}>Our coffee begins with relationships. We buy in small quantities from growers who care for their land, then roast gently to keep every origin expressive.</p>
          <p className={s.aboutText}>Nothing complicated. Nothing rushed. Just a thoughtful cup, made for the moment you are in.</p>
          <Link to="/menu" className={s.underlink}>See what we pour <ArrowIcon /></Link>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
