// This script demonstrates user-defined methods in C#.

using System;

public class Program
{
    // A UDF to calculate the area of a rectangle
    /// <summary>
    /// Calculates the area of a rectangle.
    /// </summary>
    /// <param name="width">The width of the rectangle.</param>
    /// <param name="height">The height of the rectangle.</param>
    /// <returns>The area of the rectangle.</returns>
    public static int CalculateRectangleArea(int width, int height)
    {
        return width * height;
    }

    // A UDF with an optional parameter
    public static void Greet(string name, string greeting = "Hello")
    {
        Console.WriteLine($"{greeting}, {name}!");
    }

    public static void Main(string[] args)
    {
        int area = CalculateRectangleArea(10, 5);
        Console.WriteLine($"The area of the rectangle is: {area}");

        Greet("Alice");
        Greet("Bob", "Good morning");
    }
}