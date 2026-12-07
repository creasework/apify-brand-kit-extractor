'use strict';
const { Actor } = require('apify');
const BASE = 'https://shotmint.creasework.com';

Actor.main(async () => {
  const input = (await Actor.getInput()) || {};
  const list = Array.isArray(input.domains) && input.domains.length ? input.domains : ['example.com'];
  let apiKey = (input.shotmintApiKey && String(input.shotmintApiKey).trim()) || process.env.SHOTMINT_API_KEY;
  if (!apiKey) {
    const kr = await fetch(`${BASE}/v1/keys/free`, { method: 'POST' });
    const kj = await kr.json();
    if (!kr.ok || !kj.key) throw new Error('Could not obtain Shotmint API key');
    apiKey = kj.key;
  }

  for (const rawTarget of list) {
    const target = String(rawTarget || '').trim();
    if (!target) continue;
    const body = target.includes('@') ? { email: target } : { domain: target };
    const res = await fetch(`${BASE}/v1/brand`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(`Brand extract failed for ${target} (HTTP ${res.status}): ${data.error || JSON.stringify(data).slice(0, 200)}`);
    const logoUrl = (Array.isArray(data.logos) && data.logos[0] && (data.logos[0].url || data.logos[0].src)) || data.logo || data.favicon || null;
    await Actor.pushData({
      domain: data.domain || target,
      name: data.name || data.title || null,
      logo: logoUrl,
      colors: Array.isArray(data.colors) ? data.colors : [],
      fonts: Array.isArray(data.fonts) ? data.fonts : [],
      socials: data.socials || {},
      raw: data,
    });
  }
});
