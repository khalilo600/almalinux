// This script demonstrates reflection in C#.

using System;
using System.Reflection;

public class MyClass
{
    public int MyProperty { get; set; }
    public void MyMethod() { }
}

public class Program
{
    public static void Main(string[] args)
    {
        Type type = typeof(MyClass);

        Console.WriteLine($"Class Name: {type.Name}");

        PropertyInfo property = type.GetProperty("MyProperty");
        Console.WriteLine($"Property Name: {property.Name}, Type: {property.PropertyType}");

        MethodInfo method = type.GetMethod("MyMethod");
        Console.WriteLine($"Method Name: {method.Name}");
    }
}