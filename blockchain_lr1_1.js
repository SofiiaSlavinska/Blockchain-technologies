const crypto = require("crypto"); //+node (+SHA-256)

class Block {
  constructor(index, timestamp, data, previousHash = "") {  //1. Створити клас Block
    this.index = index;           
    this.timestamp = timestamp;   
    this.data = data;            
    this.previousHash = previousHash; 
    this.nonce = 0;               //число, що використовується один раз
    this.hash = this.calculateHash(); 
  }
  calculateHash() {     //2. Функція calculateHash() Хешується конкатенація: index + timestamp + data + previousHash + nonce.
    return crypto
      .createHash("sha256")
      .update(
        this.index +
          this.timestamp +
          JSON.stringify(this.data) +
          this.previousHash +
          this.nonce
      )
      .digest("hex"); //16 format
  }

  mineBlock(difficulty) {    //Функція mineBlock(difficulty)
    const prefix = "0".repeat(difficulty);  
    console.time(`Block #${this.index}, time`);
    while (!this.hash.startsWith(prefix)) {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    console.timeEnd(`Block #${this.index}, time`);
    console.log(`Hash: ${this.hash}`);
    console.log(`Sum of nonce: ${this.nonce}`);
  }
}

class Blockchain {            //Клас Blockchain
  constructor(difficulty) {
    this.chain = [this.createGenesisBlock()]; 
    this.difficulty = difficulty;            
  }
  createGenesisBlock() {
    return new Block(0, Date.now().toString(), "Genesis Block", "0"); 
  }
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }
  addBlock(data) { 
    const newBlock = new Block(
      this.chain.length,
      Date.now().toString(),
      data,
      this.getLatestBlock().hash
    );
    newBlock.mineBlock(this.difficulty);
    this.chain.push(newBlock);
  }
  isChainValid() { 
    const prefix = "0".repeat(this.difficulty);
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.previousHash !== previous.hash) return false;
      if (current.hash !== current.calculateHash()) return false;
      if (!current.hash.startsWith(prefix)) return false;
    }
    return true;
  }
}

let demoChain = new Blockchain(3); //5. Демонстрація

demoChain.addBlock({ amount: 10 });
demoChain.addBlock({ amount: 20 });
demoChain.addBlock({ msg: "Text" });
console.log("Is Chain Valid? ", demoChain.isChainValid()); //true
demoChain.chain[1].data = "Hacked!";
console.log("Is Chain Valid", demoChain.isChainValid()); //false


class BlockAlt extends Block {   //6. Альтернативний майнер
  mineBlockAlt() {
    console.time(`Alternative Block #${this.index}, time`);
    while (this.hash[2] !== "3") {
      this.nonce++;
      this.hash = this.calculateHash();
    }
    console.timeEnd(`Alternative Block #${this.index}, time`);
    console.log(`Hash: ${this.hash}`);
    console.log(`Sum of nonce: ${this.nonce}`);
  }
}

let altBlock = new BlockAlt(4, Date.now().toString(), { test: "alt" }, "0"); //alt mining work
altBlock.mineBlockAlt();
