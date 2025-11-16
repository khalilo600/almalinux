// This script demonstrates parsing HTML with HtmlAgilityPack and XML with XmlDocument.
// You would need to install HtmlAgilityPack via NuGet.

using System;
using System.Xml;
// using HtmlAgilityPack; // Uncomment if HtmlAgilityPack is installed

public class Program
{
    public static void Main(string[] args)
    {
        // XML Parsing
        string xmlString = "<data><person><name>John</name></person></data>";
        XmlDocument xmlDoc = new XmlDocument();
        xmlDoc.LoadXml(xmlString);
        XmlNode nameNode = xmlDoc.SelectSingleNode("//name");
        Console.WriteLine($"XML Person Name: {nameNode.InnerText}");

        // HTML Parsing (requires HtmlAgilityPack)
        // string htmlString = "<html><body><p><b>Hello</b></p></body></html>";
        // HtmlDocument htmlDoc = new HtmlDocument();
        // htmlDoc.LoadHtml(htmlString);
        // HtmlNode bNode = htmlDoc.DocumentNode.SelectSingleNode("//b");
        // Console.WriteLine($"HTML Bold Text: {bNode.InnerText}");
    }
}