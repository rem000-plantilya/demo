import { supabase } from "@/app/lib/supabase";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const req = await request.json();
  const userId = req;

  const { data, error } = await supabase
    .from('tUser')
    .update({
      step:4
    })
    .eq('userId', userId)
    .select()

  return NextResponse.json(userId);

}