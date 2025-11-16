// This script demonstrates interfaces in C#.

using System;

public interface IMyInterface
{
    void MyMethod();
}

public class MyClass : IMyInterface
{
    public void MyMethod()
    {
        Console.WriteLine("MyClass implementing MyMethod");
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        IMyInterface obj = new MyClass();
        obj.MyMethod();
    }
}