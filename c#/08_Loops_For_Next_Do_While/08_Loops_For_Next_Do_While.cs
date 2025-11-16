// This script demonstrates loops in C#.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        // for loop
        Console.WriteLine("--- for loop ---");
        for (int i = 0; i < 5; i++)
        {
            Console.WriteLine($"Iteration {i}");
        }

        // foreach loop
        Console.WriteLine("\n--- foreach loop ---");
        List<string> fruits = new List<string> { "apple", "banana", "cherry" };
        foreach (string fruit in fruits)
        {
            Console.WriteLine(fruit);
        }

        // while loop
        Console.WriteLine("\n--- while loop ---");
        int count = 0;
        while (count < 5)
        {
            Console.WriteLine($"Count is {count}");
            count++;
        }

        // do-while loop
        Console.WriteLine("\n--- do-while loop ---");
        int doWhileCount = 0;
        do
        {
            Console.WriteLine($"Do-While Count is {doWhileCount}");
            doWhileCount++;
        } while (doWhileCount < 3);
    }
}