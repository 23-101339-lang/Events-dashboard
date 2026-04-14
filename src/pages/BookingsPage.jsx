import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { supabase } from '../supabase'

const statusOptions = ['confirmed', 'pending', 'cancelled']

const BookingsPage = () => {
  const [bookings, setBookings] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const getAllBookings = async () => {
    const { data } = await supabase.from('bookings').select('*')
    setBookings(data || [])
  }

  useEffect(() => {
    getAllBookings()
  }, [])

  const onChangeStatus = async (id, status) => {
    await supabase.from('bookings').update({ status }).eq('id', id)
    await getAllBookings()
  }

  const onDelete = async (id) => {
    await supabase.from('bookings').delete().eq('id', id)
    await getAllBookings()
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.user_id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.event_id?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <section>
      <h1 className="page-title">Bookings Management</h1>
      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search bookings..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="field-input"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table" cellPadding="8" cellSpacing="0" border="1">
          <thead>
            <tr>
              <th>User</th>
              <th>Event</th>
              <th>Tickets</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.user_id}</td>
                  <td>{booking.event_id}</td>
                  <td>{booking.tickets}</td>
                  <td>
                    <select
                      className="field-input"
                      value={booking.status || 'pending'}
                      onChange={(event) => onChangeStatus(booking.id, event.target.value)}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Button variant="danger" onClick={() => onDelete(booking.id)}>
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

export default BookingsPage
