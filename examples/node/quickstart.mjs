// Freelvy API quickstart (Node 18+, no dependency). Use a test key first (flv_test_...).
const API = 'https://app.freelvy.com/api/v1';
const KEY = process.env.FREELVY_API_KEY;
if (!KEY) throw new Error('Set FREELVY_API_KEY (Settings > API and connections)');

async function call(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', ...(method === 'POST' ? { 'Idempotency-Key': crypto.randomUUID() } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  console.log(`${method} ${path} -> ${res.status}, cost ${res.headers.get('freelvy-credits-spent')} credits, balance ${res.headers.get('freelvy-credits-balance') ?? 'n/a'}`);
  if (!res.ok) throw new Error(`${data.error?.code}: ${data.error?.message}`);
  return data;
}

const account = await call('GET', '/account');
console.log('balance', account.balance);

const { job } = await call('POST', '/lists', { source: 'googleMaps', name: 'Plumbers in Lyon', count: 20, filters: { query: 'plumber', location: 'Lyon, France' } });
let current = job;
while (current.status === 'queued' || current.status === 'running') {
  await new Promise((r) => setTimeout(r, 3000));
  const r = await call("GET", `/jobs/${job.id}`);
  current = r.job ?? r;
}
console.log(current.status, current.result?.table ?? current.error);
