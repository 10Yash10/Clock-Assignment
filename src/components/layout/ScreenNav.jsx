function ScreenNav({ left, title, right }) {
  return (
    <header className="screen-nav">
      <div className="nav-slot nav-left">{left}</div>
      <h1>{title}</h1>
      <div className="nav-slot nav-right">{right}</div>
    </header>
  )
}

export default ScreenNav
