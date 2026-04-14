'use client'
import React from 'react'

function GlobalError({error}:{error:Error}) {
  return (
    <div>
      ERROR: {error.message}
    </div>
  )
}

export default GlobalError;