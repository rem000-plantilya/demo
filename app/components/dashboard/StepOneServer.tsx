'use server'
import React from 'react'
import { currentUser } from '@clerk/nextjs/server';
import { headers } from 'next/headers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import SubmitButton from '../buttons/SubmitButton';
import { refresh } from 'next/cache';
async function StepOneServer() {
  const baseUrl = (await headers()).get('x-base-url');
  const userObj = await currentUser();
  const userId = userObj?.id || "";
  const handleStepOne = async (formData: FormData) => {
    'use server'
    const user_type =formData.get('user_type');
    const res = await fetch(`${baseUrl}/api/user-setup`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({userId,user_type})});
    if(res.ok){
      const data = await res.json();
      refresh();
    }
  }
  return (
    <div className='my-10'>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                {/* Buyer Card */}
                <div
                    className='p-8 shadow rounded-2xl cursor-pointer transition-all hover:scale-105 hover:border-primary hover:border-2'>
                    <div className="flex flex-row items-start">
                        <div className="flex-1">
                            <h1 className="text-2xl font-semibold">I Am a Buyer</h1>
                        </div>
                       
                    </div>

                    <ul className="mt-6 flex flex-col gap-2 text-sm">
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Can Buy & Search for available products & services</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> View Stores</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Track Product Status</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Rate Product & Seller</li>
                        <li className="line-through text-gray-400">
                            <FontAwesomeIcon icon={faCheck} className="text-gray-400 mr-2" /> Create Your own store
                        </li>
                    </ul>
                </div>

                {/* Seller Card */}
                <div
                    className='p-8 shadow rounded-2xl cursor-pointer transition-all hover:scale-105 hover:border-primary hover:border-2'
                >
                    <div className="flex flex-row items-start">
                        <div className="flex-1">
                            <h1 className="text-2xl font-semibold">I Am a Seller</h1>
                        </div>
      
                    </div>

                    <ul className="mt-6 flex flex-col gap-2 text-sm">
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Can Buy & Search for available products & services</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> View Stores</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Track Product Status</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Rate Product & Seller</li>
                        <li><FontAwesomeIcon icon={faCheck} className="text-success mr-2" /> Create Your own store</li>
                    </ul>
                </div>
            </div>

      <form action={handleStepOne}>
        <select name='user_type' defaultValue="Pick a text editor" 
        className="select select-primary" 
        required>
          <option value="" disabled={true}>Pick a user Type</option>
          <option>Buyer</option>
          <option>Seller</option>
        </select>
        <div className='flex flex-row p-2'>
          <div className='flex-1'></div>
          <div className='flex-none'>
            {/* <button className='btn btn-primary'>Submit</button> */}
            <SubmitButton caption='Submit'/>
          </div>
        </div>
      </form>
    </div>
  )
}

export default StepOneServer
