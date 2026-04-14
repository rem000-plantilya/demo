import React from 'react'

function GlobalLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <span className="loading loading-infinity loading-xl"></span>
    </div>
  )
}
export default GlobalLoader