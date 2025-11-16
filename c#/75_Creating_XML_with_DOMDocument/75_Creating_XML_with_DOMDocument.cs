// This script demonstrates creating XML using XmlDocument.

using System;
using System.Xml;

public class Program
{
    public static void Main(string[] args)
    {
        XmlDocument doc = new XmlDocument();
        XmlDeclaration xmlDeclaration = doc.CreateXmlDeclaration("1.0", "UTF-8", null);
        doc.AppendChild(xmlDeclaration);

        XmlElement root = doc.CreateElement("people");
        doc.AppendChild(root);

        XmlElement person1 = doc.CreateElement("person");
        person1.SetAttribute("id", "1");
        XmlElement name1 = doc.CreateElement("name");
name1.InnerText = "Alice";
        person1.AppendChild(name1);
        root.AppendChild(person1);

        doc.Save("people.xml");
        Console.WriteLine("people.xml created.");
    }
}