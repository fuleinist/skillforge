import { NextRequest, NextResponse } from 'next/server'
import { getServer } from '@/lib/store'

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const server = await getServer(params.slug)
  if (!server) {
    return NextResponse.json({ error: 'Server not found' }, { status: 404 })
  }
  return NextResponse.json({ server })
}
