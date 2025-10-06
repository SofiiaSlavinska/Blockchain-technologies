const crypto = require('crypto');

const BASE = "slavinska_sofiia";
const hashprefix = 1; //shall be 1-5

function sha256Hex(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

const prefixes = {};
let nonce = 0;
let found = false;

while (!found) {
  const candidate = BASE + nonce;
  const hash = sha256Hex(candidate);
  const prefix = hash.slice(0, hashprefix);
  if (prefixes[prefix] && prefixes[prefix] !== candidate) {
    console.log("Number of attempts:", nonce + 1);
    console.log("First row:", prefixes[prefix]);
    console.log("Hash of first row:", sha256Hex(prefixes[prefix]));
    console.log("Second row:", candidate);
    console.log("Hash of second row:", hash);
    found = true;
  } else {
    prefixes[prefix] = candidate;
  }
  nonce++;
}
