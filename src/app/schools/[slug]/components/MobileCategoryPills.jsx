'use client'

import { useMemo } from 'react'
import { DetailSubNav } from '@/ui/organisms/detail'

const sectionIds = {
  Overview: 'overview',
  Programs: 'programs',
  Facility: 'facilities',
  Facilities: 'facilities',
  Members: 'people',
  Gallery: 'gallery',
  FAQs: 'faqs'
}

const MobileCategoryPills = ({ college }) => {
  const validMembers = (college?.collegeMembers || []).filter(
    (member) =>
      member.name?.trim() ||
      member.role?.trim() ||
      member.contact_number?.trim() ||
      member.description?.trim()
  )

  const items = useMemo(
    () =>
      [
        {
          label: 'Overview',
          visible: !!(college?.description || college?.content)
        },
        {
          label: 'Programs',
          visible: (college?.collegeCourses || []).length > 0
        },
        {
          label: 'Facilities',
          visible: (college?.facilities || []).length > 0
        },
        {
          label: 'People',
          visible: validMembers.length > 0
        },
        {
          label: 'Gallery',
          visible: (college?.collegeGallery || []).length > 0
        },
        {
          label: 'FAQs',
          visible: (college?.faqs || []).length > 0
        }
      ]
        .filter((section) => section.visible)
        .map((section) => ({
          id: sectionIds[section.label],
          label: section.label
        })),
    [college, validMembers]
  )

  return <DetailSubNav items={items} />
}

export default MobileCategoryPills
