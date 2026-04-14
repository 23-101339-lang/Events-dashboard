import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { supabase } from '../supabase'

const FeedbackReviewsPage = () => {
  const [feedbackReviews, setFeedbackReviews] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')

  const getAllFeedbackReviews = async () => {
    const { data } = await supabase.from('feedback').select('*')
    setFeedbackReviews(data || [])
  }

  useEffect(() => {
    getAllFeedbackReviews()
  }, [])

  const onDelete = async (id) => {
    await supabase.from('feedback').delete().eq('id', id)
    await getAllFeedbackReviews()
  }

  const filteredFeedbackReviews = feedbackReviews.filter((item) => {
    const matchesSearch =
      item.user_id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.comment?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRating = ratingFilter === 'all' || String(item.rating) === ratingFilter
    const matchesDate = !dateFilter || item.date === dateFilter
    return matchesSearch && matchesRating && matchesDate
  })

  return (
    <section>
      <h1 className="page-title">Feedback / Reviews</h1>

      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search feedback..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="field-input"
          value={ratingFilter}
          onChange={(event) => setRatingFilter(event.target.value)}
        >
          <option value="all">All ratings</option>
          <option value="5">5</option>
          <option value="4">4</option>
          <option value="3">3</option>
          <option value="2">2</option>
          <option value="1">1</option>
        </select>
        <input
          className="field-input"
          type="date"
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
        />
      </div>

      <div className="table-wrap">
        <table className="data-table" cellPadding="8" cellSpacing="0" border="1">
          <thead>
            <tr>
              <th>User</th>
              <th>Event</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFeedbackReviews.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredFeedbackReviews.map((feedbackReview) => (
                <tr key={feedbackReview.id}>
                  <td>{feedbackReview.user_id}</td>
                  <td>{feedbackReview.event_id}</td>
                  <td>{feedbackReview.rating}</td>
                  <td>{feedbackReview.comment}</td>
                  <td>{feedbackReview.date}</td>
                  <td>
                    <Button variant="danger" onClick={() => onDelete(feedbackReview.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default FeedbackReviewsPage
