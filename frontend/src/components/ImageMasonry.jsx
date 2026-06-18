import React, { useState } from 'react';
import './ImageMasonry.css';

/**
 * ImageMasonry displays property images in a responsive masonry grid.
 * Props:
 *   imagesByCategory: object where keys are category names and values are arrays of image URLs.
 *   activeCategory: currently selected category string.
 *   setActiveCategory: function to change category.
 *   setActiveIdx: function to set the currently displayed image index (for lightbox).
 *   setIsLightboxOpen: function to toggle lightbox visibility.
 */
const ImageMasonry = ({ imagesByCategory, activeCategory, setActiveCategory, setActiveIdx, setIsLightboxOpen }) => {
  const categories = Object.keys(imagesByCategory);
  const getFilteredImages = (urls) => {
    if (!Array.isArray(urls)) return [];
    const validUrls = urls.filter((url) => typeof url === 'string' && url.trim() !== '');
    return [...new Set(validUrls)];
  };

  const filteredImagesByCategory = categories.reduce((acc, cat) => {
    acc[cat] = getFilteredImages(imagesByCategory[cat]);
    return acc;
  }, {});

  const images = filteredImagesByCategory[activeCategory] || [];

  const handleThumbClick = (idx) => {
    setActiveIdx(idx);
    setIsLightboxOpen(true);
  };

  return (
    <div className="image-masonry-wrapper">
      {/* Category tabs */}
      <div className="category-tabs mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat} ({filteredImagesByCategory[cat].length})
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="masonry-grid">
        {images.map((url, idx) => (
          <div key={idx} className="masonry-item" onClick={() => handleThumbClick(idx)}>
            <img src={url} alt={`${activeCategory} ${idx + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageMasonry;
