// This script demonstrates the foreach loop in C#.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        // Looping through a List
        List<string> fruits = new List<string> { "apple", "banana", "cherry" };
        Console.WriteLine("--- Looping through a List ---");
        foreach (string fruit in fruits)
        {
            Console.WriteLine(fruit);
        }

        // Looping through an array
        Console.WriteLine("\n--- Looping through an array ---");
        int[] numbers = { 1, 2, 3, 4, 5 };
        foreach (int number in numbers)
        {
            Console.WriteLine(number);
        }

        // Looping through a Dictionary
        Console.WriteLine("\n--- Looping through a Dictionary ---");
        Dictionary<string, int> ages = new Dictionary<string, int> { { "Alice", 30 }, { "Bob", 25 } };
        foreach (var entry in ages)
        {
            Console.WriteLine($"{entry.Key}: {entry.Value}");
        }
    }
}