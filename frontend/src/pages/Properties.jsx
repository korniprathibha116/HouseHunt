import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listProperties } from '../services/propertyService'
import useWishlist from '../hooks/useWishlist'

const Properties = () => {
  const [props, setProps] = useState([])
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    location: '',
    propertyType: ''
  })
  const { wishlist, addToWishlist, removeFromWishlist, isWishlisted } = useWishlist()
  const [showFilters, setShowFilters] = useState(false)

  const fetch = async (pageNum = 1, filtersToUse = filters) => {
    try {
      const queryParams = { page: pageNum }
      if (filtersToUse.minPrice) queryParams.minPrice = parseInt(filtersToUse.minPrice)
      if (filtersToUse.maxPrice) queryParams.maxPrice = parseInt(filtersToUse.maxPrice)
      if (filtersToUse.location) queryParams.location = filtersToUse.location
      if (filtersToUse.propertyType) queryParams.propertyType = filtersToUse.propertyType
      
      const res = await listProperties(queryParams)
      setProps(res.data.results || res.data)
    } catch (err) {
      console.error('Error fetching properties:', err)
      setProps([])
    }
  }

  useEffect(()=>{ fetch(page, filters) }, [page, filters])

  const handleFilterChange = (field, value) => {
    const newFilters = { ...filters, [field]: value }
    setFilters(newFilters)
    setPage(1)
    fetch(1, newFilters)
  }

  const clearFilters = () => {
    setFilters({ minPrice: '', maxPrice: '', location: '', propertyType: '' })
    setPage(1)
  }

  const handleWishlist = (property) => {
    if (isWishlisted(property._id)) {
      removeFromWishlist(property._id)
    } else {
      addToWishlist(property)
    }
  }

  return (
    <div className="container mt-4 mb-5">
      {/* Filter Section */}
      <div className="mb-4">
        <button 
          className="btn btn-outline-primary mb-3"
          onClick={() => setShowFilters(!showFilters)}
        >
          🔍 {showFilters ? 'Hide' : 'Show'} Filters
        </button>
        
        {showFilters && (
          <div className="card mb-4" style={{boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px', border: 'none'}}>
            <div className="card-body">
              <h5 className="card-title mb-3">Filter Properties</h5>
              <div className="row">
                <div className="col-md-3 mb-3">
                  <label className="form-label small fw-bold">Min Price (₹)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="From"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label small fw-bold">Max Price (₹)</label>
                  <input 
                    type="number" 
                    className="form-control" 
                    placeholder="To"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label small fw-bold">Location</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search location"
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="form-label small fw-bold">Property Type</label>
                  <select 
                    className="form-control" 
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="1BHK">1BHK</option>
                    <option value="2BHK">2BHK</option>
                    <option value="3BHK">3BHK</option>
                    <option value="4BHK">4BHK</option>
                  </select>
                </div>
              </div>
              <button 
                className="btn btn-sm btn-secondary"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>

      <h3 className="mb-4">Available Properties</h3>
      <div className="row">
        {props.length === 0 ? (
          <div className="col-12">
            <p className="text-muted text-center">No properties available matching your filters</p>
          </div>
        ) : (
          props.map(p=> (
            <div className="col-md-4 mb-4" key={p._id}>
              <div className="card h-100 property-list-card" style={{boxShadow: '0 2px 8px rgba(0,0,0,0.1)', borderRadius: '12px', overflow: 'hidden', border: 'none'}}>
                {p.imageUrl && <img src={p.imageUrl} className="card-img-top" alt="" style={{height: '250px', objectFit: 'cover'}} />}
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title" style={{fontWeight: '700', color: '#111827'}}>{p.title}</h5>
                    <button
                      className={`btn btn-sm ${isWishlisted(p._id) ? 'btn-outline-danger' : 'btn-outline-primary'}`}
                      onClick={() => handleWishlist(p)}
                      type="button"
                    >
                      {isWishlisted(p._id) ? '♥' : '♡'}
                    </button>
                  </div>
                  <div className="mb-3 d-flex flex-wrap gap-2">
                    <span className="badge bg-primary" style={{fontSize: '0.9rem', padding: '6px 12px'}}>{p.propertyType}</span>
                    {p.bookingStatus === 'paid' ? (
                      <span className="badge bg-danger" style={{fontSize: '0.9rem', padding: '6px 12px'}}>
                        Out of Stock
                      </span>
                    ) : p.bookingStatus === 'pending' ? (
                      <span className="badge bg-warning text-dark" style={{fontSize: '0.9rem', padding: '6px 12px'}}>
                        Pending
                      </span>
                    ) : (
                      <span className="badge bg-success" style={{fontSize: '0.9rem', padding: '6px 12px'}}>
                        Confirmed
                      </span>
                    )}
                  </div>
                  <p className="card-text text-muted small mb-2">
                    <span>📍 {p.location}</span><br/>
                    <span>🛏️ {p.bedrooms} Bedroom • 🚿 {p.bathrooms} Bathroom</span>
                  </p>
                  <p className="card-text" style={{fontSize: '1.3rem', color: '#28a745', fontWeight: '700', marginTop: 'auto'}}>₹{p.price?.toLocaleString()}/month</p>
                  <Link to={`/properties/${p._id}`} className="btn btn-primary mt-3" style={{borderRadius: '8px', fontWeight: '600'}}>View Details</Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="d-flex justify-content-center gap-2 mt-4 mb-4">
        <button className="btn btn-outline-primary" disabled={page === 1} onClick={() => setPage(p => p-1)}>← Previous</button>
        <span className="btn btn-light" disabled>Page {page}</span>
        <button className="btn btn-outline-primary" onClick={() => setPage(p => p+1)}>Next →</button>
      </div>
    </div>
  )
}

export default Properties
