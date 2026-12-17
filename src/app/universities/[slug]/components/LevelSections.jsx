'use client'

import axios from 'axios'
import { useEffect, useState } from 'react'

const LevelSections = ({ university }) => {
  const [loading, setLoading] = useState(true)
  const [filteredLevels, setFilteredLevels] = useState([])

  useEffect(() => {
    let mounted = true
    const fetchLevels = async () => {
      setLoading(true)
      try {
        const response = await axios.get(
          `${process.env.baseUrl}/level?limit=20`
        )
        const allLevels = response.data?.items || []
        if (
          mounted &&
          Array.isArray(university?.levels) &&
          university.levels.length > 0
        ) {
          setFilteredLevels(
            allLevels.filter((level) => university.levels.includes(level.id))
          )
        } else if (mounted) {
          setFilteredLevels([])
        }
      } catch (error) {
        console.error('Error fetching levels:', error)
        if (mounted) setFilteredLevels([])
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchLevels()
    return () => {
      mounted = false
    }
  }, [university?.levels])

  if (loading || filteredLevels.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Academic structure</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Levels offered
      </h2>
      <div className='mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3'>
        {filteredLevels.map((level) => (
          <div
            key={level.id}
            className='border border-line bg-paper px-4 py-3 text-sm font-semibold text-ink'
          >
            {level.title}
          </div>
        ))}
      </div>
    </section>
  )
}

export default LevelSections
