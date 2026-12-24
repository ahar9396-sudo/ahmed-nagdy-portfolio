import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(140).optional().default(''),
  projectType: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(4000),
  // Honeypot field — must stay empty
  website: z.string().max(0).optional().default(''),
});

// Simple per-instance rate limiting (5 submissions per 10 min per IP)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const current = rateBuckets.get(ip);
  if (!current || now > current.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { status: 'rate_limited', error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { status: 'invalid', error: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { status: 'invalid', error: 'Please check your input fields and try again.' },
      { status: 400 }
    );
  }

  const { name, email, company, projectType, message, website } = parsed.data;

  // Honeypot trap: silently accept bots without sending email
  if (website) {
    return NextResponse.json({ status: 'sent' }, { status: 200 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        status: 'unconfigured',
        error:
          'Email delivery is not configured yet. Set RESEND_API_KEY and CONTACT_TO_EMAIL in environment variables.',
      },
      { status: 503 }
    );
  }

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio Inquiry] ${projectType} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company: ${company}` : null,
          `Project Type: ${projectType}`,
          '',
          'Message:',
          message,
        ]
          .filter(Boolean)
          .join('\n'),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        { status: 'error', error: 'Email provider rejected the request.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ status: 'sent' }, { status: 200 });
  } catch {
    return NextResponse.json(
      { status: 'error', error: 'Unable to reach email provider.' },
      { status: 502 }
    );
  }
}
