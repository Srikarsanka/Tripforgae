const crypto = require('crypto');

// Generate a 256-bit (32-byte) random secret key
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log('--- JWT_SECRET ---');
console.log(jwtSecret);
console.log('------------------\n');

// Generate another distinct key for your refresh tokens
const jwtRefreshSecret = crypto.randomBytes(32).toString('hex');
console.log('--- JWT_REFRESH_SECRET ---');
console.log(jwtRefreshSecret);
console.log('--------------------------');
