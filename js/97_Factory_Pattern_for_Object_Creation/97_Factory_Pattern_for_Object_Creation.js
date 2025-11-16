// This script demonstrates the Factory design pattern.

class Dog {
  speak() {
    return "Woof!";
  }
}

class Cat {
  speak() {
    return "Meow!";
  }
}

function getAnimal(animalType) {
  if (animalType === "dog") {
    return new Dog();
  } else if (animalType === "cat") {
    return new Cat();
  }
}

const dog = getAnimal("dog");
console.log(dog.speak());