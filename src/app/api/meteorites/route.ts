import { NextResponse } from 'next/server';
import { METEORITES } from '@/lib/data';

export function GET() {
  return NextResponse.json(METEORITES);
}
