import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ConfirmModal from '../components/ConfirmModal'
import ToastContext from '../context/ToastContext'
import { useContext as useCtx } from 'react'
import PropertyCard from '../components/PropertyCard'
import '../styles/dashboard.css'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    properties: 0,
    pending: 0,
    approved: 0,
  });

  const [props, setProps] = useState([]);
  const [confirm, setConfirm] = useState({ open:false, id:null, action:null, message: '' })
  const { showToast } = useCtx(ToastContext)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const u = await api.get('/admin/users');
        const p = await api.get('/admin/properties');

        setStats({
          users: u.data.length,
          properties: p.data.length,
          pending: p.data.filter((x) => x.status === 'pending').length,
          approved: p.data.filter((x) => x.status === 'approved').length,
        });

        setProps(p.data);
      } catch (error) {
        console.error('Error fetching admin dashboard data:', error);
      }
    };

    fetchData();
  }, []);

  const approve = async (id) => {
    try {
      await api.put(`/admin/properties/${id}/approve`);
      const p = await api.get('/admin/properties');
      setProps(p.data);
      setStats((prev) => ({
        ...prev,
        pending: p.data.filter((x) => x.status === 'pending').length,
        approved: p.data.filter((x) => x.status === 'approved').length,
      }));
      showToast('Property approved','success')
    } catch (error) {
      console.error('Error approving property:', error);
      showToast('Error approving property','danger')
    }
  };

  const reject = async (id) => {
    try {
      await api.put(`/admin/properties/${id}/reject`);

      const p = await api.get('/admin/properties');

      setProps(p.data);
      setStats((prev) => ({
        ...prev,
        pending: p.data.filter((x) => x.status === 'pending').length,
        approved: p.data.filter((x) => x.status === 'approved').length,
      }));
      showToast('Property rejected','info')
    } catch (error) {
      console.error('Error rejecting property:', error);
      showToast('Error rejecting property','danger')
    }
  };

  const HouseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
      <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 7.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V7.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.707 1.5Z"/>
    </svg>
  )

  const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
      <path d="M15 14s1 0 1-1V4s0-1-1-1H1s-1 0-1 1v9s0 1 1 1h14zM1 13h14V4H1v9zm5-7a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM6 9.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm7 0a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/>
    </svg>
  )

  const PendingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
      <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/>
      <path d="M7.5 3a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H4a.5.5 0 0 1 0-1h3V3.5a.5.5 0 0 1 .5-.5z"/>
    </svg>
  )

  const ApprovedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden>
      <path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
    </svg>
  )

  return (
    <div className="container mt-4">
      <div className="admin-header mb-5">
        <h1>Admin Dashboard</h1>
        <p className="text-muted">Manage properties, users, and approvals</p>
      </div>

      <div className="row mb-5 g-3">
        <div className="col-md-6 col-lg-3">
          <div className="stat-card stat-card-users">
            <div className="stat-icon"><UsersIcon /></div>
            <div className="stat-content">
              <div className="stat-value">{stats.users}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="stat-card stat-card-properties">
            <div className="stat-icon"><HouseIcon /></div>
            <div className="stat-content">
              <div className="stat-value">{stats.properties}</div>
              <div className="stat-label">Total Properties</div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="stat-card stat-card-approved">
            <div className="stat-icon"><ApprovedIcon /></div>
            <div className="stat-content">
              <div className="stat-value">{stats.approved}</div>
              <div className="stat-label">Approved</div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="stat-card stat-card-pending">
            <div className="stat-icon"><PendingIcon /></div>
            <div className="stat-content">
              <div className="stat-value">{stats.pending}</div>
              <div className="stat-label">Pending Review</div>
            </div>
          </div>
        </div>
      </div>

      <div className="properties-section">
        <h3 className="mb-4">
          <HouseIcon className="me-2" style={{width:28, height:28, display:'inline'}} />
          All Properties
        </h3>

        <div className="row g-3">
          {props.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p._id}>
              <PropertyCard
                property={p}
                onApprove={(id) => setConfirm({ open:true, id, action: 'approve', message: `Approve property?` })}
                onReject={(id) => setConfirm({ open:true, id, action: 'reject', message: `Reject property?` })}
              />
            </div>
          ))}
        </div>
      </div>

      {confirm.open && (
        <ConfirmModal
          title="Confirm"
          message={confirm.message}
          onCancel={() => setConfirm({ open:false, id:null, action:null, message: '' })}
          onConfirm={async () => {
            const { id, action } = confirm
            setConfirm({ open:false, id:null, action:null, message: '' })
            if (action === 'approve') await approve(id)
            if (action === 'reject') await reject(id)
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboard;