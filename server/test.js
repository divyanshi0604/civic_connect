const http = require('http');

function testEndpoint(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function testAPI() {
  try {
    console.log('Testing root endpoint...');
    const rootResult = await testEndpoint('/');
    console.log('Root endpoint response:', rootResult);

    console.log('\nTesting complaints endpoint...');
    const complaintsResult = await testEndpoint('/api/complaints');
    console.log('Complaints endpoint response:', complaintsResult);

    console.log('\nTesting register endpoint...');
    const registerResult = await testEndpoint('/api/register', 'POST', {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('Register endpoint response:', registerResult);

  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testAPI();