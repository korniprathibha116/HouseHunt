import React from 'react'

const ConfirmModal = ({ title = 'Confirm', message, onConfirm, onCancel }) => {
  return (
    <div className="modal" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} onClick={onCancel}>
      <div className="modal-dialog" onClick={e => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p>{message}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={onConfirm}>Confirm</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
