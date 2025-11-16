// This script provides an introduction to XML processing in C#.

using System;
using System.Xml;

public class Program
{
    public static void Main(string[] args)
    {
        XmlDocument doc = new XmlDocument();
        doc.LoadXml("<data><item>Value</item></data>");

        Console.WriteLine($"XML content: {doc.OuterXml}");
    }
}