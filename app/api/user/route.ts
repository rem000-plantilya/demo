import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase";
export async function POST(request: NextRequest) {
    const data = await request.json();
    const { userId } = data;

    try {
        let { data: tUser, error } = await supabase
            .from('tUser')
            .select('*')
            .eq('userId',userId)

            const response = NextResponse.json(tUser);
            return response;
    }
    catch(error:any) {
        return NextResponse.json({status:400,message: error.message})
    }
}