const fetch = require("node-fetch"); 
const API_KEY = "DJ2K91BFZIFQCEZXUEKWMPM5ZPA34JNB89"; 

async function getLatestBlockNumber() {
  try {
    const response = await fetch(
      `https://api.etherscan.io/api?module=proxy&action=eth_blockNumber&apikey=${API_KEY}`
    );
    const data = await response.json();
    if (data.status === "0" || data.result === null) {
      throw new Error(`Invalid API key or API error: ${data.message || "Unknown error"}`);
    }
    return parseInt(data.result, 16); // 16 to 2
  } catch (error) {
    console.error("Error fetching latest block number:", error.message);
    return null;
  }
}

async function getBlockByNumber(blockNumber) {
  try {
    const blockHex = "0x" + blockNumber.toString(16);
    const response = await fetch(
      `https://api.etherscan.io/api?module=proxy&action=eth_getBlockByNumber&tag=${blockHex}&boolean=true&apikey=${API_KEY}`
    );
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    if (!data.result) throw new Error("Block not found");
    return data.result;
  } catch (error) {
    console.error(`Error fetching block ${blockNumber}:`, error.message);
    return undefined;
  }
}

async function main() {
  const latestBlockNumber = await getLatestBlockNumber();
  if (!latestBlockNumber) return;

  console.log("Latest Ethereum Block Number:", latestBlockNumber);

  const latestBlock = await getBlockByNumber(latestBlockNumber);
  if (!latestBlock) return;

  const timestamp = parseInt(latestBlock.timestamp, 16);
  const date = new Date(timestamp * 1000);

  console.log("Block Number:", parseInt(latestBlock.number, 16));
  console.log("Timestamp:", date.toString());
  console.log("Transactions Count:", latestBlock.transactions.length);
  console.log("Block Hash:", latestBlock.hash);
  console.log("Previous Block Hash:", latestBlock.parentHash);

  let totalTx = 0;
  let count = 0;
  for (let i = 0; i < 5; i++) {
    const block = await getBlockByNumber(latestBlockNumber - i);
    if (block && block.transactions) {
      totalTx += block.transactions.length;
      count++;
    }
  }
  const avgTx = totalTx / count;
  console.log("Average transactions over last 5 blocks:", avgTx.toFixed(2));
}

main();
