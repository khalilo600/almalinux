// This script demonstrates advanced data structures like Stack and Queue.

using System;
using System.Collections.Generic;

public class Program
{
    public static void Main(string[] args)
    {
        // Stack (LIFO - Last In, First Out)
        Stack<string> myStack = new Stack<string>();
        myStack.Push("First");
        myStack.Push("Second");
        Console.WriteLine($"Pop from stack: {myStack.Pop()}"); // Second

        // Queue (FIFO - First In, First Out)
        Queue<string> myQueue = new Queue<string>();
        myQueue.Enqueue("First");
        myQueue.Enqueue("Second");
        Console.WriteLine($"Dequeue from queue: {myQueue.Dequeue()}"); // First
    }
}