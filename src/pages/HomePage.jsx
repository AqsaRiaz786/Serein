import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons.jsx'
import { s } from '../tailwindStyles.js'

const rituals = [
  ['Slow mornings', 'Fresh pastries, quiet corners, and the first pour of the day.'],
  ['Good company', 'Warm service and a table waiting for your favorite people.'],
  ['Better coffee', 'Seasonal drinks made from ingredients worth noticing.'],
]

function HomePage() {
  return (
    <main>
      <section className={s.hero}>
        <div className={s.orbit} aria-hidden="true">
          <span>EST. 2018</span>
          <i />
          <span>ROASTED DAILY</span>
        </div>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}><span className={s.eyebrowLine} />Independent coffee studio · Est. 2018</p>
          <h1 className={s.heroTitle}>COFFEE FOR<br /><em className={s.accent}>SLOW</em> MOMENTS.</h1>
          <div className={s.heroBottom}>
            <p className={s.heroText}>Thoughtfully sourced coffee, made with patience and served without fuss.</p>
            <Link to="/menu" className={s.circleLink} aria-label="Explore the menu">
              <ArrowIcon />
              <span className={s.circleLabel}>EXPLORE</span>
            </Link>
          </div>
        </div>
        <div className={s.heroImage}>
          <img className={s.heroImageImg} src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=88" alt="Coffee being prepared at a cafe counter" />
          <div className={s.imageNote}>
            <span className={s.imageNumber}>01</span>
            <p className={s.imageCaption}>Roasted in small batches<br />for a sweeter cup.</p>
          </div>
        </div>
        <div className={s.marquee} aria-hidden="true">
          <span className={s.marqueeText}>BREW SLOW · SIP LONG · STAY CURIOUS · </span>
          <span className={s.marqueeText}>BREW SLOW · SIP LONG · STAY CURIOUS · </span>
        </div>
      </section>

      <section className={s.intro}>
        <div className={s.sectionLabel}><span className={s.sectionNumber}>01</span><p className={s.sectionLabelText}>Our approach</p></div>
        <div>
          <h2 className={s.introTitle}>Good coffee should feel easy.</h2>
          <p className={s.introText}>We work with small farms, roast with restraint, and brew every cup to bring out the things nature already put there.</p>
          <Link to="/about" className={s.underlink}>Read our story <ArrowIcon /></Link>
        </div>
        <div className={s.introStat}><strong className={s.statNumber}>7</strong><span className={s.statText}>years of<br />roasting slowly</span></div>
      </section>

      <section className={s.feature}>
        <div className={s.featureImage}>
          <img className={s.featureImg} src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=88" alt="Freshly roasted coffee beans" />
          <span className={s.featureBadge}>SMALL BATCH / BIG CHARACTER</span>
        </div>
        <div className={s.featureCopy}>
          <p className={s.eyebrow}>Made for the moment</p>
          <h2 className={s.featureTitle}>A CUP WITH<br /><em className={s.accent}>NOTHING</em><br />TO HIDE.</h2>
          <p className={s.featureText}>Bright, balanced, and roasted to let the origin speak. Every batch is tasted, adjusted, and brewed with intention.</p>
          <Link to="/menu" className={s.underlink}>Discover the menu <ArrowIcon /></Link>
        </div>
      </section>

      <section className={s.ritual}>
        <div>
          <p className={s.eyebrow}>The daily ritual</p>
          <h2 className={s.ritualTitle}>COME FOR<br />THE COFFEE.<br /><em className={s.accent}>STAY FOR THE FEELING.</em></h2>
        </div>
        <div className={s.ritualList}>
          {rituals.map(([title, copy], index) => (
            <div className={s.ritualRow} key={title}>
              <span className={s.ritualNumber}>{String(index + 1).padStart(2, '0')}</span>
              <p className={s.ritualText}><strong className={s.ritualStrong}>{title}</strong>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.cta}>
        <p>YOUR TABLE IS WAITING</p>
        <h2 className={s.ctaTitle}>MEET US<br /><em className={s.accent}>AT THE BAR.</em></h2>
        <Link className={s.ctaLink} to="/visit">Plan your visit <ArrowIcon /></Link>
      </section>

      <section className={s.blogLink}>
        <p className={`${s.eyebrow} col-span-2`}>From the blogs</p>
        <h2 className={s.blogLinkTitle}>MORE STORIES<br />FOR <em className={s.accent}>CURIOUS</em> PEOPLE.</h2>
        <Link className={s.underlink} to="/blogs">Explore all blogs <ArrowIcon /></Link>
      </section>
    </main>
  )
}

export default HomePage
