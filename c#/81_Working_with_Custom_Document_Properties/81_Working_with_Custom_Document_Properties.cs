// This script demonstrates creating and using custom attributes in C#.

using System;

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Property)]
public class CustomDescriptionAttribute : Attribute
{
    public string Description { get; }

    public CustomDescriptionAttribute(string description)
    {
        Description = description;
    }
}

[CustomDescription("This is a sample class.")]
public class MySampleClass
{
    [CustomDescription("This is a sample property.")]
    public string MyProperty { get; set; }
}

public class Program
{
    public static void Main(string[] args)
    {
        // Retrieve custom attribute from class
        CustomDescriptionAttribute classAttr = (CustomDescriptionAttribute)Attribute.GetCustomAttribute(typeof(MySampleClass), typeof(CustomDescriptionAttribute));
        if (classAttr != null)
        {
            Console.WriteLine($"Class Description: {classAttr.Description}");
        }

        // Retrieve custom attribute from property
        CustomDescriptionAttribute propAttr = (CustomDescriptionAttribute)Attribute.GetCustomAttribute(typeof(MySampleClass).GetProperty("MyProperty"), typeof(CustomDescriptionAttribute));
        if (propAttr != null)
        {
            Console.WriteLine($"Property Description: {propAttr.Description}");
        }
    }
}