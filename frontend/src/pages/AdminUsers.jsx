import React, { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../services/adminService'
import ConfirmModal from '../components/ConfirmModal'
import ToastContext from '../context/ToastContext'
import { useContext as useCtx } from 'react'

const AdminUsers = () => {
  const [users, setUsers] = useState([])
  const [confirm, setConfirm] = useState({ open:false, id:null, message: '' })
  const { showToast } = useCtx(ToastContext)

  const fetch = async () => { const res = await getUsers(); setUsers(res.data) }
  useEffect(()=>{ fetch() }, [])

  const remove = async (id) => {
    try {
      await deleteUser(id)
      showToast('User deleted','info')
      fetch()
    } catch (err) { showToast('Error deleting user','danger') }
  }

  return (
    <div>
      <h3>All Users</h3>
      <ul className="list-group">
        {users.map(u=> (
          <li key={u._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>{u.name} — {u.email} — {u.role}</div>
            <div><button className="btn btn-sm btn-danger" onClick={()=>setConfirm({ open:true, id:u._id, message:`Delete user ${u.email}?` })}>Delete</button></div>
          </li>
        ))}
      </ul>

      {confirm.open && (
        <ConfirmModal
          title="Confirm"
          message={confirm.message}
          onCancel={() => setConfirm({ open:false, id:null, message: '' })}
          onConfirm={async () => { await remove(confirm.id); setConfirm({ open:false, id:null, message: '' }) }}
        />
      )}
    </div>
  )
}

export default AdminUsers
