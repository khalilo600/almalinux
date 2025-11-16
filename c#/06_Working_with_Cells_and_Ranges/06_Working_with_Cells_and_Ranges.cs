// This script demonstrates working with arrays in C#.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        int[] data = { 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 };

        // Accessing elements
        Console.WriteLine($"The first element is: {data[0]}");
        Console.WriteLine($"The third element is: {data[2]}");

        // Modifying elements
        data[1] = 25;
        Console.WriteLine($"The modified array is: {string.Join(", ", data)}");
    }
}