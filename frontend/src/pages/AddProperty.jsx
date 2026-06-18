import React, { useState } from 'react'
import { addProperty } from '../services/propertyService'
import ToastContext from '../context/ToastContext'
import { useContext as useCtx } from 'react'

const AddProperty = () => {

  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    price: '',
    propertyType: '',
    bhk: '1BHK',
    bedrooms: 0,
    bathrooms: 0,
    ownerContact: '',
    roomImages: initialRoomImages
  });
  const [msg, setMsg] = useState('')
  const { showToast } = useCtx(ToastContext)

  const submit = async (e) => {
    e.preventDefault()
    try {
      // Filter out empty strings per category
      const filteredRoomImages = {};
      Object.keys(form.roomImages).forEach(cat => {
        filteredRoomImages[cat] = form.roomImages[cat].filter(url => url && url.trim() !== '');
      });
      const dataToSend = {
        ...form,
        roomImages: filteredRoomImages,
        price: parseInt(form.price) || 0,
        bedrooms: parseInt(form.bedrooms) || 0,
        bathrooms: parseInt(form.bathrooms) || 0
       };
       await addProperty(dataToSend)
      showToast('Property added and pending approval','success')
      setForm({ title:'', description:'', location:'', price:'', propertyType: '', bhk: '1BHK', bedrooms: 0, bathrooms: 0, ownerContact: '', roomImages: initialRoomImages })
    } catch (err) { showToast(err.response?.data?.message || 'Error','danger') }
  }

  const updateRoomImage = (category, index, value) => {
    const newCategoryImages = [...form.roomImages[category]];
    newCategoryImages[index] = value;
    setForm(prev => ({
      ...prev,
      roomImages: { ...prev.roomImages, [category]: newCategoryImages }
    }));
  };

  const addRoomImageField = (category) => {
    setForm(prev => ({
      ...prev,
      roomImages: {
        ...prev.roomImages,
        [category]: [...prev.roomImages[category], '']
      }
    }));
  };

  const removeRoomImageField = (category, index) => {

    setForm(prev => ({
      ...prev,
      roomImages: {
        ...prev.roomImages,
        [category]: prev.roomImages[category].filter((_, i) => i !== index)
      }
    }));
  };



  return (
    <div className="card mx-auto mb-4" style={{maxWidth:800}}>
      <div className="card-body">
        <h3 className="mb-4">Add Property</h3>
        {msg && <div className="alert alert-info">{msg}</div>}
        <form onSubmit={submit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Title *</label>
              <input 
                className="form-control" 
                placeholder="e.g., 2BHK Apartment in Downtown" 
                value={form.title} 
                onChange={e=>setForm({...form,title:e.target.value})}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Location *</label>
              <input 
                className="form-control" 
                placeholder="e.g., Downtown" 
                value={form.location} 
                onChange={e=>setForm({...form,location:e.target.value})}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Property Type *</label>
              <input 
                className="form-control" 
                placeholder="e.g., Apartment, Villa" 
                value={form.propertyType} 
                onChange={e=>setForm({...form,propertyType:e.target.value})}
                required
              />
              <label className="form-label mt-2">BHK Type *</label>
              <select
                className="form-select"
                value={form.bhk}
                onChange={e=>setForm({...form,bhk:e.target.value})}
              >
                <option value="1BHK">1BHK</option>
                <option value="2BHK">2BHK</option>
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Bedrooms</label>
              <input 
                className="form-control" 
                type="number" 
                value={form.bedrooms} 
                onChange={e=>setForm({...form,bedrooms:parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Bathrooms</label>
              <input 
                className="form-control" 
                type="number" 
                value={form.bathrooms} 
                onChange={e=>setForm({...form,bathrooms:parseInt(e.target.value) || 0})}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Price (₹ per month) *</label>
              <input 
                className="form-control" 
                type="text" 
                placeholder="e.g., 45000" 
                value={form.price} 
                onChange={e=>setForm({...form,price:e.target.value})}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Owner Contact *</label>
              <input 
                className="form-control" 
                placeholder="e.g., +91-98765-43210" 
                value={form.ownerContact} 
                onChange={e=>setForm({...form,ownerContact:e.target.value})}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea 
              className="form-control" 
              placeholder="Describe your property..." 
              value={form.description} 
              onChange={e=>setForm({...form,description:e.target.value})}
              rows="3"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Room Images (Unsplash URLs)</label>
            <small className="d-block text-muted mb-2">Add URLs for each room category. Leave empty if not applicable.</small>
            {Object.keys(form.roomImages).map(category => (
              <div key={category} className="mb-3">
                <h5 className="mt-2">{category}</h5>
                {form.roomImages[category].map((img, idx) => (
                  <div key={idx} className="input-group mb-2">
                    <input
                      type="url"
                      className="form-control"
                      placeholder={`${category} image ${idx + 1} URL (optional)`}
                      value={img}
                      onChange={e => updateRoomImage(category, idx, e.target.value)}
                    />
                    {form.roomImages[category].length > 1 && (
                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => removeRoomImageField(category, idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary mt-2"
                  onClick={() => addRoomImageField(category)}
                >
                  + Add Another {category} Image
                </button>
              </div>
            ))}
          </div>
          <button className="btn btn-primary w-100" type="submit">Add Property</button>
        </form>
      </div>
    </div>
  )
}

export default AddProperty
