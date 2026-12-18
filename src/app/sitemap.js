const BASE_URL = 'https://kuncollege.com'
const API_BASE = process.env.baseUrl

/**
 * Fetch items from a given API endpoint and map them to sitemap entries.
 * Returns an empty array on any error so the sitemap never crashes.
 */
async function getDynamicRoutes(apiEndpoint, pathPrefix, slugField = 'slug') {
    try {
        if (!API_BASE) return []

        const items = []
        let page = 1
        let totalPages = 1

        do {
            const response = await fetch(
                `${API_BASE}/${apiEndpoint}?page=${page}&limit=1000`,
                { next: { revalidate: 3600 } }
            )
            if (!response.ok) return []

            const data = await response.json()
            const pageItems = Array.isArray(data?.items) ? data.items : []
            items.push(...pageItems)

            const pagination = data?.pagination || {}
            const declaredPages = Number(
                pagination.totalPages || pagination.total_pages || 0
            )
            const totalCount = Number(pagination.totalCount || pagination.total_count || 0)
            if (declaredPages > 0) {
                totalPages = Math.min(declaredPages, 50)
            } else if (totalCount > 0 && pageItems.length > 0) {
                totalPages = Math.min(Math.ceil(totalCount / pageItems.length), 50)
            }

            if (pageItems.length === 0) break
            page += 1
        } while (page <= totalPages)

        return items.flatMap((item) => {
            const slug = item?.[slugField] || item?.slug || item?.id
            if (!slug || String(slug).includes('/')) return []

            const lastModifiedValue = item.updatedAt
            const lastModified = lastModifiedValue
                ? new Date(lastModifiedValue)
                : null

            return [{
                url: `${BASE_URL}/${pathPrefix}/${encodeURIComponent(String(slug))}`,
                ...(lastModified && !Number.isNaN(lastModified.getTime())
                    ? { lastModified }
                    : {}),
                changeFrequency: 'weekly',
                priority: 0.6,
            }]
        })
    } catch (error) {
        console.error(`Sitemap: Error fetching routes for /${pathPrefix}:`, error)
        return []
    }
}

export default async function sitemap() {
    // ─── Static Routes ───────────────────────────────────────────────────────
    const staticRoutes = [
        { path: '', priority: 1.0, changeFrequency: 'daily' },
        { path: '/universities', priority: 0.9, changeFrequency: 'daily' },
        { path: '/colleges', priority: 0.9, changeFrequency: 'daily' },
        { path: '/schools', priority: 0.9, changeFrequency: 'daily' },
        { path: '/consultancy', priority: 0.8, changeFrequency: 'daily' },
        { path: '/top-colleges', priority: 0.9, changeFrequency: 'weekly' },
        { path: '/blogs', priority: 0.8, changeFrequency: 'daily' },
        { path: '/programs', priority: 0.8, changeFrequency: 'daily' },
        { path: '/disciplines', priority: 0.7, changeFrequency: 'weekly' },
        { path: '/scholarship', priority: 0.8, changeFrequency: 'daily' },
        { path: '/events', priority: 0.8, changeFrequency: 'daily' },
        { path: '/news', priority: 0.8, changeFrequency: 'daily' },
        { path: '/vacancies', priority: 0.8, changeFrequency: 'daily' },
        { path: '/exams', priority: 0.8, changeFrequency: 'daily' },
        { path: '/courses', priority: 0.8, changeFrequency: 'daily' },
        { path: '/materials', priority: 0.7, changeFrequency: 'weekly' },
        { path: '/degree', priority: 0.7, changeFrequency: 'daily' },
        { path: '/career', priority: 0.7, changeFrequency: 'daily' },
        { path: '/short-term-courses', priority: 0.7, changeFrequency: 'daily' },
        { path: '/watch', priority: 0.7, changeFrequency: 'weekly' },
        { path: '/admission', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/membership', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/membership-pricing', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/student-membership-pricing', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/service-pricing', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/advertising-policy', priority: 0.3, changeFrequency: 'monthly' },
        { path: '/career-guidance', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/about-us', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/faqs', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/disclaimer', priority: 0.4, changeFrequency: 'monthly' },
        { path: '/privacy-policy', priority: 0.4, changeFrequency: 'monthly' },
    ].map(({ path, priority, changeFrequency }) => ({
        url: `${BASE_URL}${path}`,
        changeFrequency,
        priority,
    }))

    let rankingRoutes = []
    try {
        const response = API_BASE
            ? await fetch(`${API_BASE}/college-ranking?page=1&limit=1000`, {
                next: { revalidate: 3600 },
            })
            : null
        if (response?.ok) {
            const data = await response.json()
            rankingRoutes = (data?.items || []).flatMap((ranking) => {
                const slug = ranking?.slug || ranking?.degree?.slug
                if (!slug || String(slug).includes('/')) return []
                return [{
                    url: `${BASE_URL}/top-colleges/${encodeURIComponent(String(slug))}`,
                    changeFrequency: 'weekly',
                    priority: 0.6,
                }]
            })
        }
    } catch (error) {
        console.error('Sitemap: Error fetching routes for /top-colleges:', error)
    }

    // ─── Dynamic Routes (fetched in parallel) ────────────────────────────────
    const [
        blogs,
        universities,
        colleges,
        schools,
        consultancies,
        scholarships,
        events,
        news,
        vacancies,
        programs,
        disciplines,
        courses,
        degrees,
        careers,
        shortTermCourses,
        exams,
        admissions,
        videos,
    ] = await Promise.all([
        getDynamicRoutes('blogs', 'blogs', 'slug'),
        getDynamicRoutes('university', 'universities', 'slug'),
        getDynamicRoutes('college', 'colleges', 'slug'),
        getDynamicRoutes('school', 'schools', 'slug'),
        getDynamicRoutes('consultancy', 'consultancy', 'slug'),
        getDynamicRoutes('scholarship', 'scholarship', 'slug'),
        getDynamicRoutes('event', 'events', 'slug'),
        getDynamicRoutes('news', 'news', 'slug'),
        getDynamicRoutes('vacancy', 'vacancies', 'slug'),
        getDynamicRoutes('program', 'programs', 'slug'),
        getDynamicRoutes('discipline', 'disciplines', 'slug'),
        getDynamicRoutes('course', 'degree/single-subject', 'slug'),
        getDynamicRoutes('degree', 'degree', 'slug'),
        getDynamicRoutes('career', 'career', 'slug'),
        getDynamicRoutes('short-term-courses', 'short-term-courses', 'slug'),
        getDynamicRoutes('exam', 'exams', 'slug'),
        getDynamicRoutes('college/admission', 'admission', 'id'),
        getDynamicRoutes('video', 'watch', 'slug'),
    ])

    // Material browser paths come from the backend taxonomy so every level,
    // course, semester/year and resource type page is discoverable by crawlers.
    let materialRoutes = []
    try {
        if (API_BASE) {
            const response = await fetch(`${API_BASE}/materials/sitemap`, {
                next: { revalidate: 3600 },
            })
            if (response?.ok) {
                const data = await response.json()
                materialRoutes = (Array.isArray(data?.data) ? data.data : []).flatMap(
                    (entry) => {
                        if (!entry?.path) return []
                        const lastModified = entry.lastModified
                            ? new Date(entry.lastModified)
                            : null
                        return [{
                            url: `${BASE_URL}${entry.path}`,
                            ...(lastModified && !Number.isNaN(lastModified.getTime())
                                ? { lastModified }
                                : {}),
                            changeFrequency: 'weekly',
                            priority: entry.type === 'level' ? 0.7 : 0.6,
                        }]
                    }
                )
            }
        }
    } catch (error) {
        console.error('Sitemap: Error fetching material browse paths:', error)
    }

    const routes = [
        ...staticRoutes,
        ...blogs,
        ...universities,
        ...colleges,
        ...schools,
        ...consultancies,
        ...scholarships,
        ...events,
        ...news,
        ...vacancies,
        ...programs,
        ...disciplines,
        ...courses,
        ...degrees,
        ...careers,
        ...shortTermCourses,
        ...materialRoutes,
        ...exams,
        ...admissions,
        ...videos,
    ]

    return [...new Map([...routes, ...rankingRoutes].map((route) => [route.url, route])).values()]
}
