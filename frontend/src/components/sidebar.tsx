
import './sidebar.css'

function sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">T</div>
        <h2>TicketFlow</h2>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-heading">WORKSPACE</p>

        <a href="#" className="nav-link active">
          <span className="nav-icon">▦</span>
          Dashboard
        </a>

        <a href="#" className="nav-link">
          <span className="nav-icon">▤</span>
          All Tickets
        </a>

        <a href="#" className="nav-link">
          <span className="nav-icon">◷</span>
          My Tickets
        </a>

        <a href="#" className="nav-link">
          <span className="nav-icon">◉</span>
          Customers
        </a>

        <p className="nav-heading">MANAGEMENT</p>

        <a href="#" className="nav-link">
          <span className="nav-icon">▧</span>
          Departments
        </a>

        <a href="#" className="nav-link">
          <span className="nav-icon">⚙</span>
          Settings
        </a>
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">JW</div>
        <div>
          <p className="user-name">John Wanjake</p>
          <p className="user-role">Administrator</p>
        </div>
      </div>
    </aside>
  )
}

export default sidebar
