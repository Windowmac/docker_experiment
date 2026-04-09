import { query } from '@/lib/db';
import { getRedis } from '@/lib/redis';

export async function GET() {
  const result = await query(
    'SELECT slug, url, created_at FROM links ORDER BY created_at DESC LIMIT 20'
  );

  const redis = getRedis();
  const links = await Promise.all(
    result.rows.map(async (row) => {
      const clicks = await redis.get(`clicks:${row.slug}`);
      return {
        slug: row.slug as string,
        url: row.url as string,
        createdAt: row.created_at as string,
        clicks: parseInt(clicks ?? '0', 10),
      };
    })
  );

  return Response.json(links);
}
