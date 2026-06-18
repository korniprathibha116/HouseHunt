import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { deleteProperty } from '../services/propertyService'
import ToastContext from '../context/ToastContext'
import ConfirmModal from '../components/ConfirmModal'
import { useContext as useCtx } from 'react'

const MyProperties = () => {
  const [props, setProps] = useState([])

  const fetch = async () => {
    const res = await api.get('/properties/my')
    setProps(res.data)
  }

  useEffect(()=>{ fetch() }, [])

  const { showToast } = useCtx(ToastContext)
  const [confirm, setConfirm] = useState({ open:false, id:null, message: '' })
  const remove = async (id) => {
    try {
      await deleteProperty(id)
      showToast('Property deleted','info')
      fetch()
    } catch (err) { showToast(err.response?.data?.message || 'Error','danger') }
  }

  return (
    <div className="container mt-4 mb-5">
      <h3 className="mb-4">My Properties</h3>
      {props.length === 0 ? (
        <div className="alert alert-info">No properties yet. <a href="/add-property">Add one now</a></div>
      ) : (
        <div className="row">
          {props.map(p=> (
            <div className="col-md-6 mb-4" key={p._id}>
              <div className="card h-100" style={{boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px', overflow: 'hidden', border: 'none'}}>
                {p.imageUrl && <img src={p.imageUrl} className="card-img-top" alt="" style={{height: '250px', objectFit: 'cover'}} />}
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h5 className="card-title mb-0" style={{fontWeight: '700', color: '#111827'}}>{p.title}</h5>
                    <span className={`badge ${p.status === 'approved' ? 'bg-success' : p.status === 'pending' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-muted small mb-2">
                    <span className="badge bg-primary me-2" style={{fontSize: '0.85rem', padding: '4px 8px'}}>{p.propertyType}</span>
                    <span>📍 {p.location}</span>
                  </p>
                  <p className="small mb-2">
                    <strong>Status:</strong> {p.status === 'approved' ? 'Confirmed' : p.status === 'pending' ? 'Pending' : 'Rejected'}
                  </p>
                  <p className="small mb-2">
                    🛏️ {p.bedrooms} Bedroom • 🚿 {p.bathrooms} Bathroom
                  </p>
                  <p style={{fontSize: '1.2rem', color: '#28a745', fontWeight: '700', marginBottom: '10px'}}>
                    ₹{p.price?.toLocaleString()}/month
                  </p>
                  {p.ownerContact && (
                    <p className="small text-muted mb-3">
                      <strong>Contact:</strong> <a href={`tel:${p.ownerContact}`}>{p.ownerContact}</a>
                    </p>
                  )}
                  {p.roomImages && p.roomImages.length > 0 && (
                    <p className="small text-muted mb-3">📸 {p.roomImages.length} room images</p>
                  )}
                  <button className="btn btn-sm btn-danger w-100" onClick={()=>setConfirm({ open:true, id:p._id, message:'Delete this property?' })}>🗑️ Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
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

export default MyProperties
