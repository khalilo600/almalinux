// This script demonstrates finding the last element in an array or list.

using System;
using System.Collections.Generic;
using System.Linq; // For Last() method

public class Program
{
    public static void Main(string[] args)
    {
        int[] data = { 10, 20, 30, 40, 50, 60 };

        // Using Length property for arrays
        int numberOfElements = data.Length;
        Console.WriteLine($"The array has {numberOfElements} elements.");

        int lastElement = data[data.Length - 1];
        Console.WriteLine($"The last element (array) is: {lastElement}");

        // Using Last() method for Lists (requires System.Linq)
        List<string> names = new List<string> { "Alice", "Bob", "Charlie" };
        string lastPerson = names.Last();
        Console.WriteLine($"The last person (list) is: {lastPerson}");
    }
}