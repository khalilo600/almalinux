// This script demonstrates debugging in C# using the Visual Studio Debugger.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        int x = 5;
        int y = 10;
        int sum = AddNumbers(x, y); // Set a breakpoint here in Visual Studio
        Console.WriteLine($"The sum is: {sum}");
    }

    public static int AddNumbers(int a, int b)
    {
        return a + b;
    }
}