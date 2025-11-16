// This script demonstrates a simple implementation of the MVC pattern.

class Model {
  constructor() {
    this.data = "Initial data";
  }
}

class View {
  render(data) {
    console.log(`View displaying: ${data}`);
  }
}

class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  updateData(newData) {
    this.model.data = newData;
    this.view.render(this.model.data);
  }
}

const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.updateData("New data");