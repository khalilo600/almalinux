// This script demonstrates applying conditional logic to data.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        List<int> data = new List<int> { 10, -5, 20, -15, 30 };

        foreach (int number in data)
        {
            if (number < 0)
            {
                Console.WriteLine($"{number} is negative");
            }
            else
            {
                Console.WriteLine($"{number} is positive");
            }
        }
    }
}