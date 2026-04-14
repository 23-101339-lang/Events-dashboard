import { Search } from 'lucide-react'

export function SearchBar({ placeholder = 'Search...', className = '' }) {
  return (
    <div className={`search-wrap ${className}`.trim()}>
      <Search size={18} />
      <input className="search-input" type="text" placeholder={placeholder} />
    </div>
  )
}
