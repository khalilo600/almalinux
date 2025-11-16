// This script demonstrates a simple form of dependency injection.

class Service {
  serve() {
    console.log("Service is serving.");
  }
}

class Client {
  constructor(service) {
    this.service = service;
  }

  doSomething() {
    this.service.serve();
  }
}

const service = new Service();
const client = new Client(service);
client.doSomething();