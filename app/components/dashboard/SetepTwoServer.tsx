'use server'
import React from 'react'
import SubmitButton from '../buttons/SubmitButton'
import { refresh } from 'next/cache';
import { headers } from 'next/headers';
import { currentUser } from '@clerk/nextjs/server';
async function SetepTwoServer() {
  const userId = (await currentUser())?.id;
  const baseUrl = (await headers()).get('x-base-url');
  const saveStepTwo = async (data: FormData) => {
    'use server'
    const full_name = data.get('full_name');
    const mobile_number = data.get('mobile_number');
    const address = data.get('address');
    const res = await fetch(`${baseUrl}/api/user-setup`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({userId, full_name, mobile_number,address }) });
    if (res.ok) {
      const data = await res.json();
      console.log(data);
      refresh();
    }
  };
  return (
    <form className='py-10' action={saveStepTwo}>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
        <div>
          <label className='floating-label'>
            <span>Full Name</span>
            <input type='text' name='full_name' className='input shadow w-full text-lg' placeholder='Full Name' required />
          </label>
        </div>

        <div>
          <label className='input text-lg w-full'>
            <span>+63</span>
            <input type='text' name='mobile_number' placeholder='Mobile Number' inputMode='numeric' pattern='[0-9]*' maxLength={10} required />
          </label>
        </div>

        <div>
          <textarea name='address' placeholder="Address: PH00 BK00 LT06 SpringTown Villas, Tanza" className="textarea textarea-xl w-full" rows={4} required></textarea>
        </div>

      </div>
      <div className='flex flex-row py-5'>
        <div className='flex-1'></div>
        <div className='flex-none'><SubmitButton caption='Submit'/></div>
      </div>
    </form>
  )
}

export default SetepTwoServer
