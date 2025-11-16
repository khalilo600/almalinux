# This script demonstrates Abstract Base Classes (ABCs) in Python.
from abc import ABC, abstractmethod

class MyInterface(ABC):
    @abstractmethod
    def my_method(self):
        pass

class MyClass(MyInterface):
    def my_method(self):
        print("MyClass implementing my_method")

my_object = MyClass()
my_object.my_method()
