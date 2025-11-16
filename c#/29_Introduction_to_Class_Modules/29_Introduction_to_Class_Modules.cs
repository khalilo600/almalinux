// This script provides an introduction to classes in C#.

using System;

public class MyClass
{
    public int X { get; set; } = 5;
}

public class Program
{
    public static void Main(string[] args)
    {
        MyClass myObject = new MyClass();
        Console.WriteLine(myObject.X);
    }
}