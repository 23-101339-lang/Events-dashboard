import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { supabase } from '../supabase'

const categoryOptions = ['Music', 'Conference', 'Art', 'Sports']

const EventsPage = () => {
  const [events, setEvents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [activeEvent, setActiveEvent] = useState(null)
  const [form, setForm] = useState({
    title_en: '',
    title_ar: '',
    category: 'Music',
    date: '',
    price: '',
  })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const getAllEvents = async () => {
    const { data } = await supabase.from('events').select('*')
    setEvents(data || [])
  }

  useEffect(() => {
    getAllEvents()
  }, [])

  const onChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const onEditClick = (item) => {
    setActiveEvent(item)
    setForm({
      title_en: item.title_en || '',
      title_ar: item.title_ar || '',
      category: item.category || 'Music',
      date: item.date || '',
      price: item.price ?? '',
    })
    setErrors({})
    setSubmitError('')
    setEditModalOpen(true)
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.title_en.trim()) nextErrors.title_en = 'Required'
    if (!form.title_ar.trim()) nextErrors.title_ar = 'Required'
    if (!form.category.trim()) nextErrors.category = 'Required'
    if (!form.date.trim()) nextErrors.date = 'Required'
    if (!form.price.trim()) nextErrors.price = 'Required'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const { error } = await supabase.from('events').insert([
      {
        title_en: form.title_en,
        title_ar: form.title_ar,
        category: form.category,
        date: form.date,
        price: Number(form.price),
      },
    ])

    if (error) {
      setSubmitError(error.message)
      return
    }

    await getAllEvents()
    setOpenModal(false)
    setForm({
      title_en: '',
      title_ar: '',
      category: 'Music',
      date: '',
      price: '',
    })
    setErrors({})
    setSubmitError('')
  }

  const onEditSubmit = async (event) => {
    event.preventDefault()
    if (!activeEvent?.id) return

    const nextErrors = {}
    if (!form.title_en.trim()) nextErrors.title_en = 'Required'
    if (!form.title_ar.trim()) nextErrors.title_ar = 'Required'
    if (!form.category.trim()) nextErrors.category = 'Required'
    if (!form.date.trim()) nextErrors.date = 'Required'
    if (!form.price.toString().trim()) nextErrors.price = 'Required'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const { error } = await supabase
      .from('events')
      .update({
        title_en: form.title_en,
        title_ar: form.title_ar,
        category: form.category,
        date: form.date,
        price: Number(form.price),
      })
      .eq('id', activeEvent.id)

    if (error) {
      setSubmitError(error.message)
      return
    }

    await getAllEvents()
    setEditModalOpen(false)
    setActiveEvent(null)
    setSubmitError('')
  }

  const onDeleteConfirm = async () => {
    if (!activeEvent?.id) return
    const { error } = await supabase.from('events').delete().eq('id', activeEvent.id)
    if (error) {
      setSubmitError(error.message)
      return
    }
    await getAllEvents()
    setDeleteModalOpen(false)
    setActiveEvent(null)
    setSubmitError('')
  }

  const filteredEvents = events.filter((item) => {
    const matchesSearch =
      item.title_en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.title_ar?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    const matchesDate = !dateFilter || item.date === dateFilter
    return matchesSearch && matchesCategory && matchesDate
  })

  return (
    <section>
      <div className="page-title-row">
        <h1 className="page-title">Events Management</h1>
        <Button onClick={() => setOpenModal(true)}>+ Add Event</Button>
      </div>

      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="field-input"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="all">All categories</option>
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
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
              <th>Title (EN)</th>
              <th>Title (AR)</th>
              <th>Category</th>
              <th>Date</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredEvents.map((item) => (
                <tr key={item.id ?? `${item.title_en}-${item.date}`}>
                  <td>{item.title_en}</td>
                  <td>{item.title_ar}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>{item.price}</td>
                  <td>
                    <div className="table-actions">
                      <Button variant="secondary" onClick={() => onEditClick(item)}>
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setActiveEvent(item)
                          setSubmitError('')
                          setDeleteModalOpen(true)
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal open={openModal} title="Add New Event" onClose={() => setOpenModal(false)}>
        <form onSubmit={onSubmit} className="modal-form">
          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Title (EN)</span>
              <input
                className={`field-input ${errors.title_en ? 'field-input-error' : ''}`}
                value={form.title_en}
                onChange={(event) => onChange('title_en', event.target.value)}
              />
            </label>
            <label className="field">
              <span className="field-label">Title (AR)</span>
              <input
                className={`field-input ${errors.title_ar ? 'field-input-error' : ''}`}
                value={form.title_ar}
                onChange={(event) => onChange('title_ar', event.target.value)}
              />
            </label>
          </div>

          <label className="field">
            <span className="field-label">Category</span>
            <select
              className={`field-input ${errors.category ? 'field-input-error' : ''}`}
              value={form.category}
              onChange={(event) => onChange('category', event.target.value)}
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Date</span>
              <input
                type="date"
                className={`field-input ${errors.date ? 'field-input-error' : ''}`}
                value={form.date}
                onChange={(event) => onChange('date', event.target.value)}
              />
            </label>
            <label className="field">
              <span className="field-label">Price</span>
              <input
                type="number"
                min="0"
                className={`field-input ${errors.price ? 'field-input-error' : ''}`}
                value={form.price}
                onChange={(event) => onChange('price', event.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setOpenModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
          {submitError ? <span className="field-error">{submitError}</span> : null}
        </form>
      </Modal>

      <Modal open={editModalOpen} title="Edit Event" onClose={() => setEditModalOpen(false)}>
        <form onSubmit={onEditSubmit} className="modal-form">
          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Title (EN)</span>
              <input
                className={`field-input ${errors.title_en ? 'field-input-error' : ''}`}
                value={form.title_en}
                onChange={(event) => onChange('title_en', event.target.value)}
              />
            </label>
            <label className="field">
              <span className="field-label">Title (AR)</span>
              <input
                className={`field-input ${errors.title_ar ? 'field-input-error' : ''}`}
                value={form.title_ar}
                onChange={(event) => onChange('title_ar', event.target.value)}
              />
            </label>
          </div>

          <label className="field">
            <span className="field-label">Category</span>
            <select
              className={`field-input ${errors.category ? 'field-input-error' : ''}`}
              value={form.category}
              onChange={(event) => onChange('category', event.target.value)}
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Date</span>
              <input
                type="date"
                className={`field-input ${errors.date ? 'field-input-error' : ''}`}
                value={form.date}
                onChange={(event) => onChange('date', event.target.value)}
              />
            </label>
            <label className="field">
              <span className="field-label">Price</span>
              <input
                type="number"
                min="0"
                className={`field-input ${errors.price ? 'field-input-error' : ''}`}
                value={form.price}
                onChange={(event) => onChange('price', event.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
          {submitError ? <span className="field-error">{submitError}</span> : null}
        </form>
      </Modal>

      <Modal open={deleteModalOpen} title="Delete Event" onClose={() => setDeleteModalOpen(false)}>
        <div className="modal-form">
          <p>Are you sure you want to delete this event?</p>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={onDeleteConfirm}>
              Delete
            </Button>
          </div>
          {submitError ? <span className="field-error">{submitError}</span> : null}
        </div>
      </Modal>
    </section>
  )
}

export default EventsPage
