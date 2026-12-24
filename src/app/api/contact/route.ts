import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field
}

interface ValidatedContact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLength);
}

function validatePayload(raw: ContactPayload): {
  data?: ValidatedContact;
  errors?: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  const name = typeof raw.name === 'string' ? sanitizeLine(raw.name, 100) : '';
  const email = typeof raw.email === 'string' ? sanitizeLine(raw.email, 160) : '';
  const subject =
    typeof raw.subject === 'string' ? sanitizeLine(raw.subject, 160) : '';
  const message =
    typeof raw.message === 'string'
      ? raw.message.replace(/\0/g, '').trim().slice(0, 2000)
      : '';

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (message.length < 10) {
    errors.message = 'Please enter a short message (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { data: { name, email, subject, message } };
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please send JSON.' },
      { status: 400 },
    );
  }

  // Silently ignore basic bot submissions filling the hidden honeypot field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ status: 'ok' }, { status: 200 });
  }

  const { data, errors } = validatePayload(body);
  if (errors || !data) {
    return NextResponse.json(
      { error: 'Please fix the highlighted fields.', fieldErrors: errors },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  // Honest guard: never fake a successful email delivery when credentials are not configured.
  if (!resendApiKey || !recipient || !fromEmail) {
    return NextResponse.json(
      {
        error:
          'Direct form delivery is not configured on this deployment yet. Please email tech.gauravchaudhary@gmail.com directly.',
        configured: false,
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            'Unable to send your message right now. Please email tech.gauravchaudhary@gmail.com directly.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ status: 'sent' }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error:
          'Network error while sending message. Please email tech.gauravchaudhary@gmail.com directly.',
      },
      { status: 502 },
    );
  }
}
