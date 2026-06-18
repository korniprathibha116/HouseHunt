import React, { useState, useEffect } from 'react'
import '../styles/checkoutModal.css'

const CheckoutModal = ({ isOpen, onClose, booking, onPaymentSuccess }) => {
  const [method, setMethod] = useState('card') // card, upi, netbanking, wallet
  
  const printReceipt = () => {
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
            <div class="receipt-row"><span class="receipt-label">Property:</span><span class="receipt-value">${booking?.propertyId?.title || 'Unknown Property'}</span></div>
            <div class="receipt-row"><span class="receipt-label">Transaction ID:</span><span class="receipt-value" style="font-family: monospace;">${txnDetails?.paymentTxnId}</span></div>
            <div class="receipt-row"><span class="receipt-label">Payment Method:</span><span class="receipt-value" style="text-transform: capitalize;">${txnDetails?.paymentMethod}</span></div>
            <div class="receipt-row"><span class="receipt-label">Amount Paid:</span><span class="receipt-value" style="color: #28a745;">₹${amount.toLocaleString()}</span></div>
            <div class="receipt-row"><span class="receipt-label">Booking Date:</span><span class="receipt-value">${new Date(booking?.bookingDate).toLocaleDateString()}</span></div>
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
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState('')
  const [success, setSuccess] = useState(false)
  const [txnDetails, setTxnDetails] = useState(null)

  // Card details
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolder, setCardHolder] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [focusedField, setFocusedField] = useState('')

  // UPI details
  const [upiId, setUpiId] = useState('')
  const [upiError, setUpiError] = useState('')

  // Netbanking details
  const [bank, setBank] = useState('HDFC')

  // Wallet details
  const [wallet, setWallet] = useState('Paytm')

  // Errors
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (isOpen) {
      // Reset state on open
      setMethod('card')
      setLoading(false)
      setSuccess(false)
      setTxnDetails(null)
      setCardNumber('')
      setCardHolder('')
      setExpiry('')
      setCvv('')
      setUpiId('')
      setFormError('')
      setUpiError('')
    }
  }, [isOpen])

  if (!isOpen) return null

  // Card number formatter: adds spaces every 4 digits
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 16) {
      const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ')
      setCardNumber(formatted)
    }
  }

  // Expiry formatter: MM/YY
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length <= 4) {
      if (value.length > 2) {
        value = `${value.slice(0, 2)}/${value.slice(2)}`
      }
      setExpiry(value)
    }
  }

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 3) {
      setCvv(value)
    }
  }

  const validateUpi = (id) => {
    const pattern = /^[\w.-]+@[\w.-]+$/
    if (!id) return 'UPI ID is required'
    if (!pattern.test(id)) return 'Invalid UPI ID format (e.g. user@bank)'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    // Validate based on payment method
    let payload = { paymentMethod: method }

    if (method === 'card') {
      const cleanCard = cardNumber.replace(/\s/g, '')
      if (cleanCard.length < 16) return setFormError('Card number must be 16 digits')
      if (!cardHolder.trim()) return setFormError('Card holder name is required')
      if (expiry.length < 5) return setFormError('Expiry must be MM/YY')
      const [m, y] = expiry.split('/')
      if (Number(m) < 1 || Number(m) > 12) return setFormError('Invalid expiry month')
      if (cvv.length < 3) return setFormError('CVV must be 3 digits')

      payload = {
        ...payload,
        cardNumber: cleanCard,
        cardHolder: cardHolder.trim(),
        expiry,
        cvv
      }
    } else if (method === 'upi') {
      const err = validateUpi(upiId)
      if (err) return setFormError(err)
      payload = { ...payload, upiId: upiId.trim() }
    } else if (method === 'netbanking') {
      if (!bank) return setFormError('Please select a bank')
      payload = { ...payload, bankName: bank }
    } else if (method === 'wallet') {
      if (!wallet) return setFormError('Please select a wallet')
      payload = { ...payload, walletName: wallet }
    }

    // Process payment simulation
    setLoading(true)
    const steps = [
      'Verifying payment information...',
      'Securing payment channel...',
      'Authorizing transaction with bank...',
      'Generating booking receipt...'
    ]

    for (let i = 0; i < steps.length; i++) {
      setLoadingStep(steps[i])
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    try {
      const res = await onPaymentSuccess(booking._id, payload)
      setTxnDetails(res.data)
      setSuccess(true)
    } catch (err) {
      setFormError(err.response?.data?.message || 'Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const amount = booking?.paymentAmount || booking?.propertyId?.price || 0

  return (
    <div className="checkout-modal-overlay">
      <div className="checkout-modal-container">
        
        {/* Close Button */}
        <button className="close-btn" onClick={onClose} disabled={loading}>
          &times;
        </button>

        {/* Loading State */}
        {loading && (
          <div className="payment-loading-overlay">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 fw-bold">{loadingStep}</p>
          </div>
        )}

        {/* Success Screen */}
        {success && txnDetails && (
          <div className="payment-success-screen text-center p-4">
            <div className="success-icon mb-3">
              <div className="success-checkmark">
                <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                  <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                  <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                </svg>
              </div>
            </div>
            <h3 className="text-success mb-2">Payment Successful!</h3>
            <p className="text-muted">Your booking has been confirmed.</p>
            
            <div className="receipt-card my-4 p-3 border rounded">
              <h6 className="border-bottom pb-2 mb-3 text-start">Transaction Receipt</h6>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Property:</span>
                <span className="fw-semibold">{booking?.propertyId?.title}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Transaction ID:</span>
                <span className="font-monospace text-dark">{txnDetails.paymentTxnId}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Payment Method:</span>
                <span className="text-capitalize">{txnDetails.paymentMethod}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Amount Paid:</span>
                <span className="text-success fw-bold">₹{amount.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Booking Date:</span>
                <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary w-50 py-2" onClick={printReceipt} style={{ borderRadius: '8px', fontWeight: '600' }}>
                🖨️ Print Receipt
              </button>
              <button className="btn btn-primary w-50 py-2" onClick={onClose} style={{ borderRadius: '8px', fontWeight: '600' }}>
                Done & View
              </button>
            </div>
          </div>
        )}

        {/* Payment Checkout Wizard */}
        {!success && (
          <div className="row g-0 h-100">
            {/* Sidebar with Payment Options */}
            <div className="col-md-4 checkout-sidebar p-4 d-flex flex-column justify-content-between">
              <div>
                <h5 className="mb-4">Select Method</h5>
                <div className="nav flex-column nav-pills" role="tablist">
                  <button 
                    className={`nav-link text-start mb-2 py-3 px-3 d-flex align-items-center ${method === 'card' ? 'active' : ''}`}
                    onClick={() => setMethod('card')}
                  >
                    <span className="fs-5 me-2">💳</span> Card Payment
                  </button>
                  <button 
                    className={`nav-link text-start mb-2 py-3 px-3 d-flex align-items-center ${method === 'upi' ? 'active' : ''}`}
                    onClick={() => setMethod('upi')}
                  >
                    <span className="fs-5 me-2">📱</span> UPI
                  </button>
                  <button 
                    className={`nav-link text-start mb-2 py-3 px-3 d-flex align-items-center ${method === 'netbanking' ? 'active' : ''}`}
                    onClick={() => setMethod('netbanking')}
                  >
                    <span className="fs-5 me-2">🏦</span> Net Banking
                  </button>
                  <button 
                    className={`nav-link text-start mb-2 py-3 px-3 d-flex align-items-center ${method === 'wallet' ? 'active' : ''}`}
                    onClick={() => setMethod('wallet')}
                  >
                    <span className="fs-5 me-2">💼</span> Wallets
                  </button>
                </div>
              </div>

              {/* Order Summary details in sidebar */}
              <div className="order-summary mt-4 pt-3 border-top">
                <small className="text-muted">Total Amount</small>
                <div className="fs-3 fw-bold text-primary">₹{amount.toLocaleString()}</div>
                <small className="text-muted d-block text-truncate mt-1">{booking?.propertyId?.title}</small>
              </div>
            </div>

            {/* Inputs & Form Panels */}
            <div className="col-md-8 checkout-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h4 className="mb-4">Checkout</h4>

                <div className="alert alert-warning py-2 mb-3 text-center" style={{ borderRadius: '8px', border: '1px dashed #ffc107', fontSize: '0.85rem' }}>
                  <strong>Demo Payment Gateway</strong><br/>
                  No real transaction is processed.
                </div>

                {formError && (
                  <div className="alert alert-danger py-2 mb-3" role="alert">
                    ⚠️ {formError}
                  </div>
                )}

                <form id="payment-form" onSubmit={handleSubmit}>
                  {/* CARD METHOD */}
                  {method === 'card' && (
                    <div className="card-form-container">
                      {/* Interactive Premium Card Visual */}
                      <div className="credit-card-preview mb-4">
                        <div className="card-chip"></div>
                        <div className="card-logo">VISA</div>
                        <div className="card-number-display mb-3 fs-5 font-monospace">
                          {cardNumber || '•••• •••• •••• ••••'}
                        </div>
                        <div className="d-flex justify-content-between align-items-end">
                          <div className="card-holder-display">
                            <small className="d-block text-uppercase text-muted-card">Card Holder</small>
                            <span className="text-uppercase fw-semibold">{cardHolder || 'Your Name'}</span>
                          </div>
                          <div className="card-expiry-display text-end">
                            <small className="d-block text-uppercase text-muted-card">Expires</small>
                            <span className="font-monospace">{expiry || 'MM/YY'}</span>
                          </div>
                          <div className="card-cvv-display text-end ms-3">
                            <small className="d-block text-uppercase text-muted-card">CVV</small>
                            <span className="font-monospace">{cvv ? '•••' : '000'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Inputs */}
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">Cardholder Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. John Doe"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          onFocus={() => setFocusedField('holder')}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">Card Number</label>
                        <input
                          type="text"
                          className="form-control font-monospace"
                          placeholder="0000 0000 0000 0000"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          onFocus={() => setFocusedField('number')}
                          required
                        />
                      </div>
                      <div className="row">
                        <div className="col-6 mb-3">
                          <label className="form-label small fw-semibold text-muted">Expiry Date</label>
                          <input
                            type="text"
                            className="form-control font-monospace"
                            placeholder="MM/YY"
                            value={expiry}
                            onChange={handleExpiryChange}
                            onFocus={() => setFocusedField('expiry')}
                            required
                          />
                        </div>
                        <div className="col-6 mb-3">
                          <label className="form-label small fw-semibold text-muted">CVV</label>
                          <input
                            type="password"
                            className="form-control font-monospace"
                            placeholder="***"
                            maxLength="3"
                            value={cvv}
                            onChange={handleCvvChange}
                            onFocus={() => setFocusedField('cvv')}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI METHOD */}
                  {method === 'upi' && (
                    <div className="upi-form-container">
                      <div className="alert alert-info py-2 mb-4 small">
                        Enter your UPI ID (e.g. username@bank) to simulate a secure instant payment.
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">UPI ID</label>
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="username@upi"
                            value={upiId}
                            onChange={(e) => {
                              setUpiId(e.target.value)
                              setUpiError(validateUpi(e.target.value))
                            }}
                            required
                          />
                          {upiId && !upiError && (
                            <span className="input-group-text bg-success-subtle text-success border-start-0">
                              ✓ Valid ID
                            </span>
                          )}
                        </div>
                        {upiError && <small className="text-danger mt-1 d-block">{upiError}</small>}
                      </div>
                      <div className="upi-suggestions mt-3">
                        <span className="small text-muted d-block mb-2">Common UPI IDs:</span>
                        <div className="d-flex gap-2 flex-wrap">
                          {['username@okaxis', 'username@paytm', 'username@ybl'].map((item) => (
                            <button
                              key={item}
                              type="button"
                              className="btn btn-sm btn-outline-secondary"
                              onClick={() => {
                                setUpiId(item)
                                setUpiError('')
                              }}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NET BANKING METHOD */}
                  {method === 'netbanking' && (
                    <div className="netbanking-form-container">
                      <div className="alert alert-info py-2 mb-4 small">
                        Select your bank from the options below.
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">Popular Banks</label>
                        <div className="bank-grid d-flex flex-wrap gap-2 mb-3">
                          {[
                            { name: 'SBI', icon: '🏦' },
                            { name: 'HDFC', icon: '🦁' },
                            { name: 'ICICI', icon: '🍊' },
                            { name: 'Axis', icon: '🔴' }
                          ].map((b) => (
                            <button
                              key={b.name}
                              type="button"
                              className={`bank-select-btn p-3 border rounded text-center flex-fill ${bank === b.name ? 'active' : ''}`}
                              onClick={() => setBank(b.name)}
                            >
                              <div className="fs-3 mb-1">{b.icon}</div>
                              <div className="small fw-semibold">{b.name} Bank</div>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">Or Select Another Bank</label>
                        <select className="form-select" value={bank} onChange={(e) => setBank(e.target.value)}>
                          <option value="HDFC">HDFC Bank</option>
                          <option value="SBI">State Bank of India</option>
                          <option value="ICICI">ICICI Bank</option>
                          <option value="Axis">Axis Bank</option>
                          <option value="KOTAK">Kotak Mahindra Bank</option>
                          <option value="PNB">Punjab National Bank</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* WALLETS METHOD */}
                  {method === 'wallet' && (
                    <div className="wallet-form-container">
                      <div className="alert alert-info py-2 mb-4 small">
                        Select a digital wallet to make the payment.
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold text-muted">Wallets</label>
                        <div className="d-flex flex-column gap-2">
                          {[
                            { id: 'Paytm', label: 'Paytm Wallet', icon: '🔵' },
                            { id: 'PhonePe', label: 'PhonePe Wallet', icon: '🟣' },
                            { id: 'AmazonPay', label: 'Amazon Pay', icon: '🟡' },
                            { id: 'Mobikwik', label: 'Mobikwik Wallet', icon: '🟢' }
                          ].map((w) => (
                            <div
                              key={w.id}
                              className={`wallet-option-card p-3 border rounded d-flex align-items-center justify-content-between ${wallet === w.id ? 'active' : ''}`}
                              onClick={() => setWallet(w.id)}
                            >
                              <div className="d-flex align-items-center">
                                <span className="fs-4 me-3">{w.icon}</span>
                                <span className="fw-semibold">{w.label}</span>
                              </div>
                              <input
                                type="radio"
                                name="wallet-radio"
                                className="form-check-input"
                                checked={wallet === w.id}
                                onChange={() => setWallet(w.id)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Action Buttons */}
              <div className="checkout-footer d-flex justify-content-between align-items-center pt-3 border-top mt-4">
                <button type="button" className="btn btn-outline-secondary px-4 py-2" onClick={onClose}>
                  Cancel
                </button>
                <button
                  type="submit"
                  form="payment-form"
                  className="btn btn-primary px-5 py-2 fw-semibold d-flex align-items-center"
                  disabled={method === 'upi' && !!upiError}
                >
                  Confirm & Pay ₹{amount.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CheckoutModal
