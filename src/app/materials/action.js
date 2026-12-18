'use server'
import { cookies } from 'next/headers'

// Forwards the signed-in user's token so the API can decide whether a premium
// material's file URL should be unlocked for an approved member.
const getAuthHeaders = async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')?.value

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  }
}

export async function getMaterials(
  page = 1,
  search = '',
  categoryId = null,
  isPremium = null
) {
  try {
    let url = `${process.env.baseUrl}/materials/list?page=${page}&limit=12`
    if (search) {
      url += `&q=${encodeURIComponent(search)}`
    }
    // Include category_id filter if provided and not 'all'
    if (categoryId && categoryId !== 'all') {
      // Handle unlisted category (materials without category)
      if (categoryId === 'unlisted') {
        url += `&category_id=unlisted`
      } else {
        // Ensure categoryId is a valid number
        url += `&category_id=${categoryId}`
      }
    }
    if (isPremium !== null && isPremium !== undefined) {
      url += `&is_premium=${isPremium ? 'true' : 'false'}`
    }

    const response = await fetch(url, {
      method: 'GET',
      headers: await getAuthHeaders(),
      cache: 'no-store'
    })

    if (!response.ok) {
      throw new Error('Failed to fetch Materials')
    }

    const result = await response.json()
    const materials = result.data || result.materials || result.items || []

    return {
      materials,
      pagination: result.pagination || {
        currentPage: page,
        totalPages: 1,
        limit: 12,
        totalCount: materials.length
      }
    }
  } catch (error) {
    console.error('Error fetching materials:', error)
    throw error
  }
}

// Kept for backward compatibility if needed, but getMaterials covers it
export async function getMaterialsByCategory(page, search, categoryId, isPremium = null) {
  return getMaterials(page, search, categoryId, isPremium)
}

// ---- SEO-friendly hierarchical browser -------------------------------------
// These calls are cached (unlike the legacy no-store actions) so browse pages
// can be statically generated / revalidated instead of rendered per visitor.

const fetchBrowseData = async (path) => {
  const response = await fetch(`${process.env.baseUrl}/materials/${path}`, {
    method: 'GET',
    headers: await getAuthHeaders(),
    next: { revalidate: 300, tags: ['materials'] }
  })

  if (!response.ok) throw new Error(`Failed to fetch ${path}`)
  const result = await response.json()
  return result.data
}

export async function getMaterialBrowseTree() {
  try {
    return await fetchBrowseData('browse')
  } catch (error) {
    console.error('Error fetching material browse tree:', error)
    return []
  }
}

export async function getMaterialBrowseNode(segments) {
  try {
    const path = (Array.isArray(segments) ? segments : [])
      .filter(Boolean)
      .map((segment) => encodeURIComponent(String(segment)))
      .join('/')

    if (!path) return null
    return await fetchBrowseData(`browse/${path}`)
  } catch (error) {
    console.error('Error fetching material browse node:', error)
    return null
  }
}

export async function getMaterialBrowseSitemap() {
  try {
    const response = await fetch(`${process.env.baseUrl}/materials/sitemap`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      next: { revalidate: 3600, tags: ['materials'] }
    })

    if (!response.ok) return []
    const result = await response.json()
    return Array.isArray(result.data) ? result.data : []
  } catch (error) {
    console.error('Error fetching material sitemap paths:', error)
    return []
  }
}

export async function getMaterialCategories() {
  try {
    const response = await fetch(
      `${process.env.baseUrl}/category?type=MATERIAL&limit=100`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        cache: 'no-store'
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch Material Categories')
    }
    const data = await response.json()
    const items = data.items || data.data || []
    // Category pages/cards render `name`; the API exposes the same value as `title`.
    return items.map((item) => ({ ...item, name: item.name || item.title }))
  } catch (error) {
    console.error('Error fetching material categories:', error)
    throw error
  }
}
// Fetches classes and subjects
export async function getMaterialHierarchy(isPremium = null) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    let url = `${process.env.baseUrl}/materials?type=MATERIAL&depth=2`
    if (isPremium !== null && isPremium !== undefined) {
      url += `&is_premium=${isPremium ? 'true' : 'false'}`
    }

    const response = await fetch(
      url,
      {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        cache: 'no-store'
      }
    )
    if (!response.ok) throw new Error('Failed to fetch hierarchy')
    const result = await response.json()
    return result.data || []
  } catch (error) {
    console.error('Error fetching material hierarchy:', error)
    return []
  }
}

// Fetches materials for a specific subject (topic)
export async function getMaterialsBySubject(subjectId, isPremium = null) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    let url = `${process.env.baseUrl}/materials/topic/${subjectId}`
    if (isPremium !== null && isPremium !== undefined) {
      url += `?is_premium=${isPremium ? 'true' : 'false'}`
    }

    const response = await fetch(
      url,
      {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        cache: 'no-store'
      }
    )
    if (!response.ok) throw new Error('Failed to fetch materials')
    const result = await response.json()
    return result.data || result.materials || result.items || []
  } catch (error) {
    console.error('Error fetching materials by subject:', error)
    return []
  }
}

export async function toggleMaterialHeart(materialId) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    if (!token) {
      throw new Error('Please login to heart materials')
    }

    const response = await fetch(
      `${process.env.baseUrl}/materials/${materialId}/heart`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    )

    if (!response.ok) {
      let errorMessage = 'Failed to toggle heart'
      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Fallback if response is not JSON
      }
      return { success: false, message: errorMessage }
    }

    const result = await response.json()
    return result
  } catch (error) {
    console.error('Server Action Error:', error)
    throw error
  }
}
