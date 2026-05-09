import { NextResponse } from 'next/server';

const BACKEND_URL =
  process.env['BACKEND_API_URL'] ??
  process.env['NEXT_PUBLIC_API_BASE_URL'] ??
  'http://localhost:3001/api/v1';

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid JSON body' } },
      { status: 400 },
    );
  }

  const body = {
    name: typeof payload['name'] === 'string' ? payload['name'] : '',
    email: typeof payload['email'] === 'string' ? payload['email'] : '',
    phone: typeof payload['phone'] === 'string' ? payload['phone'] : null,
    inquiry_type: typeof payload['inquiryType'] === 'string' ? payload['inquiryType'] : 'general',
    subject: typeof payload['subject'] === 'string' ? payload['subject'] : null,
    message: typeof payload['message'] === 'string' ? payload['message'] : '',
  };

  const headers = request.headers;
  const forwarded = headers.get('x-forwarded-for');
  const ip = forwarded ?? headers.get('x-real-ip') ?? '';
  const userAgent = headers.get('user-agent') ?? '';

  try {
    const upstream = await fetch(`${BACKEND_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(ip ? { 'x-forwarded-for': ip } : {}),
        ...(userAgent ? { 'user-agent': userAgent } : {}),
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    const data = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      return NextResponse.json(data ?? { success: false }, { status: upstream.status });
    }

    return NextResponse.json({ success: true, data: data?.data ?? null });
  } catch (err) {
    console.error('contact.proxy_error', err);
    return NextResponse.json(
      { success: false, error: { code: 'UPSTREAM_UNAVAILABLE', message: 'Could not reach support service' } },
      { status: 502 },
    );
  }
}
