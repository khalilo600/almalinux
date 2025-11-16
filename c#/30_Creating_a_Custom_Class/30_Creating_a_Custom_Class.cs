// This script demonstrates creating a custom class with properties and methods.

using System;

public class Dog
{
    public string Name { get; set; }

    public Dog(string name)
    {
        Name = name;
    }

    public void Bark()
    {
        Console.WriteLine($"{Name} says Woof!");
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        Dog myDog = new Dog("Buddy");
        myDog.Bark();
    }
}