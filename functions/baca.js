const DOMAIN = [
  'www.cnnindonesia.com', 'www.antaranews.com', 'www.republika.co.id',
  'www.cnbcindonesia.com', 'www.bbc.com', 'sindikasi.okezone.com',
  'www.okezone.com', 'nasional.okezone.com', 'economy.okezone.com',
  'sports.okezone.com', 'techno.okezone.com', 'celebrity.okezone.com',
  'news.okezone.com', 'bola.okezone.com', 'lifestyle.okezone.com'
];
export async function onRequest(context) {
  const url = new URL(context.request.url).searchParams.get('url');
  let host = '';
  try { host = new URL(url).hostname; } catch (e) {}
  if (!DOMAIN.includes(host)) {
    return new Response('url tidak valid', { status: 400 });
  }
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const body = await r.text();
  return new Response(body, {
    headers: { 'Content-Type': r.headers.get('Content-Type') || 'text/html; charset=utf-8' }
  });
}
