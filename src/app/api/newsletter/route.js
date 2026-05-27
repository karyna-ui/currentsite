import { NextResponse } from 'next/server'

export const runtime = 'edge'

export async function POST(req) {
  try {
    const body = await req.json()

    if (!body || !body.email)
      return NextResponse.json(
        { message: 'Request must contain body with email' },
        { status: 400 },
      )

    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/secure/submit/${process.env.NEXT_HUBSPOT_PORTAL_ID}/${process.env.NEXT_HUBSPOT_FORM_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_HUBSPOT_TOKEN}`,
        },
        body: JSON.stringify({
          fields: [
            {
              objectTypeId: '0-1',
              name: 'email',
              value: body.email,
            },
          ],
        }),
      },
    )

    if (res.status !== 200) {
      throw new Error(res.statusText)
    }

    return NextResponse.json(res, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json(err, { status: 500 })
  }
}
