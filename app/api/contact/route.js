import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    const name = typeof data?.name === 'string' ? data.name.trim() : '';
    const email = typeof data?.email === 'string' ? data.email.trim() : '';
    const message = typeof data?.message === 'string' ? data.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Please fill in your name, email, and project details.' },
        { status: 400 }
      );
    }

    console.log('New lead received:', { name, email, message });
    return NextResponse.json(
      { message: 'Success! I will contact you soon.' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: 'Error processing request' },
      { status: 500 }
    );
  }
}
