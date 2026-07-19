import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { executeSecureSqlQuery } from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate Request
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized Access' }, { status: 401 });
    }

    // 2. Parse payload parameters safely
    const body = await req.json();
    const { rawSql, variables = [] } = body;

    if (!rawSql) {
      return NextResponse.json({ error: 'Invalid Parameters: rawSql is required.' }, { status: 400 });
    }

    // 3. Dynamic execution through security parameterizer layer (prohibits SQLi statement bypass)
    const data = await executeSecureSqlQuery(rawSql, variables);

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'System failed to execute SQL query.' }, { status: 500 });
  }
}
