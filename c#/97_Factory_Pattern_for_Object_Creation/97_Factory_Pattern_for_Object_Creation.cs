// This script demonstrates the Factory design pattern.

using System;

public interface IAnimal
{
    string Speak();
}

public class Dog : IAnimal
{
    public string Speak()
    {
        return "Woof!";
    }
}

public class Cat : IAnimal
{
    public string Speak()
    {
        return "Meow!";
    }
}

public class AnimalFactory
{
    public static IAnimal GetAnimal(string animalType)
    {
        if (animalType == "dog")
        {
            return new Dog();
        }
        else if (animalType == "cat")
        {
            return new Cat();
        }
        else
        {
            throw new ArgumentException("Invalid animal type.");
        }
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        IAnimal dog = AnimalFactory.GetAnimal("dog");
        Console.WriteLine(dog.Speak());

        IAnimal cat = AnimalFactory.GetAnimal("cat");
        Console.WriteLine(cat.Speak());
    }
}