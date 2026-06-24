import { motion } from 'motion/react'

const MOTION_TAGS = {
  article: motion.article,
  div: motion.div,
  section: motion.section,
}

function HoverCard({ as = 'article', className = '', children, ...props }) {
  const Component = MOTION_TAGS[as] || motion.article

  return (
    <Component
      className={`hover-card ${className}`.trim()}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: '0 28px 60px rgba(0, 0, 0, 0.14)',
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      {...props}
    >
      {children}
    </Component>
  )
}

export default HoverCard
