const crypto = require("crypto");
const readline = require("readline");

function generateHash(algorithm, input) {
  return crypto.createHash(algorithm).update(input).digest("hex");
}
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Please write message: ", (input) => {

  console.time("SHA-256 time");
  const sha256Hash = generateHash("sha256", input);
  console.timeEnd("SHA-256 time");

  console.log("SHA-256:", sha256Hash);
  console.log("SHA-256 length:", sha256Hash.length, "symbols");

  console.time("SHA-3(256) time");
  const sha3Hash = generateHash("sha3-256", input);
  console.timeEnd("SHA-3(256) time");

  console.log("SHA-3(256):", sha3Hash);
  console.log("SHA-3 length:", sha3Hash.length, "symbols");

  rl.close();
});
