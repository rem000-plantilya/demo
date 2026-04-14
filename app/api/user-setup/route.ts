// app/api/user-setup/route.ts
import { NextRequest, NextResponse } from "next/server";
import { User } from "@/app/model/user";
import { supabase } from "@/app/lib/supabase";
export async function POST(request: NextRequest) {
  const req = await request.json();
  const { userId, user_type } = req;

  const { data, error } = await supabase
    .from('tUser')
    .insert([
      { userId: userId, user_type: user_type },
    ])
    .select()

  return NextResponse.json(data);
}

export async function PUT(request: NextRequest) {
  const req = await request.json();
  const { userId, full_name, mobile_number, address } = req;


  const { data, error } = await supabase
    .from('tUser')
    .update({
      full_name: full_name,
      address: address,
      mobile_number: mobile_number,
      step:3
    })
    .eq('userId', userId)
    .select()
  return NextResponse.json({status:200});

}

