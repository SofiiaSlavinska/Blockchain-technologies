const crypto = require('crypto');

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
});

const message = "Message";
const changedMessage = message + "change";
 
function signMessage(msg, format) {  //signing
  const sign = crypto.createSign('sha256');
  sign.update(msg);
  sign.end();
  return sign.sign(privateKey, format);
}

const signatureBase64 = signMessage(message, 'base64');
const signatureHex    = signMessage(message, 'hex');

function verifySignature(msg) {    //to call for checking  on console
  const verify = crypto.createVerify('sha256');
  verify.update(msg);
  verify.end();
  return verify.verify(publicKey, signatureBase64, 'base64');
}

const pubPem = publicKey.export({ type: 'pkcs1', format: 'pem' }); //formatting for usage
const first10 = pubPem.slice(0, 50); //first 50 symbols

console.log("Public key (first 50 symbols):", first10);
console.log("\nSignature (hex):", signatureHex);
console.log("Signature (base64):", signatureBase64);
console.log("\nIs this message correct?:", verifySignature(message) ? "Yes" : "No");
console.log("Is this message correct?:", verifySignature(changedMessage) ? "Yes" : "No");

