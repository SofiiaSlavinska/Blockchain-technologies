const crypto = require('crypto');

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const LENGTH = 16;

function randomString(len = LENGTH) {
  const bytes = crypto.randomBytes(len);
  let s = '';
  for (let i = 0; i < len; i++) {
    s += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return s;
}

function mutateOneChar(str) {
  const pos = Math.floor(Math.random() * str.length);
  const current = str[pos];

  let replacement;
  do {
    replacement = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  } 
  while (replacement === current);
  return str.slice(0, pos) + replacement + str.slice(pos + 1);
}

function sha256Hex(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

function main() {
  const original = randomString();
  const mutated = mutateOneChar(original);

  const hashOriginal = sha256Hex(original);
  const hashMutated = sha256Hex(mutated);

  console.log('Original string: ', original);
  console.log('Mutated string:  ', mutated);
  console.log('SHA-256 (original):', hashOriginal);
  console.log('SHA-256 (mutated) :', hashMutated);
  console.log('We can observe "lavina effect" - small change in source leads to big change in outcome. It is a quarantee of security and data integrity');
}
main();
