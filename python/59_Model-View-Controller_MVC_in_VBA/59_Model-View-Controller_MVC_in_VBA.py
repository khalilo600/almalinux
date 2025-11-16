# This script demonstrates a simple implementation of the MVC pattern.

class Model:
    def __init__(self):
        self.data = "Initial data"

class View:
    def render(self, data):
        print(f"View displaying: {data}")

class Controller:
    def __init__(self, model, view):
        self.model = model
        self.view = view

    def update_data(self, new_data):
        self.model.data = new_data
        self.view.render(self.model.data)

model = Model()
view = View()
controller = Controller(model, view)

controller.update_data("New data")
