// This script demonstrates methods (functions) in C#.

using System;

public class Program
{
    // A simple method
    public static void Greet()
    {
        Console.WriteLine("Hello from a method!");
    }

    // A method with parameters
    public static void GreetPerson(string name)
    {
        Console.WriteLine($"Hello, {name}!");
    }

    // A method with a return value
    public static int Add(int a, int b)
    {
        return a + b;
    }

    public static void Main(string[] args)
    {
        // Calling the methods
        Greet();
        GreetPerson("Alice");

        int result = Add(5, 3);
        Console.WriteLine($"The sum is: {result}");
    }
}