import { NextRequest, NextResponse } from 'next/server';
import { d1Query } from '@/lib/d1';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { parentName, phone, email, address, childName, dob, gender, classApplying, message } =
      body as Record<string, string>;

    if (!parentName || !phone || !address || !childName || !dob || !gender || !classApplying) {
      return NextResponse.json({ success: false, error: 'Missing required fields.' }, { status: 400 });
    }

    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    await d1Query(
      `INSERT INTO admission_enquiries
         (submitted_at, parent_name, phone, email, address, child_name, dob, gender, class_applying, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [submittedAt, parentName, phone, email || null, address, childName, dob, gender, classApplying, message || null],
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('D1 insert error:', msg);
    return NextResponse.json(
      { success: false, error: msg },
      { status: 500 },
    );
  }
}
