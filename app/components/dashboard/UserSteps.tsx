'use client'
import { useEffect,useState } from 'react';
import { useAuth } from '@clerk/nextjs'
import { User } from '@/app/model/user';
function UserSteps({refreshKey}:{refreshKey:number}) {
    const user = useAuth();
    const [currentUser,setCurrentUser] = useState<User>();
    useEffect(()=>{
        
    },[]);
    return (
        <div>
            <ul className="steps">
                <li className="step step-primary">Are you a buyer or a seller</li>
                <li className={`step ${refreshKey>1&&'step-primary'}`}>How to locate you</li>
                <li className={`step ${refreshKey>2&&'step-primary'}`}>Finish</li>
            </ul>
        </div>
    )
}

export default UserSteps
