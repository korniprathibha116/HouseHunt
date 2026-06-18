import { useState } from 'react'

const STORAGE_KEY = 'househunt_wishlist'

const getSavedWishlist = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const useWishlist = () => {
  const [wishlist, setWishlist] = useState(getSavedWishlist)

  const updateWishlist = (updater) => {
    setWishlist((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const addToWishlist = (property) => {
    updateWishlist((current) => {
      if (current.some((item) => item._id === property._id)) return current
      return [...current, property]
    })
  }

  const removeFromWishlist = (propertyId) => {
    updateWishlist((current) => current.filter((item) => item._id !== propertyId))
  }

  const isWishlisted = (propertyId) => wishlist.some((item) => item._id === propertyId)

  return { wishlist, addToWishlist, removeFromWishlist, isWishlisted }
}

export default useWishlist
