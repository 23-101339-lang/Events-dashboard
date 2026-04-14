import { ChevronLeft, ChevronRight } from 'lucide-react'

export function Pagination() {
  return (
    <div className="pagination-wrap">
      <span>Page 1 of 1</span>
      <div className="pagination-actions">
        <button type="button" aria-label="Previous page">
          <ChevronLeft size={16} />
        </button>
        <button type="button" aria-label="Next page">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
