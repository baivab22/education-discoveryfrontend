'use client'

import { useMemo } from 'react'
import { DetailSubNav } from '@/ui/organisms/detail'

const MobileCategoryPills = ({ college }) => {
  const items = useMemo(() => {
    const members = college?.collegeMembers || []
    const validMembers = members.filter(
      (member) =>
        member.name?.trim() ||
        member.role?.trim() ||
        member.contact_number?.trim() ||
        member.description?.trim()
    )

    return [
      {
        id: 'overview',
        label: 'Overview',
        visible: !!(college?.description || college?.content)
      },
      {
        id: 'programs',
        label: 'Programs',
        visible:
          (college?.collegePrograms || college?.collegeCourses || []).length > 0
      },
      {
        id: 'facilities',
        label: 'Facilities',
        visible: (college?.facilities || []).length > 0
      },
      {
        id: 'people',
        label: 'People',
        visible: validMembers.length > 0
      },
      {
        id: 'gallery',
        label: 'Gallery',
        visible: (college?.collegeGallery || []).length > 0
      },
      {
        id: 'faqs',
        label: 'FAQs',
        visible: (college?.faqs || []).length > 0
      }
    ]
      .filter((section) => section.visible)
      .map(({ id, label }) => ({ id, label }))
  }, [college])

  return <DetailSubNav items={items} className='md:hidden' />
}

export default MobileCategoryPills
