# 01: Introduction to Java

## What is Java?

Java is a high-level, class-based, object-oriented programming language that is designed to have as few implementation dependencies as possible.

## Why Use Java?

- **Platform Independent:** Java's "write once, run anywhere" (WORA) principle means that compiled Java code can run on all platforms that support Java without the need for recompilation.
- **Object-Oriented:** Java is a purely object-oriented language, which helps in building modular and reusable code.
- **Robust and Secure:** Java has features that make it robust, such as garbage collection and exception handling. It also has a strong security model.
- **Large Ecosystem:** Java has a rich API, powerful development tools, and a large community.

## Basic Java Syntax

Java programs are organized into classes. Here is a simple "Hello, World!" example:

```java
// This is a comment
public class HelloWorld {
    public static void main(String[] args) {
        String message = "Hello, World!";
        System.out.println(message);
    }
}
```

## Compiling and Running a Java Program

To compile and run a Java program, you use the Java Development Kit (JDK):

1.  **Compile:** `javac HelloWorld.java`
2.  **Run:** `java HelloWorld`
