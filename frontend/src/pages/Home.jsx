import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="home-container">
      {/* Premium Split Hero Section */}
      <div className="hero-wrapper mb-5 overflow-hidden position-relative p-4 p-md-5 rounded-4" style={{
        background: 'linear-gradient(135deg, #f0f4ff 0%, #e8f1ff 100%)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
        borderRadius: '24px'
      }}>
        <div className="row align-items-center g-5">
          {/* Left Hero Content */}
          <div className="col-lg-6">
            <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2 fw-semibold" style={{ fontSize: '0.9rem', borderRadius: '20px' }}>
              ✨ Your Trusted Rental Platform
            </span>
            <h1 className="display-4 fw-extrabold mb-3 text-dark" style={{ lineHeight: '1.2', fontWeight: '800' }}>
              Find Your Perfect Next <span className="text-primary">Rental Home</span>
            </h1>
            <p className="fs-5 text-secondary mb-4" style={{ lineHeight: '1.6' }}>
              Explore certified apartments, studio flats, and luxury villas. Safe transactions, direct owner contact, and verified property images.
            </p>
            
            <div className="d-flex flex-wrap gap-3 mb-5">
              <Link to="/properties" className="btn btn-primary btn-lg px-4 py-3 fw-bold" style={{ borderRadius: '12px', boxShadow: '0 4px 14px rgba(13, 110, 253, 0.4)' }}>
                🔍 Browse All Properties
              </Link>
              <Link to="/register" className="btn btn-outline-secondary btn-lg px-4 py-3 fw-semibold" style={{ borderRadius: '12px' }}>
                Join as Tenant/Owner
              </Link>
            </div>

            {/* Platform Stats */}
            <div className="row g-4 pt-4 border-top">
              <div className="col-4">
                <h4 className="fw-bold mb-1 text-primary">1,200+</h4>
                <small className="text-muted fw-medium">Verified Homes</small>
              </div>
              <div className="col-4">
                <h4 className="fw-bold mb-1 text-primary">5,000+</h4>
                <small className="text-muted fw-medium">Happy Renters</small>
              </div>
              <div className="col-4">
                <h4 className="fw-bold mb-1 text-primary">4.9★</h4>
                <small className="text-muted fw-medium">Rating Score</small>
              </div>
            </div>
          </div>

          {/* Right Hero Image Column with Floating Cards */}
          <div className="col-lg-6 position-relative">
            <div className="position-relative hero-image-container" style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" 
                className="img-fluid w-100" 
                alt="Modern luxury house villa" 
                style={{ objectFit: 'cover', height: '450px', transform: 'scale(1.02)' }}
              />
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)' }} />
            </div>

            {/* Floating Glassmorphic Card 1 */}
            <div className="position-absolute bg-white bg-opacity-75 p-3 rounded-4 shadow-lg border border-white d-flex align-items-center gap-3 backdrop-blur" style={{
              bottom: '30px',
              left: '-20px',
              backdropFilter: 'blur(10px)',
              maxWidth: '220px',
              borderRadius: '16px'
            }}>
              <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                ✓
              </div>
              <div>
                <small className="text-muted d-block font-bold" style={{ fontSize: '0.75rem', fontWeight: '700' }}>REGISTRATION</small>
                <span className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>100% Vetted Owners</span>
              </div>
            </div>

            {/* Floating Glassmorphic Card 2 */}
            <div className="position-absolute bg-white bg-opacity-75 p-3 rounded-4 shadow-lg border border-white d-flex align-items-center gap-3 backdrop-blur" style={{
              top: '40px',
              right: '-10px',
              backdropFilter: 'blur(10px)',
              maxWidth: '200px',
              borderRadius: '16px'
            }}>
              <span className="fs-3">🏡</span>
              <div>
                <small className="text-muted d-block" style={{ fontSize: '0.75rem', fontWeight: '700' }}>STARTING FROM</small>
                <span className="fw-bold text-primary" style={{ fontSize: '1rem' }}>₹15,000/mo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Features Section */}
      <div className="features-section py-5">
        <h3 className="text-center fw-bold mb-2">Why Rent Through HouseHunt?</h3>
        <p className="text-muted text-center mb-5">We make renting transparent, simple, and scam-free.</p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 p-4 border-0 shadow-sm rounded-4 text-center text-md-start" style={{ transition: 'transform 0.2s', borderRadius: '18px' }}>
              <div className="fs-1 text-primary mb-3">📍</div>
              <h5 className="fw-bold mb-2">Location Maps Included</h5>
              <p className="text-secondary small mb-0">
                Every property details page embeds a precise Google Maps view so you can scout the neighborhood and commuting routes beforehand.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-4 border-0 shadow-sm rounded-4 text-center text-md-start" style={{ transition: 'transform 0.2s', borderRadius: '18px' }}>
              <div className="fs-1 text-primary mb-3">📸</div>
              <h5 className="fw-bold mb-2">Categorized Room Gallery</h5>
              <p className="text-secondary small mb-0">
                Examine specific room areas (Living Room, Bedroom, Kitchen, Bathroom, Balcony) with dedicated slideshows and fullscreen lightboxes.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-4 border-0 shadow-sm rounded-4 text-center text-md-start" style={{ transition: 'transform 0.2s', borderRadius: '18px' }}>
              <div className="fs-1 text-primary mb-3">💳</div>
              <h5 className="fw-bold mb-2">Escrow Booking Payment</h5>
              <p className="text-secondary small mb-0">
                Secure your booking with our integrated mock payment gateway. Payments are securely held until key handover is confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
