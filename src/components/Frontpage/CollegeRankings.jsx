import React from 'react'
import { publicFetch } from '@/lib/publicFetch'
import CollegeRankingsClient from './CollegeRankingsClient'

const CollegeRankings = async () => {
  let rankings = []

  try {
    const data = await publicFetch(
      `${process.env.baseUrl}/college-ranking?limit=60`,
      { revalidate: 1800 }
    )
    rankings = data.items || []
  } catch (error) {
    console.error('Error fetching college rankings:', error)
  }

  if (rankings.length === 0) {
    return null
  }

  return <CollegeRankingsClient rankings={rankings} />
}

export default CollegeRankings
