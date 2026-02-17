import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const citySlug = (await cookies()).get('city-slug')?.value;
    return NextResponse.json({ citySlug });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get city' },
      { status: 500 }
    );
  }
}