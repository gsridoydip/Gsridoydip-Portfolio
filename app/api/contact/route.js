import { NextResponse } from 'next/server';

// Contact form delivery via Resend.
// IMPORTANT: set RESEND_API_KEY in Vercel (Project → Settings → Environment
// Variables) and redeploy, or the form cannot send mail. When the key is
// missing the visitor gets a clear message and is pointed at WhatsApp/email
// instead of a silent failure.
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Contact form unavailable: RESEND_API_KEY is not set.');
      return NextResponse.json(
        {
          message:
            'The contact form is not set up yet. Please message me on WhatsApp (01784973030) or email ridoydip593@gmail.com instead.',
        },
        { status: 503 }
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

    if (!res.ok) {
      console.error('Resend error:', await res.text());
      return NextResponse.json(
        {
          message:
            'Something went wrong sending your message. Please message me on WhatsApp (01784973030) or email ridoydip593@gmail.com instead.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: 'Success! I will contact you soon.' });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        message:
          'Something went wrong sending your message. Please message me on WhatsApp (01784973030) or email ridoydip593@gmail.com instead.',
      },
      { status: 500 }
    );
  }
}
