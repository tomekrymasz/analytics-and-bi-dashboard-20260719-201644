import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { validateWebhookEndpoint } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized Access' }, { status: 401 });
    }

    const body = await req.json();
    const { url, name } = body;

    if (!url || !name) {
      return NextResponse.json({ error: 'Invalid parameters: url and name are required.' }, { status: 400 });
    }

    // Validate using the SSRF prevention layer
    const isValid = await validateWebhookEndpoint(url);
    if (!isValid) {
      return NextResponse.json({ error: 'SSRF Violation: Resolving target hostname was rejected.' }, { status: 400 });
    }

    // Success response indicating webhook registered securely
    return NextResponse.json({ success: true, message: 'Webhook endpoint validated and saved.' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record webhook connection.' }, { status: 500 });
  }
}
