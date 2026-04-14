'use server'
import { User } from '@/app/model/user'
import React from 'react'
import FrameMotion from '../motion/FrameMotion'
import SubmitButton from '../buttons/SubmitButton'
import { headers } from 'next/headers'
import { refresh } from 'next/cache'
import { redirect } from 'next/navigation'
async function SetepThreeServer({ user }: { user: User }) {
    const baseUrl = (await headers()).get('x-base-url');

    const finishSetup = async () => {
        'use server'
        const res = await fetch(`${baseUrl}/api/user-finish-setup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(user.userId) });
        if (res.ok) {
            const data = await res.json();
            console.log(data, 'POEYT');
            redirect('/');
        }
    }
    return (
        <div className='py-10 content-center text-left'>
            <FrameMotion>
                <div className='shadow p-10 grid grid-cols-1 gap-5' >

                    <div className='text-4xl'>
                        Summary
                    </div>
                    <div>
                        Full Name: {user.full_name}
                    </div>
                    <div>
                        Mobile #: {user.mobile_number}
                    </div>
                    <div>
                        Address #: {user.address}
                    </div>
                    <div>
                        Account:  {user.user_type}
                    </div>
                    <div className='flex flex-row'>
                        <div className='flex-1'></div>
                        <div className='flex-none'>
                            <form action={finishSetup}>
                                <SubmitButton caption='Finish Setup' />
                            </form>
                        </div>

                    </div>
                </div>
            </FrameMotion>

        </div>
    )
}

export default SetepThreeServer
