import { query } from '@/lib/db';
import { randomBytes } from 'crypto';

export async function POST(request: Request) {
  const { url } = await request.json();

  try {
    new URL(url);
  } catch {
    return Response.json({ error: 'Invalid URL' }, { status: 400 });
  }

  const slug = randomBytes(3).toString('hex'); // 6-char hex slug

  await query('INSERT INTO links (slug, url) VALUES ($1, $2)', [slug, url]);

  return Response.json({ slug });
}
