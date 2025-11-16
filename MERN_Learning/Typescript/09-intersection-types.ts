interface Colorful {
  color: string;
}

interface Printable {
  print(): void;
}

class Car implements Colorful, Printable {
  constructor(public color: string) {}
  print() {
    console.log("Color: " + this.color);
  }
}

let myCar = new Car("red");
myCar.print();