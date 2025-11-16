// This script demonstrates console output and input in C#.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        // Output to console
        Console.WriteLine("This is an output message.");

        // Input from console
        Console.Write("Please enter your name: ");
        string name = Console.ReadLine();
        Console.WriteLine($"Hello, {name}!");

        // Getting numerical input
        Console.Write("Please enter your age: ");
        string ageString = Console.ReadLine();
        int age = Convert.ToInt32(ageString);
        Console.WriteLine($"You will be {age + 1} on your next birthday.");
    }
}