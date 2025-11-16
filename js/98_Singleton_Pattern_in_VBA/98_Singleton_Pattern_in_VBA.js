// This script demonstrates the Singleton design pattern.

class Singleton {
  constructor() {
    if (!Singleton.instance) {
      Singleton.instance = this;
    }
    return Singleton.instance;
  }
}

const s1 = new Singleton();
const s2 = new Singleton();

console.log(`s1 === s2: ${s1 === s2}`);