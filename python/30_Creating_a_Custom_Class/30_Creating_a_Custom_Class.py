# This script demonstrates creating a custom class with methods.

class Dog:
  """A class representing a dog."""

  def __init__(self, name):
    self.name = name

  def bark(self):
    print(f"{self.name} says Woof!")

# Create a Dog object
my_dog = Dog("Buddy")
my_dog.bark()
