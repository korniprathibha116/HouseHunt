import React, { useEffect, useState } from 'react'
import { myBookings, deleteBooking, payBooking } from '../services/bookingService'
import ToastContext from '../context/ToastContext'
import { useContext as useCtx } from 'react'
import ConfirmModal from '../components/ConfirmModal'
import CheckoutModal from '../components/CheckoutModal'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])

  const printReceipt = (booking) => {
    const amount = booking.paymentAmount || booking.propertyId?.price || 0;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Rental Receipt - HouseHunt</title>
          <style>
            body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 40px; color: #333; }
            .receipt-header { text-align: center; border-bottom: 2px solid #eee; padding-bottom: 20px; margin-bottom: 30px; }
            .receipt-title { font-size: 24px; font-weight: bold; color: #28a745; margin-bottom: 5px; }
            .receipt-subtitle { color: #666; font-size: 14px; }
            .receipt-body { margin-bottom: 30px; line-height: 1.6; }
            .receipt-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f9f9f9; }
            .receipt-label { color: #666; }
            .receipt-value { font-weight: 600; }
            .receipt-footer { text-align: center; margin-top: 50px; font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 20px; }
            .btn-print { display: block; width: 200px; margin: 20px auto 0; padding: 10px; background: #007bff; color: white; border: none; border-radius: 5px; text-align: center; font-weight: bold; cursor: pointer; text-decoration: none; }
            @media print {
              .btn-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="receipt-header">
            <div class="receipt-title">Rental Payment Receipt</div>
            <div class="receipt-subtitle">HouseHunt Rental Platform</div>
          </div>
          <div class="receipt-body">
            <div class="receipt-row"><span class="receipt-label">Property:</span><span class="receipt-value">${booking.propertyId?.title || 'Unknown Property'}</span></div>
            <div class="receipt-row"><span class="receipt-label">Transaction ID:</span><span class="receipt-value" style="font-family: monospace;">${booking.paymentTxnId}</span></div>
            <div class="receipt-row"><span class="receipt-label">Payment Method:</span><span class="receipt-value" style="text-transform: capitalize;">${booking.paymentMethod}</span></div>
            <div class="receipt-row"><span class="receipt-label">Amount Paid:</span><span class="receipt-value" style="color: #28a745;">₹${amount.toLocaleString()}</span></div>
            <div class="receipt-row"><span class="receipt-label">Booking Date:</span><span class="receipt-value">${new Date(booking.bookingDate).toLocaleDateString()}</span></div>
          </div>
          <div class="receipt-footer">
            Thank you for booking with HouseHunt!<br>
            This is a computer-generated receipt and does not require signature.
          </div>
          <button class="btn-print" onclick="window.print()">Print Receipt</button>
        </body>
      </html>
    `);
    printWindow.document.close();
  };
  const [checkoutBooking, setCheckoutBooking] = useState(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const fetch = async () => {
    try {
      const res = await myBookings()
      setBookings(res.data)
    } catch (err) {
      showToast('Error fetching bookings', 'danger')
    }
  }

  useEffect(()=>{ fetch() }, [])

  const { showToast } = useCtx(ToastContext)
  const [confirm, setConfirm] = useState({ open:false, id:null, message: '' })
  
  const cancel = async (id) => {
    try {
      await deleteBooking(id)
      showToast('Booking cancelled','info')
      fetch()
    } catch (err) { showToast(err.response?.data?.message || 'Error','danger') }
  }

  const handlePayment = async (bookingId, paymentData) => {
    try {
      const res = await payBooking(bookingId, paymentData)
      showToast('Payment processed successfully', 'success')
      fetch()
      return res
    } catch (err) {
      showToast(err.response?.data?.message || 'Payment processing failed', 'danger')
      throw err
    }
  }

  return (
    <div className="container py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Bookings</h2>
          <p className="text-muted mb-0">Track and manage your property rentals and payments</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-5 border rounded bg-white shadow-sm">
          <div className="fs-1 mb-3">📅</div>
          <h4>No bookings found</h4>
          <p className="text-muted">You haven't booked any properties yet. Head over to the properties catalog to start exploring.</p>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map(b => {
            const isPendingPayment = b.paymentStatus === 'pending' && b.bookingStatus !== 'cancelled';
            const amount = b.paymentAmount || b.propertyId?.price || 0;

            return (
              <div key={b._id} className="col-12 col-md-6 col-lg-6">
                <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                  <div className="card-header bg-light border-0 py-3 d-flex justify-content-between align-items-center">
                    <span className="small text-muted font-monospace">
                      ID: {b._id.substring(b._id.length - 8).toUpperCase()}
                    </span>
                    <span className={`badge ${
                      b.bookingStatus === 'confirmed' ? 'bg-success' :
                      b.bookingStatus === 'pending' ? 'bg-warning text-dark' : 'bg-danger'
                    } px-3 py-2 text-capitalize`} style={{ borderRadius: '20px' }}>
                      Status: {b.bookingStatus}
                    </span>
                  </div>
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold text-truncate mb-2">
                        {b.propertyId?.title || 'Unknown Property'}
                      </h5>
                      <p className="text-muted small mb-3">
                        📅 Renting Date: <strong>{new Date(b.bookingDate).toLocaleDateString()}</strong>
                      </p>

                      <div className="bg-light p-3 rounded-3 mb-4">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="text-muted small">Rent Price:</span>
                          <span className="fw-bold">₹{amount.toLocaleString()}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted small">Payment Status:</span>
                          {b.paymentStatus === 'paid' ? (
                            <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1">
                              ✓ Paid
                            </span>
                          ) : b.bookingStatus === 'cancelled' ? (
                            <span className="badge bg-secondary px-2 py-1">N/A</span>
                          ) : (
                            <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-1">
                              ⚠️ Unpaid
                            </span>
                          )}
                        </div>
                        {b.paymentStatus === 'paid' && (
                          <div className="mt-3 pt-3 border-top">
                            <div className="d-flex justify-content-between mb-1">
                              <span className="text-muted small">Txn ID:</span>
                              <span className="small font-monospace text-dark">{b.paymentTxnId}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                              <span className="text-muted small">Method:</span>
                              <span className="small text-capitalize">{b.paymentMethod}</span>
                            </div>
                            <button
                              className="btn btn-sm btn-outline-primary w-100 py-1"
                              onClick={() => printReceipt(b)}
                              style={{ borderRadius: '6px', fontSize: '0.85rem' }}
                            >
                              📄 View Receipt
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="d-flex gap-2 mt-2">
                      {isPendingPayment && (
                        <button
                          className="btn btn-primary flex-grow-1 py-2 fw-semibold"
                          onClick={() => {
                            setCheckoutBooking(b)
                            setIsCheckoutOpen(true)
                          }}
                          style={{ borderRadius: '8px' }}
                        >
                          💳 Pay Now
                        </button>
                      )}
                      {b.bookingStatus !== 'cancelled' && (
                        <button
                          className={`btn ${isPendingPayment ? 'btn-outline-danger' : 'btn-outline-danger w-100'} py-2`}
                          onClick={() => setConfirm({ open: true, id: b._id, message: 'Are you sure you want to cancel this booking?' })}
                          style={{ borderRadius: '8px' }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Confirmation Modal */}
      {confirm.open && (
        <ConfirmModal
          title="Cancel Booking"
          message={confirm.message}
          onCancel={() => setConfirm({ open:false, id:null, message: '' })}
          onConfirm={async () => { await cancel(confirm.id); setConfirm({ open:false, id:null, message: '' }) }}
        />
      )}

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false)
          setCheckoutBooking(null)
        }}
        booking={checkoutBooking}
        onPaymentSuccess={handlePayment}
      />
    </div>
  )
}

export default MyBookings
