const { SignJWT, jwtVerify } = require('jose');

const secret = new TextEncoder().encode(
  'this-is-a-very-secure-secret-key-with-at-least-32-chars-minimum'
);

async function test() {
  const token = await new SignJWT({
    userId: 'test-id',
    email: 'test@example.com',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(secret);

  console.log('Generated token:', token);

  try {
    const verified = await jwtVerify(token, secret);
    console.log('Token verified successfully:', verified.payload);
  } catch (error) {
    console.error('Token verification failed:', error.message);
  }
}

test();
