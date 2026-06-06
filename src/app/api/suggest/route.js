import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    // In V1: log to server console. 
    // To add email: swap this for nodemailer or a free service like Resend.
    console.log('[SUGGESTION RECEIVED]', JSON.stringify(body, null, 2))
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 })
  }
}
