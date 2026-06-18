import React from 'react'
import './property-card.css'

const unsplash = (w = 800, h = 600, query = 'interior,room') => `https://source.unsplash.com/${w}x${h}/?${query}`;
// Append a unique signature (sig) using the property ID, index, and timestamp to avoid duplicate images across properties
const placeholder = (id, w = 800, h = 600, idx = 1) => {
  const baseQuery = idx === 1 ? 'interior,apartment,room' : idx === 2 ? 'living-room,kitchen' : 'bedroom';
  // Include timestamp to ensure a fresh image each render
  const queryWithSig = `${baseQuery}&sig=${id}-${idx}-${Date.now()}`;
  return unsplash(w, h, queryWithSig);
};

const PropertyCard = ({ property, onApprove, onReject, showActions=true, onToggleWishlist, isWishlisted }) => {
  // Build an array of image URLs. Use the property's images if available; otherwise generate distinct placeholders.
  const imgs = [];
  if (property.images && property.images.length) {
    imgs.push(...property.images);
  } else {
    // Primary image: use provided imageUrl or a placeholder
    if (property.imageUrl) {
      imgs.push(property.imageUrl);
    } else {
      imgs.push(placeholder(property._id, 800, 600, 1));
    }
    // Generate additional placeholder images to avoid duplicate visuals
    for (let i = 2; i <= 3; i++) {
      imgs.push(placeholder(property._id, 800, 600, i));
    }
  }

  return (
    <div className="card property-card shadow-sm">
      <img src={imgs[0]} className="card-img-top" alt={property.title} />
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title">{property.title}</h5>
          {onToggleWishlist && (
            <button
              type="button"
              className={`btn btn-sm ${isWishlisted ? 'btn-outline-danger' : 'btn-outline-primary'}`}
              onClick={() => onToggleWishlist(property)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          )}
        </div>
        <p className="card-text text-muted small mb-1">{property.location} • {property.propertyType} • {property.bedrooms}bd • ₹{property.price}</p>
        <p className="card-text">{property.description?.slice(0,120)}{property.description && property.description.length>120 ? '…' : ''}</p>

        <div className="d-flex align-items-center justify-content-between mt-3">
          <div className="thumbs">
            {imgs.slice(1,3).map((u,i) => (
              <img key={i} src={u} className="thumb" alt={`thumb-${i}`} />
            ))}
          </div>
          <div>
            <span className={`badge ${property.status==='approved' ? 'bg-success' : property.status==='pending' ? 'bg-warning text-dark' : 'bg-secondary'}`}>{property.status}</span>
          </div>
        </div>

        {showActions && property.status === 'pending' && (
          <div className="mt-3 d-flex">
            <button className="btn btn-sm btn-success me-2" onClick={() => onApprove(property._id)}>Approve</button>
            <button className="btn btn-sm btn-danger" onClick={() => onReject(property._id)}>Reject</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default PropertyCard
