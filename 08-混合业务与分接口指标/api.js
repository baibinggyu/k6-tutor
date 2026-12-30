import http from 'k6/http';

export const base = (__ENV.BASE_URL || 'http://127.0.0.1:8080');
export const strict = { checks: ['rate==1'], http_req_failed: ['rate==0'] };

export function login(user) {
  return http.post(base + '/session', null, {
    headers: { 'X-Demo-User': user },
  }).json('token');
}

export function create(quantity, expected, token, key) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (key) headers['Idempotency-Key'] = key;
  return http.post(base + (token ? '/private' : '') + '/orders',
    JSON.stringify({ productId: 'book', quantity }),
    { headers, responseCallback: http.expectedStatuses(expected) });
}

export function read(id, token, expected) {
  return http.get(base + '/private/orders/' + id, {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
    tags: { name: 'GET /private/orders/:id' },
    responseCallback: http.expectedStatuses(expected),
  });
}
