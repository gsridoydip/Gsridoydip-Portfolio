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

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: 'ridoydip593@gmail.com',
        reply_to: email,
        subject: `New lead from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) throw new Error(await res.text());

    return NextResponse.json({ message: 'Success! I will contact you soon.' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}