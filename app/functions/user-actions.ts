'use server'
import toast from "react-hot-toast";
import { User } from "../model/user"
import { headers } from "next/headers";
export async function fnSaveStepOne(user:User){
    const baseUrl = (await headers()).get('x-base-url');

    const res = await fetch(`${baseUrl}/api/user-setup`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(user)});
    if(res.ok){
        // toast.success('OKEY KA KOKEY');
        const data = res.json();
        console.log('OKEYSDASDAS',data)
        return true;
    }

}