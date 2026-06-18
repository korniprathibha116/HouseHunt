import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProperty, addReview, getReviews } from '../services/propertyService';
import { createBooking, payBooking } from '../services/bookingService';
import AuthContext from '../context/AuthContext';
import ToastContext from '../context/ToastContext';
import { useContext as useCtx } from 'react';
import CheckoutModal from '../components/CheckoutModal';
import '../styles/propertyDetails.css';
import ImageMasonry from '../components/ImageMasonry.jsx';
import { placeholders } from '../utils/placeholders';
import { PropertyHighlights } from '../components/PropertyHighlights.jsx';
import '../styles/theme.css';

// Helper to extract BHK designation from property object
const getBhk = (p) => {
  const src = p?.bhk || p?.propertyType || '';
  const match = src.match(/(\d)BHK/i);
  return match ? `${match[1]}BHK` : '2BHK';
};

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prop, setProp] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [activeRoomCategory, setActiveRoomCategory] = useState('All Photos');
  const [activeRoomImageIdx, setActiveRoomImageIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Define gallery categories (including new ones)
  const roomCategories = ['All Photos', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Balcony', 'Exterior'];

  const getRoomGallery = (propertyId) => {
    const seed = propertyId ? propertyId.slice(-4) : '0000';
    const base = {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png'],
      'Balcony': ['/images/rooms/balcony.png'],
      'Exterior': ['/images/rooms/exterior.png'],
    };
    // Dynamically choose exterior image based on property title
    if (prop?.title) {
      const lower = prop.title.toLowerCase();
      if (lower.includes('garden')) {
        base['Exterior'] = ['/images/rooms/garden.png'];
      } else if (lower.includes('pool')) {
        base['Exterior'] = ['/images/rooms/pool.png'];
      }
    }

    const filtered = {};
    if (prop?.roomImages) {
      Object.entries(prop.roomImages).forEach(([cat, urls]) => {
        if (Array.isArray(urls)) {
          filtered[cat] = [...new Set(urls.filter(u => typeof u === 'string' && u.trim() !== ''))];
        }
      });
    }
    // Merge placeholders with actual images (actual overrides)
    const merged = { ...base, ...filtered };
    const bhk = getBhk(prop);
    const countsMap = {
      '1BHK': { 'Living Room': 1, 'Bedroom': 1, 'Kitchen': 1, 'Bathroom': 1, 'Balcony': 1, 'Exterior': 1 },
      '2BHK': { 'Living Room': 1, 'Bedroom': 2, 'Kitchen': 1, 'Bathroom': 1, 'Balcony': 1, 'Exterior': 1 },
      '3BHK': { 'Living Room': 1, 'Bedroom': 3, 'Kitchen': 1, 'Bathroom': 2, 'Balcony': 1, 'Exterior': 1 },
      '4BHK': { 'Living Room': 1, 'Bedroom': 4, 'Kitchen': 1, 'Bathroom': 3, 'Balcony': 3, 'Exterior': 1 },
    };
    const required = countsMap[bhk] || countsMap['2BHK'];
    Object.keys(merged).forEach(cat => {
      merged[cat] = (merged[cat] || []).slice(0, required[cat] || 0);
    });
    // Build All Photos
    const all = [];
    Object.values(merged).forEach(arr => all.push(...arr));
    merged['All Photos'] = all;
    return merged;
  }




  // Convert low‑res URL to high‑res for lightbox
  const getHighResUrl = (url) => url.replace(/w=\d+/g, 'w=1600').replace(/q=\d+/g, 'q=100');

  // Escape key closes lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Body scroll lock when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) document.body.classList.add('modal-open');
    else document.body.classList.remove('modal-open');
  }, [isLightboxOpen]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hasReviewed, setHasReviewed] = useState(false);
  const { user } = useContext(AuthContext);
  const { showToast } = useCtx(ToastContext);

  // Fetch property and reviews
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propRes, reviewsRes] = await Promise.all([getProperty(id), getReviews(id)]);
        setProp(propRes.data);
        setReviews(reviewsRes.data);
        const userId = user?.id || user?._id;
        setHasReviewed(userId ? reviewsRes.data.some(r => r.userId?._id === userId || r.userId?.id === userId) : false);
      } catch (err) {
        showToast(err.response?.data?.message || 'Failed to load property', 'danger');
      }
    };
    fetchData();
  }, [id, user]);

  // Default property details based on BHK type
  const defaultInfoMap = {
    '2BHK': {
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
      furnishingType: 'Semi-Furnished',
      areaSqFt: 1200,
      parkingAvailable: true,
      waterSupply: true,
      electricityBackup: true,
      wifiAvailable: true,
      securityServices: true,
      liftAvailable: true,
    },
    '3BHK': {
      bedrooms: 3,
      bathrooms: 2,
      balconies: 2,
      furnishingType: 'Fully Furnished',
      areaSqFt: 1800,
      parkingAvailable: true,
      waterSupply: true,
      electricityBackup: true,
      wifiAvailable: true,
      securityServices: true,
      liftAvailable: true,
    },
    '4BHK': {
      bedrooms: 4,
      bathrooms: 3,
      balconies: 3,
      furnishingType: 'Luxury Furnished',
      areaSqFt: 2500,
      parkingAvailable: true,
      waterSupply: true,
      electricityBackup: true,
      wifiAvailable: true,
      securityServices: true,
      liftAvailable: true,
    },
  };

  // Descriptions for each room category (used in dynamic room cards)
  const roomDescriptions = {
    'Living Room': [
      'Spacious seating area',
      'Natural lighting',
      'TV unit space',
      'Balcony access',
    ],
    'Bedroom': [
      `Room dimensions: ${prop?.bedroomDimensions || 'N/A'}`,
      `Wardrobe availability: ${prop?.wardrobeAvailable ? 'Yes' : 'No'}`,
      'Window view',
      'Attached bathroom availability',
    ],
    'Kitchen': [
      'Modular kitchen details',
      'Storage cabinets',
      'Ventilation information',
    ],
    'Bathroom': [
      'Western/Indian style',
      'Hot water availability',
    ],
    'Balcony': [
      'Garden view',
      'City view',
      'Road view',
      'Lake view (if applicable)',
    ],
    'Exterior': [
      'Facade overview',
      'Landscaping details',
      'Parking area',
    ],
  };

  const info = { ...(defaultInfoMap[prop?.propertyType] || {}), ...(prop || {}) };

  const isValid = (val) => val && val !== 'N/A' && val !== 'No';

  const displayFields = [
    { label: 'Property Type', value: info.propertyType },
    { label: 'Monthly Rent', value: info.price ? `₹${info.price.toLocaleString()}` : null },
    { label: 'Security Deposit', value: info.securityDeposit ? `₹${info.securityDeposit.toLocaleString()}` : null },
    { label: 'Floor / Total Floors', value: info.floorNumber ? `${info.floorNumber}/${info.totalFloors}` : null },
    { label: 'Bedrooms', value: info.bedrooms },
    { label: 'Bathrooms', value: info.bathrooms },
    { label: 'Balconies', value: info.balconies },
    { label: 'Furnishing', value: info.furnishingType },
    { label: 'Area (sq.ft)', value: info.areaSqFt ? `${info.areaSqFt} sq ft` : null },
    { label: 'Parking', value: info.parkingAvailable ? 'Yes' : 'No' },
    { label: 'Water Supply', value: info.waterSupply ? 'Available' : 'No' },
    { label: 'Electricity Backup', value: info.electricityBackup ? 'Yes' : 'No' },
    { label: 'Wi‑Fi', value: info.wifiAvailable ? 'Yes' : 'No' },
    { label: 'Lift', value: info.liftAvailable ? 'Yes' : 'No' },
    { label: 'Security Services', value: info.securityServices ? 'Yes' : 'No' },
  ].filter(f => isValid(f.value));

  const book = async () => {
    if (!user) return showToast('Login to book', 'warning');
    try {
      const res = await createBooking({ propertyId: id, bookingDate: new Date() });
      showToast('Booked successfully! Redirecting to payment...', 'success');
      setCheckoutBooking(res.data);
      setIsCheckoutOpen(true);
    } catch (err) {
      showToast(err.response?.data?.message || 'Error', 'danger');
    }
  };

  const handlePayment = async (bookingId, paymentData) => {
    try {
      const res = await payBooking(bookingId, paymentData);
      showToast('Payment successful', 'success');
      return res;
    } catch (err) {
      showToast(err.response?.data?.message || 'Payment failed', 'danger');
      throw err;
    }
  };

  const [checkoutBooking, setCheckoutBooking] = useState(null);
  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutBooking(null);
    navigate('/my-bookings');
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return showToast('Login to leave a review', 'warning');
    try {
      await addReview({ propertyId: id, rating, comment });
      const reviewsRes = await getReviews(id);
      setReviews(reviewsRes.data);
      setHasReviewed(true);
      setComment('');
      setRating(5);
      showToast('Review submitted', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not submit review', 'danger');
    }
  };

  if (!prop) return (
    <div className="container mt-5"><p>Loading...</p></div>
  );

  const galleryData = getRoomGallery(prop._id);
  const currentImages = galleryData[activeRoomCategory] || [];

  const handleCategoryChange = (cat) => {
    setActiveRoomCategory(cat);
    setActiveRoomImageIdx(0);
  };

  return (
    <div className="container mt-4 mb-5 fade-in">
      {/* Main layout */}
      <div className="property-details-container">
        {/* Image gallery */}
        <div className="row mb-4">
          <div className="col-lg-8">
            <ImageMasonry
              imagesByCategory={galleryData}
              activeCategory={activeRoomCategory}
              setActiveCategory={setActiveRoomCategory}
              setActiveIdx={setActiveRoomImageIdx}
              setIsLightboxOpen={setIsLightboxOpen}
            />
          </div>
          {/* Property info card */}
          <div className="col-lg-4">
            <div className="card property-quick-info">
              <div className="card-body">
                <h5 className="card-title text-primary mb-3">Property Details</h5>
                <div className="property-info-card">
                  {displayFields.map((field, idx) => (
                    <div key={idx}>
                      <h5 className="info-label">{field.label}</h5>
                      <p>{field.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 d-flex gap-2">
                  {info.isAvailable && <span className="badge badge-available">Available</span>}
                  {info.bookingStatus === 'paid' && <span className="badge badge-booked">Booked</span>}
                  {info.bookingStatus === 'rented' && <span className="badge badge-rented">Rented</span>}
                </div>
                <div className="mt-4">
                  {info.bookingStatus === 'paid' ? (
                    <button className="btn btn-danger" disabled style={{ borderRadius: '8px', fontWeight: '600', cursor: 'not-allowed' }}>Out of Stock</button>
                  ) : info.bookingStatus === 'pending' ? (
                    <button className="btn btn-warning text-dark" disabled style={{ borderRadius: '8px', fontWeight: '600', cursor: 'not-allowed' }}>Pending Payment</button>
                  ) : (
                    <button className="btn btn-primary" onClick={book} style={{ borderRadius: '8px', fontWeight: '600' }}>📅 Book Property</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Room‑by‑Room cards */}
        <div className="row g-4 mb-4">
          {roomCategories.filter(cat => cat !== 'All Photos').map((cat) => (
            <div className="col-md-6" key={cat}>
              <div className="room-detail-card">
                <h6>{cat}</h6>
                <ul>
                  {roomDescriptions[cat].map((desc, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: desc.replace(/\{prop\.(.*?)\}/g, (_, p) => prop[p] || 'N/A') }} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Description & owner info */}
        <div className="row">
          <div className="col-lg-8">
            <div className="card mb-4">
              <div className="card-body">
                <h3 className="card-title mb-3">{prop.title}</h3>
                <p className="card-text text-muted">{prop.description}</p>
              </div>
            </div>
            <div className="card mb-4 overflow-hidden border-0 shadow-sm" style={{ borderRadius: '16px' }}>
              <div className="card-header bg-white border-0 pt-4 px-4 pb-2">
                <h5 className="card-title fw-bold mb-0"><span className="me-2">📍</span> Location Map</h5>
                <small className="text-muted font-monospace">Local area for: {prop.location}</small>
              </div>
              <div className="card-body p-4">
                <div className="position-relative overflow-hidden mb-3" style={{ borderRadius: '12px', height: '300px' }}>
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight="0"
                    marginWidth="0"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(prop.location)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    style={{ border: 'none' }}
                    title={`Location Map for ${prop.location}`}
                  ></iframe>
                </div>
                <div className="d-flex align-items-center bg-light p-3 rounded-3">
                  <span className="fs-3 me-3">🧭</span>
                  <div>
                    <strong className="d-block text-dark small">Property Location</strong>
                    <span className="text-secondary small">{prop.location} • Verified Neighborhood Map</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="card mb-4 review-section">
              <div className="card-body">
                <h5 className="card-title mb-3">Reviews</h5>
                {reviews.length === 0 ? (
                  <p className="text-muted">No reviews yet. Be the first to leave feedback!</p>
                ) : (
                  <div className="review-list">
                    {reviews.map((review) => (
                      <div key={review._id} className="review-item mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong>{review.userId?.name || 'Guest'}</strong>
                          <span className="badge bg-secondary">{review.rating} / 5</span>
                        </div>
                        <p className="mb-1">{review.comment || 'Great property!'}</p>
                        <small className="text-muted">{new Date(review.createdAt).toLocaleDateString()}</small>
                      </div>
                    ))}
                  </div>
                )}
                {user ? (
                  hasReviewed ? (
                    <div className="alert alert-info mt-4">You have already reviewed this property.</div>
                  ) : (
                    <form className="mt-4" onSubmit={submitReview}>
                      <div className="mb-3">
                        <label className="form-label">Rating</label>
                        <select className="form-select" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                          {[5, 4, 3, 2, 1].map((v) => (
                            <option key={v} value={v}>{v} star{v > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Comment</label>
                        <textarea className="form-control" rows="3" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share your experience"></textarea>
                      </div>
                      <button className="btn btn-success">Submit Review</button>
                    </form>
                  )
                ) : (
                  <div className="alert alert-secondary mt-4">Login to leave a review.</div>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card owner-contact-card mb-4">
              <div className="card-body">
                <h5 className="card-title mb-3"><span style={{ fontSize: '1.5rem' }}>📍</span> Owner Information</h5>
                <div className="owner-info mb-3">
                  <label className="text-muted small">Owner Name</label>
                  <p className="mb-2">{prop.ownerId?.name}</p>
                </div>
                <div className="owner-info mb-3">
                  <label className="text-muted small">Email</label>
                  <p className="mb-2"><a href={`mailto:${prop.ownerId?.email}`} className="text-decoration-none"><strong>{prop.ownerId?.email}</strong></a></p>
                </div>
                <div className="owner-info mb-3">
                  <label className="text-muted small">Contact Number</label>
                  <p className="mb-0"><a href={`tel:${prop.ownerContact}`} className="text-decoration-none"><strong>{prop.ownerContact}</strong></a></p>
                </div>
                <div className="d-grid gap-2 mt-4">
                  <button className="btn btn-secondary" onClick={() => window.location.href = `mailto:${prop.ownerId?.email}?subject=Inquiry about ${encodeURIComponent(prop.title)}`}>
                    ✉️ Contact Owner
                  </button>
                  {prop.bookingStatus === 'paid' ? (
                    <button className="btn btn-danger" disabled style={{ borderRadius: '8px', fontWeight: '600', cursor: 'not-allowed' }}>Out of Stock</button>
                  ) : prop.bookingStatus === 'pending' ? (
                    prop.activeBookingUserId === (user?.id || user?._id) ? (
                      <button className="btn btn-warning text-dark" onClick={() => { setCheckoutBooking(prop.pendingBooking); setIsCheckoutOpen(true); }} style={{ borderRadius: '8px', fontWeight: '600' }}>💳 Resume Payment</button>
                    ) : (
                      <button className="btn btn-warning text-dark" disabled style={{ borderRadius: '8px', fontWeight: '600', cursor: 'not-allowed' }}>Pending Payment</button>
                    )
                  ) : (
                    <button className="btn btn-primary" onClick={book} style={{ borderRadius: '8px', fontWeight: '600' }}>📅 Book Property</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Lightbox modal */}
      {isLightboxOpen && (
        <div className="lightbox-backdrop show" onClick={() => setIsLightboxOpen(false)}>
          <button className="lightbox-close" aria-label="Close Lightbox" onClick={() => setIsLightboxOpen(false)}>✕</button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-nav left" onClick={() => setActiveRoomImageIdx(prev => (prev === 0 ? currentImages.length - 1 : prev - 1))} aria-label="Previous image">←</button>
            <img src={getHighResUrl(currentImages[activeRoomImageIdx])} alt="Fullscreen view" />
            <button className="lightbox-nav right" onClick={() => setActiveRoomImageIdx(prev => (prev === currentImages.length - 1 ? 0 : prev + 1))} aria-label="Next image">→</button>
            <div className="lightbox-counter">
              {activeRoomCategory} • Photo {activeRoomImageIdx + 1} of {currentImages.length}
            </div>
          </div>
        </div>
      )}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={handleCloseCheckout} booking={checkoutBooking} onPaymentSuccess={handlePayment} />
    </div>
  );
}

export default PropertyDetails;