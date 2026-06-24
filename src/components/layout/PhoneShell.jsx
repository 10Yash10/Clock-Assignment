function PhoneShell({ children }) {
  return (
    <div className="app-viewport">
      <aside className="desktop-showcase">
        <p className="showcase-eyebrow">Paperplane Assignment</p>
        <h2>Alarm Clock</h2>
        <p className="showcase-copy">
          A responsive iOS-style alarm app with scroll-pinned clock animation,
          day repeat, snooze, and five complete screens.
        </p>
        <ul className="showcase-list">
          <li>Digital clock with live date</li>
          <li>Alarm list with edit mode</li>
          <li>Add / edit with repeat days</li>
          <li>Snooze &amp; stop when ringing</li>
        </ul>
      </aside>

      <div className="phone-shell">
        <div className="phone-notch" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}

export default PhoneShell
