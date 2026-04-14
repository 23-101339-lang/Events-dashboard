import {
  CalendarDays,
  LayoutDashboard,
  MessageCircle,
  Star,
  Tag,
  Ticket,
  Users,
  FileText,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/events', icon: CalendarDays, label: 'Events' },
  { to: '/bookings', icon: Ticket, label: 'Bookings' },
  { to: '/categories', icon: Tag, label: 'Categories' },
  { to: '/users', icon: Users, label: 'Users' },
  { to: '/support-messages', icon: MessageCircle, label: 'Support Messages' },
  { to: '/feedback-reviews', icon: Star, label: 'Feedback / Reviews' },
  { to: '/site-content', icon: FileText, label: 'Site Content' },
]

export function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand-wrap">
          <h2 className="sidebar-brand">Event Admin</h2>
          <button type="button" className="sidebar-close" onClick={onClose} aria-label="Close sidebar">
            <X size={18} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              end={to === '/'}
              className={({ isActive }) => `side-link ${isActive ? 'side-link-active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      {mobileOpen ? <button type="button" className="sidebar-overlay" onClick={onClose} /> : null}
    </>
  )
}
