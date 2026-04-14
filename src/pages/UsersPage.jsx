import React, { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { supabase } from '../supabase'

const roleOptions = ['admin', 'user']

const UsersPage = () => {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const getAllUsers = async () => {
    const { data } = await supabase.from('users').select('*')
    setUsers(data || [])
  }

  useEffect(() => {
    getAllUsers()
  }, [])

  const onChangeRole = async (id, role) => {
    await supabase.from('users').update({ role }).eq('id', id)
    await getAllUsers()
  }

  const onDelete = async (id) => {
    await supabase.from('users').delete().eq('id', id)
    await getAllUsers()
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  return (
    <section>
      <h1 className="page-title">Users Management</h1>

      <div className="toolbar">
        <input
          className="search-input field-input"
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="field-input"
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
        >
          <option value="all">All roles</option>
          {roleOptions.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table className="data-table" cellPadding="8" cellSpacing="0" border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-cell">
                  No data available
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      className="field-input"
                      value={user.role || 'user'}
                      onChange={(event) => onChangeRole(user.id, event.target.value)}
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Button variant="danger" onClick={() => onDelete(user.id)}>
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

export default UsersPage
