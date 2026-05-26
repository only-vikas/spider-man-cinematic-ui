import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    
    // Set initial value async to avoid synchronous state update in effect
    let isMounted = true
    setTimeout(() => {
      if (isMounted) {
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
      }
    }, 0)
    
    return () => {
      isMounted = false
      mql.removeEventListener("change", onChange)
    }
  }, [])

  return !!isMobile
}
