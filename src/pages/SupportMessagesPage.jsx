import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { supabase } from '../supabase'

const SupportMessagesPage = () => {
  const [supportMessages, setSupportMessages] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')

  const getAllSupportMessages = async () => {
    const { data } = await supabase.from('support_messages').select('*')
    setSupportMessages(data || [])
  }

  useEffect(() => {
    getAllSupportMessages()
  }, [])

  const onDelete = async (id) => {
    await supabase.from('support_messages').delete().eq('id', id)
    await getAllSupportMessages()
  }

  const filteredSupportMessages = supportMessages.filter((item) => {
    const matchesSearch =
      item.user_id?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.message?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    const matchesDate = !dateFilter || item.date === dateFilter
    return matchesSearch && matchesStatus && matchesDate
  })

  return (
    <section>
      <h1 className="page-title">Support Messages</h1>

      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search messages..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="field-input"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="confirmed">confirmed</option>
          <option value="pending">pending</option>
          <option value="cancelled">cancelled</option>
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
              <th>Message Preview</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSupportMessages.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredSupportMessages.map((supportMessage) => (
                <tr key={supportMessage.id}>
                  <td>{supportMessage.user_id}</td>
                  <td>{supportMessage.message}</td>
                  <td>{supportMessage.date}</td>
                  <td>{supportMessage.status}</td>
                  <td>
                    <Button variant="danger" onClick={() => onDelete(supportMessage.id)}>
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

export default SupportMessagesPage
