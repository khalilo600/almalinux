// This script demonstrates generating a simple table of contents from a list of topics.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        List<string> topics = new List<string>
        {
            "Introduction",
            "Getting Started",
            "Advanced Topics"
        };

        Console.WriteLine("## Table of Contents");
        for (int i = 0; i < topics.Count; i++)
        {
            Console.WriteLine($"{i + 1}. {topics[i]}");
        }
    }
}