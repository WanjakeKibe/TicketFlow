
import './topbar.css'

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="topbar-actions">
        <input
          type="search"
          placeholder="Search tickets..."
          className="search-input"
        />

        <div className="topbar-avatar">JW</div>
      </div>
    </header>
  )
}

export default Topbar
