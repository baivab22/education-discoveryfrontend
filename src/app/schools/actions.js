'use server'

import normalizeSchoolDetail from './normalizeSchoolDetail'

export async function getSchools(page = 1, sort = 'ASC') {
  try {
    const response = await fetch(
      `${process.env.baseUrl}/school?page=${page}&sort=${sort}&limit=24`,
      {
        next: { revalidate: 300 }
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    return {
      schools: (data.items || []).map((school) => ({
        name: school.name,
        description: school.description,
        googleMapUrl: school.google_map_url,
        instituteType: school.institute_type,
        slug: school.slug,
        collegeId: school.id
      })),
      pagination: data.pagination || {
        currentPage: page,
        totalPages: 1,
        totalRecords: data.items.length,
        hasNextPage: false,
        hasPreviousPage: false
      }
    }
  } catch (error) {
    console.error('Failed to fetch schools:', error)
    return {
      schools: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalRecords: 0,
        hasNextPage: false,
        hasPreviousPage: false
      }
    }
  }
}

export async function searchSchools(query, page = 1) {
  try {
    const response = await fetch(
      `${process.env.baseUrl}/school/search?q=${encodeURIComponent(query)}&page=${page}&limit=24`,
      {
        next: { revalidate: 300 }
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    if (!data[0] && !data.items) {
      return { colleges: [], pagination: data.pagination }
    }

    const colleges = (data.items || Object.values(data))
      .filter((c) => c && c.fullname)
      .map((college) => ({
        name: college.fullname,
        location: `${college.address?.city || ''}, ${college.address?.district || ''}`,
        description: college.description,
        logo: college.assets?.featuredImage,
        contactInfo: college.contactInfo,
        facilities: college.facilities,
        instituteType: college.instituteType,
        programmes: college.programmes
      }))

    return {
      colleges,
      pagination: data.pagination || {
        currentPage: page,
        totalPages: 1,
        totalRecords: colleges.length,
        hasNextPage: false,
        hasPreviousPage: false
      }
    }
  } catch (error) {
    console.error('Failed to search colleges:', error)
    return {
      colleges: [],
      pagination: {
        currentPage: 1,
        totalPages: 0,
        totalRecords: 0,
        hasNextPage: false,
        hasPreviousPage: false
      }
    }
  }
}

export async function getSchoolBySlug(slug) {
  const directResponse = await fetch(
    `${process.env.baseUrl}/school/${encodeURIComponent(slug)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      next: { revalidate: 300 }
    }
  )

  if (directResponse.ok) {
    const data = await directResponse.json()
    const school = data?.item ?? data
    if (school?.id || school?.name) return normalizeSchoolDetail(school)
  }

  console.warn(
    `School detail lookup failed for "${slug}" (HTTP ${directResponse.status}); falling back to the school index.`
  )

  const indexUrl = new URL(`${process.env.baseUrl}/school`)
  indexUrl.searchParams.set('limit', '100')
  indexUrl.searchParams.set('page', '1')

  const indexResponse = await fetch(indexUrl, { next: { revalidate: 300 } })
  if (!indexResponse.ok) {
    throw new Error(
      `Failed to fetch school index (HTTP ${indexResponse.status}) while looking up "${slug}".`
    )
  }

  const indexData = await indexResponse.json()
  const schools = indexData.items || []
  const school = schools.find((item) => item.slug === slug)
  if (school) return normalizeSchoolDetail(school)

  const totalPages = Number(indexData.pagination?.totalPages) || 1
  for (let page = 2; page <= totalPages; page += 1) {
    const pageUrl = new URL(indexUrl)
    pageUrl.searchParams.set('page', String(page))

    const pageResponse = await fetch(pageUrl, { next: { revalidate: 300 } })
    if (!pageResponse.ok) {
      throw new Error(
        `Failed to fetch school index page ${page} (HTTP ${pageResponse.status}) while looking up "${slug}".`
      )
    }

    const pageData = await pageResponse.json()
    const match = pageData.items?.find((item) => item.slug === slug)
    if (match) return normalizeSchoolDetail(match)
  }

  return null
}

export async function getSchoolAffiliations(searchQuery = '') {
  try {
    const queryParams = new URLSearchParams()
    if (searchQuery) queryParams.append('q', searchQuery)
    const url = `${process.env.baseUrl}/school/affiliations?${queryParams.toString()}`
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      next: { revalidate: 300 }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch school affiliations')
    }

    const data = await response.json()
    return data.items || []
  } catch (error) {
    console.error('Error fetching school affiliations:', error)
    return []
  }
}
