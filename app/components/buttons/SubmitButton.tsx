'use client'
import React from 'react'
import {useFormStatus} from 'react-dom'
function SubmitButton({caption}:{caption:string}) {
  const {pending} = useFormStatus()
  return (
    <button type='submit' disabled={pending} className='btn btn-primary'>
      <span className='loading loading-spinner' hidden={!pending}></span> {caption}
    </button>
  )
}

export default SubmitButton
