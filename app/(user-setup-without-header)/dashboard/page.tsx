'use server'
import UserSteps from '@/app/components/dashboard/UserSteps'
import StepOneServer from '@/app/components/dashboard/StepOneServer';
import SetepTwoServer from '@/app/components/dashboard/SetepTwoServer';
import { currentUser } from '@clerk/nextjs/server';
import { User } from '@/app/model/user';
import { headers } from 'next/headers';
import SetepThreeServer from '@/app/components/dashboard/SetepThreeServer';
import FrameMotion from '@/app/components/motion/FrameMotion';
async function UserSetup() {
  const baseUrl = (await headers()).get('x-base-url') || "";
  const userObj = await currentUser();
  const userId = userObj?.id || "";
  let user:User={address:"",full_name:"",mobile_number:"",step:1,user_type:"",userId:""};
  const res = await fetch(`${baseUrl}/api/user`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId }), cache: 'no-store' });
  if (res.ok) {
    const users: User[] = await res.json();
    if (users.length) {
      user = users[0];
    }

  }
  return (

    <div className='mx-20 m-5'>
      <div>
        <div className='mb-10'>
          <FrameMotion>
            <h1 className='text-4xl'>Let's Get Started!</h1>
            <h2 className='text-2xl'>setup you account first. to make sure the buyer or sellers can locate you.</h2>
          </FrameMotion>

        </div>

        <div className='content-center text-center'>
          <UserSteps refreshKey={user.step} />
          {user.step === 1 && <StepOneServer />}
          {user.step === 2 && <SetepTwoServer />}
          {user.step === 3 && <SetepThreeServer user={user}/>}
        </div>

      </div>
    </div>
  )
}

export default UserSetup
