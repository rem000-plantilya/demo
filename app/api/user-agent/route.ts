import { headers } from 'next/headers';
import { NextRequest, NextResponse, userAgent } from 'next/server';

export async function GET(request:NextRequest){

    const { device } = userAgent({ headers: await headers() });
    const isMobile = device.type === 'mobile';
    return NextResponse.json(device);
}