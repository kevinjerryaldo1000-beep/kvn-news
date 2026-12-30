export async function onRequest(context) {
  const url = new URL(context.request.url).searchParams.get('url');
  if (!url || !url.startsWith('https://www.cnnindonesia.com/')) {
    return new Response('url tidak valid', { status: 400 });
  }
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const body = await r.text();
  return new Response(body, {
    headers: { 'Content-Type': r.headers.get('Content-Type') || 'text/html; charset=utf-8' }
  });
}
