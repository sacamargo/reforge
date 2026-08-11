import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    app: 'reforge',
    version: '0.1.0',
    timestamp: new Date().toISOString(),
    aiProvider: process.env.DEFAULT_AI_PROVIDER || 'gemini',
  });
}
