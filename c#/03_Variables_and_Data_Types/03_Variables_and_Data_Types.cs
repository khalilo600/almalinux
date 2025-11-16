// This script demonstrates variables and data types in C#.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        // String
        string aString = "Hello, World!";
        Console.WriteLine($"This is a string: {aString}");

        // Integer
        int anInteger = 10;
        Console.WriteLine($"This is an integer: {anInteger}");

        // Float (single-precision floating point)
        float aFloat = 3.14f;
        Console.WriteLine($"This is a float: {aFloat}");

        // Double (double-precision floating point)
        double aDouble = 3.14159;
        Console.WriteLine($"This is a double: {aDouble}");

        // Boolean
        bool aBoolean = true;
        Console.WriteLine($"This is a boolean: {aBoolean}");

        // Character
        char aChar = 'A';
        Console.WriteLine($"This is a char: {aChar}");
    }
}