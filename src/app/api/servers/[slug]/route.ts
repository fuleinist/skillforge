import { NextRequest, NextResponse } from 'next/server'
import { getServer } from '@/lib/store'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const server = await getServer(slug)
  if (!server) {
    return NextResponse.json({ error: 'Server not found' }, { status: 404 })
  }
  return NextResponse.json({ server })
}
