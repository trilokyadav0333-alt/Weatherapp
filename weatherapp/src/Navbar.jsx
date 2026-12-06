import { Link, NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Weatherly home">
        <span className="brand-mark" aria-hidden="true">W</span>
        <span>Weatherly</span>
      </Link>
      <div className="header-actions">
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li><NavLink to="/">Weather</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          aria-pressed={theme === 'dark'}
        >
          <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>
    </header>
  )
}


export default Navbar;