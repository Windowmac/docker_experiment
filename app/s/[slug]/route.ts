import { query } from '@/lib/db';
import { getRedis } from '@/lib/redis';
import { redirect } from 'next/navigation';
import { type NextRequest } from 'next/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const result = await query('SELECT url FROM links WHERE slug = $1', [slug]);

  if (result.rows.length === 0) {
    return Response.json({ error: 'Link not found' }, { status: 404 });
  }

  const redis = getRedis();
  await redis.incr(`clicks:${slug}`);

  redirect(result.rows[0].url as string);
}
