// Temporary: removed before merge.
export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json({ node: process.version })
}
