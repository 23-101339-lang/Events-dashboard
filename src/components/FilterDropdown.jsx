import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function FilterDropdown({ label = 'Filter' }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="filter-dropdown">
      <button type="button" className="filter-trigger" onClick={() => setOpen((prev) => !prev)}>
        <span>{label}</span>
        <ChevronDown size={16} className={open ? 'rotate-icon' : ''} />
      </button>
      {open ? (
        <div className="filter-menu">
          <button type="button">All</button>
          <button type="button">Newest</button>
          <button type="button">Oldest</button>
        </div>
      ) : null}
    </div>
  )
}
