import React from 'react'
import useWishlist from '../hooks/useWishlist'
import { Link } from 'react-router-dom'

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist()

  if (wishlist.length === 0) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <h3>Your Wishlist is Empty</h3>
          <p className="text-muted">Browse properties and add your favorites to save them for later.</p>
          <Link to="/properties" className="btn btn-primary mt-3">Browse Properties</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-4 mb-5">
      <h3 className="mb-4">My Wishlist</h3>
      <div className="row">
        {wishlist.map((property) => (
          <div className="col-md-4 mb-4" key={property._id}>
            <div className="card h-100" style={{boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px', overflow: 'hidden', border: 'none'}}>
              {property.imageUrl && <img src={property.imageUrl} className="card-img-top" alt="" style={{height: '250px', objectFit: 'cover'}} />}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title" style={{fontWeight: '700'}}>{property.title}</h5>
                <p className="text-muted small mb-2">{property.location} • {property.propertyType}</p>
                <p className="mb-2">₹{property.price?.toLocaleString()}/month</p>
                <Link to={`/properties/${property._id}`} className="btn btn-outline-primary mt-auto">View Details</Link>
                <button className="btn btn-sm btn-danger mt-2" onClick={() => removeFromWishlist(property._id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
