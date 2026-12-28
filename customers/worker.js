// موقع الزبائن على النت (Cloudflare Workers). كل الملفات ثابتة، إلا المحتوى والصور اللي تنشرها اللوحة
export default {
  async fetch(req, env) {
    const p = new URL(req.url).pathname;
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
    try {
      if (p === '/data/site-data.js') {
        const r = await env.PANEL.fetch('https://panel/site-data');
        if (r.ok) return r;
      }
      if (p.startsWith('/data/images/')) return await env.PANEL.fetch('https://panel/site-images/' + p.slice(13));
    } catch (e) {
      console.error(e);
    }
    return env.ASSETS.fetch(req); // لو اللوحة ما ردت، يبقى الموقع يفتح بمحتواه الأصلي
  },
};
