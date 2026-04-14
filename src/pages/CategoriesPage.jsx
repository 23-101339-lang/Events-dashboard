import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { supabase } from '../supabase'

const CategoriesPage = () => {
  const [categories, setCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)
  const [form, setForm] = useState({ name_en: '', name_ar: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const getAllCategories = async () => {
    const { data } = await supabase.from('categories').select('*')
    setCategories(data || [])
  }

  useEffect(() => {
    getAllCategories()
  }, [])

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!form.name_en.trim()) nextErrors.name_en = 'Required'
    if (!form.name_ar.trim()) nextErrors.name_ar = 'Required'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const { error } = await supabase.from('categories').insert([
      {
        name_en: form.name_en,
        name_ar: form.name_ar,
      },
    ])

    if (error) {
      setSubmitError(error.message)
      return
    }

    await getAllCategories()
    setOpenModal(false)
    setForm({ name_en: '', name_ar: '' })
    setErrors({})
    setSubmitError('')
  }

  const onEditClick = (item) => {
    setActiveCategory(item)
    setForm({ name_en: item.name_en || '', name_ar: item.name_ar || '' })
    setErrors({})
    setSubmitError('')
    setEditModalOpen(true)
  }

  const onEditSubmit = async (event) => {
    event.preventDefault()
    if (!activeCategory?.id) return

    const nextErrors = {}
    if (!form.name_en.trim()) nextErrors.name_en = 'Required'
    if (!form.name_ar.trim()) nextErrors.name_ar = 'Required'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const { error } = await supabase
      .from('categories')
      .update({ name_en: form.name_en, name_ar: form.name_ar })
      .eq('id', activeCategory.id)

    if (error) {
      setSubmitError(error.message)
      return
    }

    await getAllCategories()
    setEditModalOpen(false)
    setActiveCategory(null)
    setSubmitError('')
  }

  const onDeleteConfirm = async () => {
    if (!activeCategory?.id) return
    const { error } = await supabase.from('categories').delete().eq('id', activeCategory.id)
    if (error) {
      setSubmitError(error.message)
      return
    }
    await getAllCategories()
    setDeleteModalOpen(false)
    setActiveCategory(null)
    setSubmitError('')
  }

  const filteredCategories = categories.filter((category) => {
    return (
      category.name_en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.name_ar?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  return (
    <section>
      <div className="page-title-row">
        <h1 className="page-title">Categories Management</h1>
        <Button onClick={() => setOpenModal(true)}>+ Add Category</Button>
      </div>

      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="table-wrap">
        <table className="data-table" cellPadding="8" cellSpacing="0" border="1">
          <thead>
            <tr>
              <th>Name (EN)</th>
              <th>Name (AR)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredCategories.map((category) => (
                <tr key={category.id ?? category.name_en}>
                  <td>{category.name_en}</td>
                  <td>{category.name_ar}</td>
                  <td>
                    <div className="table-actions">
                      <Button variant="secondary" onClick={() => onEditClick(category)}>
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setActiveCategory(category)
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

      <Modal open={openModal} title="Add New Category" onClose={() => setOpenModal(false)}>
        <form onSubmit={onSubmit} className="modal-form">
          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Name (EN)</span>
              <input
                className={`field-input ${errors.name_en ? 'field-input-error' : ''}`}
                value={form.name_en}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name_en: event.target.value }))
                }
              />
            </label>
            <label className="field">
              <span className="field-label">Name (AR)</span>
              <input
                className={`field-input ${errors.name_ar ? 'field-input-error' : ''}`}
                value={form.name_ar}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name_ar: event.target.value }))
                }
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

      <Modal open={editModalOpen} title="Edit Category" onClose={() => setEditModalOpen(false)}>
        <form onSubmit={onEditSubmit} className="modal-form">
          <div className="modal-grid">
            <label className="field">
              <span className="field-label">Name (EN)</span>
              <input
                className={`field-input ${errors.name_en ? 'field-input-error' : ''}`}
                value={form.name_en}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name_en: event.target.value }))
                }
              />
            </label>
            <label className="field">
              <span className="field-label">Name (AR)</span>
              <input
                className={`field-input ${errors.name_ar ? 'field-input-error' : ''}`}
                value={form.name_ar}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name_ar: event.target.value }))
                }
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

      <Modal
        open={deleteModalOpen}
        title="Delete Category"
        onClose={() => setDeleteModalOpen(false)}
      >
        <div className="modal-form">
          <p>Are you sure you want to delete this category?</p>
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

export default CategoriesPage
