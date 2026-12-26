// Render sections immediately. The previous framer-motion scroll springs set
// opacity: 0 and filter: blur(5px) on every home section until scroll progress
// crossed a threshold, delaying first visible content and causing expensive
// full-subtree repaints while scrolling.
const ScrollReveal = ({ as: Element = 'div', className, children }) => (
  <Element className={className}>{children}</Element>
)

export default ScrollReveal
