# 69: OOP Principles in VBA

**Object-Oriented Programming (OOP)** is a programming paradigm based on the concept of "objects". While VBA is not a fully object-oriented language like C# or Java (most notably, it lacks class inheritance), you can still apply the core principles of OOP to write vastly better, more organized, and more maintainable code.

The four main pillars of OOP are Encapsulation, Abstraction, Inheritance, and Polymorphism.

## 1. Encapsulation

-   **Concept:** Bundling data (properties) and the methods that operate on that data (behaviors) into a single object. The object hides its internal complexity and state from the outside world.
-   **How in VBA:** This is the primary purpose of a **Class Module**. You create `Private` member variables to hold the data and expose `Public Property` procedures (`Get`/`Let`) and `Public` methods (`Sub`/`Function`) to interact with that data. The code outside the class doesn't need to know *how* the data is stored or calculated, only how to ask the object for it.

**Example:** A `CCustomer` class encapsulates the customer's data. A `Form` doesn't change the customer's name directly; it tells the `CCustomer` object to change its own name: `cust.FirstName = "John"`.

## 2. Abstraction

-   **Concept:** Hiding complex implementation details and showing only the essential features of an object. It's an extension of encapsulation.
-   **How in VBA:** A well-designed object provides a simple interface to a complex process. For example, you might have a `CReportGenerator` class. It could have a single public method: `.GenerateSalesReport(ForMonth As Date)`. The calling code doesn't need to know the 20 steps involved in creating the report (running queries, creating charts, saving as PDF). It just needs to know it can call one simple method. The complexity is abstracted away.

## 3. Inheritance (Simulated)

-   **Concept:** The ability of a new class to derive properties and methods from an existing class. A `Car` class could inherit from a `Vehicle` class.
-   **How in VBA:** VBA does **not** support classical inheritance. You cannot have one class inherit from another. However, you can simulate it to a degree:
    -   **Interfaces:** You can have multiple classes `Implement` the same interface, which ensures they share a common set of methods (see Polymorphism).
    -   **Composition:** You can include an object of one class as a private member of another class. For example, a `CCar` class could have a private `m_Engine As CEngine` object and expose the engine's methods through its own public methods.

## 4. Polymorphism

-   **Concept:** The ability to present the same interface for differing underlying forms. It means "many forms." It allows you to write a single piece of code that can work with objects of different classes.
-   **How in VBA:** This is achieved by using the **`Implements`** keyword with an **Interface** class (see Topic 43).

**Example Recap:**
1.  You define an `INotifier` interface with a `.SendNotification` method.
2.  You create `CEmailNotifier` and `CLogNotifier` classes that both `Implements INotifier`.
3.  You write a `Public Sub ProcessData(ByVal notifier As INotifier)`.
4.  This `ProcessData` sub can now accept *either* a `CEmailNotifier` object or a `CLogNotifier` object. It doesn't care which one it gets, because it knows that whatever object it receives is guaranteed to have a `.SendNotification` method. This is polymorphism in action.

By applying these principles, especially Encapsulation and Polymorphism, you can move from writing simple procedural macros to building complex, robust, and scalable applications in Access.
