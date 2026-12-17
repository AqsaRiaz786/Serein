import PageHero from '../components/PageHero.jsx'
import { s } from '../tailwindStyles.js'

function VisitPage() {
  return (
    <main className={s.visit}>
      <PageHero className={s.visitHero} eyebrow="Come by · Brooklyn" title="YOUR NEW FAVORITE" accent="CORNER." />
      <section className={s.visitGrid}>
        <div className={s.visitImage}>
          <img className={s.visitImg} src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=88" alt="Warm modern coffee shop interior" />
        </div>
        <div className={s.visitContent}>
          <div><span className={s.footerLabel}>Address</span><p className={s.visitText}>18 Willow Street<br />Brooklyn, NY 11201</p></div>
          <div><span className={s.footerLabel}>Opening hours</span><p className={s.visitText}>Mon–Fri · 7am–7pm<br />Sat–Sun · 8am–6pm</p></div>
          <div><span className={s.footerLabel}>Contact</span><p className={s.visitText}>hello@sereincoffee.co<br />+1 718 555 0142</p></div>
          <a className={s.visitLink} href="mailto:hello@sereincoffee.co">Say hello →</a>
        </div>
      </section>
    </main>
  )
}

export default VisitPage

