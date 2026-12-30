export async function onRequest(context) {
  const url = new URL(context.request.url).searchParams.get('url');
  if (!url || !url.startsWith('https://www.cnnindonesia.com/')) {
    return new Response('url tidak valid', { status: 400 });
  }
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const html = await r.text();
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}
