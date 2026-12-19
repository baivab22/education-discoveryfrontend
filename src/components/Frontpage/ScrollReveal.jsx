'use client'

import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion'

const ScrollReveal = ({ as = 'div', className, children }) => {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.94', 'start 0.52']
  })
  const easedProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.35
  })
  const opacity = useTransform(easedProgress, [0, 1], [0, 1])
  const y = useTransform(easedProgress, [0, 1], [24, 0])
  const blur = useTransform(easedProgress, [0, 1], ['5px', '0px'])
  const MotionElement = motion[as] || motion.div

  return (
    <MotionElement
      ref={ref}
      data-motion-managed=''
      className={className}
      style={
        prefersReducedMotion
          ? undefined
          : { opacity, y, filter: blur }
      }
    >
      {children}
    </MotionElement>
  )
}

export default ScrollReveal
