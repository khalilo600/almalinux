// This script demonstrates reading XML data using XmlDocument.

using System;
using System.Xml;

public class Program
{
    public static void Main(string[] args)
    {
        XmlDocument doc = new XmlDocument();
        doc.LoadXml("<books><book><title>Book 1</title></book><book><title>Book 2</title></book></books>");

        XmlNodeList titles = doc.SelectNodes("//title");
        foreach (XmlNode title in titles)
        {
            Console.WriteLine($"Book Title: {title.InnerText}");
        }
    }
}