import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BrandLogo } from './Icons.jsx'
import { s } from '../tailwindStyles.js'

const links = [
  ['About', '/about'],
  ['Menu', '/menu'],
  ['Journal', '/journal'],
  ['Blogs', '/blogs'],
  ['Visit', '/visit'],
]

const footerGroups = [
  { title: 'Explore', links: [['Our story', '/about'], ['Coffee menu', '/menu'], ['Journal', '/journal'], ['Blogs', '/blogs']] },
  { title: 'Visit', links: [['Find us', '/visit'], ['Email us', 'mailto:hello@sereincoffee.co'], ['Call +1 718 555 0142', 'tel:+17185550142']] },
]

function Layout() {
  const location = useLocation()
  const [openPath, setOpenPath] = useState(null)
  const menuOpen = openPath === location.pathname

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpenPath(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <div className={s.shell}>
      <header className={s.topbar}>
        <NavLink className={s.wordmark} to="/" aria-label="Serein Coffee home" onClick={() => setOpenPath(null)}><BrandLogo /></NavLink>
        <nav id="primary-navigation" className={`${s.nav} ${menuOpen ? s.navOpen : s.navClosed}`} aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => `${s.navLink} ${isActive ? 'active' : ''}`} onClick={() => setOpenPath(null)}>{label}</NavLink>
          ))}
          <NavLink className={s.navOrder} to="/menu" onClick={() => setOpenPath(null)}>Order coffee <span>→</span></NavLink>
        </nav>
        <button className={s.menuButton} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setOpenPath(menuOpen ? null : location.pathname)}>
          <span className={`${s.menuLine} ${menuOpen ? s.menuLineOneOpen : ''}`} />
          <span className={`${s.menuLine} ${menuOpen ? s.menuLineTwoOpen : ''}`} />
        </button>
      </header>

      <Outlet />

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div className={s.footerBrand}>
            <NavLink className={s.footerWordmark} to="/" aria-label="Serein Coffee home"><BrandLogo /></NavLink>
            <p className={s.footerBrandText}>Thoughtful coffee for slow moments,<br />made with care in Brooklyn.</p>
          </div>
          {footerGroups.map(({ title, links: groupLinks }) => (
            <div className={s.footerNav} key={title}>
              <span className={s.footerLabel}>{title}</span>
              {groupLinks.map(([label, path]) => path.startsWith('/') ? (
                <NavLink className={s.footerLink} to={path} key={path}>{label}</NavLink>
              ) : (
                <a className={s.footerLink} href={path} key={path}>{label}</a>
              ))}
            </div>
          ))}
          <div className={s.footerNewsletter}>
            <span className={s.footerLabel}>Stay in the loop</span>
            <p className={s.footerNewsText}>Fresh stories and seasonal coffee, occasionally.</p>
            <form className={s.footerForm} onSubmit={(event) => event.preventDefault()}>
              <label><span className="sr-only">Email address</span><input className={s.footerInput} type="email" placeholder="Your email address" aria-label="Email address" /></label>
              <button className={s.footerButton} type="submit" aria-label="Subscribe">→</button>
            </form>
          </div>
        </div>
        <div className={s.footerBottom}>
          <p className={s.footerBottomText}>© 2026 SEREIN COFFEE CO.</p>
          <p className={s.footerBottomText}>COFFEE FOR SLOW MOMENTS.</p>
          <div className={s.footerSocials}>
            <a className={s.footerSocial} href="#instagram">Instagram</a>
            <a className={s.footerSocial} href="#tiktok">TikTok</a>
            <a className={s.footerSocial} href="#pinterest">Pinterest</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
