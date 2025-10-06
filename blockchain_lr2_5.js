const crypto = require('crypto');

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
});

const document = {
  id: 101,
  content: "Original message",
};

const documentString = JSON.stringify(document);  //formatting to be able to sign

const signer = crypto.createSign('SHA256');
signer.update(documentString);
signer.end();
const signature = signer.sign(privateKey, 'base64');

const pubPem = publicKey.export({ type: 'pkcs1', format: 'pem' });

function verifyDocument(docString, signatureToCheck, pubKey) {
  const verifier = crypto.createVerify('SHA256');
  verifier.update(docString);
  verifier.end();
  return verifier.verify(pubKey, signatureToCheck, 'base64');
}

const validMessage = verifyDocument(documentString, signature, pubPem); 
console.log("Is it valid?:", validMessage ? "Yes" : "No"); //valid

const changedDocumentString = JSON.stringify({
  id: 101,
  content: "Changed message",
});
const anotherMessage = verifyDocument(changedDocumentString, signature, pubPem);
console.log("Is it valid?:", anotherMessage ? "Yes" : "No"); //another message

const fakeSignature = crypto.createSign('SHA256')
  .update("data for another sign")
  .sign(privateKey, 'base64');
const anotherSignature = verifyDocument(documentString, fakeSignature, pubPem);
console.log("Is it valid?:", anotherSignature ? "Yes" : "No"); //another signature
