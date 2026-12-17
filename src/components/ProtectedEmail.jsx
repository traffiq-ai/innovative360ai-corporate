import { useEffect, useRef, useState } from 'react'

// Keep complete addresses out of the bundle and initial markup, as on the app support pages.
const inboxes = {
  contact: [99, 111, 110, 116, 97, 99, 116],
  privacy: [112, 114, 105, 118, 97, 99, 121],
  legal: [108, 101, 103, 97, 108],
}

export function emailForAction(event, inbox = 'contact') {
  if (!event.isTrusted || navigator.userActivation?.isActive === false) return null
  return [String.fromCharCode(...inboxes[inbox]), 'innovative360ai.com'].join('@')
}

export default function ProtectedEmail({ inbox, className = 'show-email' }) {
  const [address, setAddress] = useState(null)
  const link = useRef(null)
  useEffect(() => { link.current?.focus() }, [address])

  if (address) {
    return <a ref={link} className={className} href={`mailto:${address}`}>{address}</a>
  }
  return (
    <button className={className} type="button" onClick={event => setAddress(emailForAction(event, inbox))}>
      Show email address
    </button>
  )
}
