import { LogOut, Menu } from 'lucide-react'

export function TopNavbar({ onMenuClick, onLogout }) {
  return (
    <header className="top-navbar">
      <button type="button" className="menu-btn" onClick={onMenuClick} aria-label="Toggle sidebar">
        <Menu size={20} />
      </button>
      <div className="admin-actions">
        <div className="avatar">A</div>
        <span>Admin User</span>
        <button type="button" className="logout-btn" onClick={onLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  )
}
