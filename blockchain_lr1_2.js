const crypto = require("crypto"); 

class Validator { //1. Створити клас Validator
  constructor(name, stake) {
    this.name = name;     
    this.stake = stake;   //(кількість монет у ставці
  }
}

class Block { //3. Створити клас Block,
  constructor(index, timestamp, data, previousHash, validator) {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.validator = validator; 
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return crypto
      .createHash("sha256")
      .update(
        this.index +
          this.timestamp +
          JSON.stringify(this.data) +
          this.previousHash +
          this.validator.name
      )
      .digest("hex");
  }
}

class Blockchain { //4. Створити клас Blockchain:
  constructor(validators) {
    this.chain = [this.createGenesisBlock()]; 
    this.validators = validators;           
  }

  createGenesisBlock() {
    return new Block(0, Date.now().toString(), "Genesis Block", "0", { name: "Genesis" });
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  chooseValidator() { //2. Алгоритм вибору валідатора:
    const totalStake = this.validators.reduce((sum, v) => sum + v.stake, 0); //обчислити сумарний stake усіх валідаторів
    let rand = Math.random() * totalStake; //випадковим числом вибрати позицію в діапазоні [0, totalStake)
    for (let v of this.validators) {
      rand -= v.stake;
      if (rand < 0) return v;
    }
    return this.validators[this.validators.length - 1]; //chosen
  }

  addBlock(data) {
    const validator = this.chooseValidator(); //by stake
    const newBlock = new Block(
      this.chain.length,
      Date.now().toString(),
      data,
      this.getLatestBlock().hash,
      validator
    );
    this.chain.push(newBlock);
    console.log(
      `Block #${newBlock.index} validated by ${validator.name} (stake = ${validator.stake})`
    );
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.previousHash !== previous.hash) return false;
      if (current.hash !== current.calculateHash()) return false;
    }
    return true;
  }
}
//5. Демонстрація:
const validators = [ 
  new Validator("A.B.", 10),
  new Validator("C.D.", 20),
  new Validator("E.F.", 5),
];
let posChain = new Blockchain(validators);
for (let i = 0; i < 5; i++) {
  posChain.addBlock({ amount: (i + 1) * 10 });
}
console.log("Is Chain Valid? ", posChain.isChainValid()); // true
posChain.chain[1].data = { amount: 9999 };
console.log("Is Chain Valid? ", posChain.isChainValid()); // false

let freq = {}; //50+
for (let v of validators) freq[v.name] = 0;

posChain = new Blockchain(validators); //reset
for (let i = 0; i < 50; i++) {
  const validator = posChain.chooseValidator();
  freq[validator.name]++;
  posChain.addBlock({ tx: i });
}
console.log("Validator win frequency over 50 blocks:");
for (let name in freq) {
  console.log(`${name}: ${freq[name]}`);
}
