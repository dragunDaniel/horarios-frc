import http from 'http';

const req = http.request({
  hostname: 'localhost',
  port: 3000,
  path: '/api/subjects',
  method: 'GET',
  headers: {
    'Cookie': 'session_token=jwt_placeholder_id_1'
  }
}, res => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(res.statusCode, body.substring(0, 500)));
});
req.on('error', console.error);
req.end();
