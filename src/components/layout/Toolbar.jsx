function Toolbar({ links }) {
  return (
    <nav className="toolbar" aria-label="Main tabs">
      <div className="toolbar-inner">
        {links.map((link) => (
          <a
            className={link.active ? 'link active' : 'link'}
            href={link.href}
            key={link.href}
          >
            {link.label}
            {link.badge > 0 && <sup>{link.badge}</sup>}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Toolbar
