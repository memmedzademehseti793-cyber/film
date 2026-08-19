import React from 'react'
import { Link } from 'react-router-dom'
import './header.scss'

const Header = () => {
  return (
    <header className="site-header">
      <nav className="shop-nav">
        <div className="shop-nav__inner">
          <Link to="/" className="shop-brand">
            <img src="https://flowbite.com/docs/images/logo.svg" alt="Shopmeddin" />
            <span>Shopmeddin</span>
          </Link>

          <div className="shop-links">
            <Link to="/">Home</Link>
            <Link to="/catalog">Catalog</Link>
            <Link to="/tv-show">TV Show</Link>
          </div>

          <button type="button" className="shop-search" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header
