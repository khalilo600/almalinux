# 10 Thinking in React: A Small App

This section walks through the thought process of building a searchable product data table using React. This will put the concepts from the previous lessons into practice.

## The Goal

We want to build an app that has:

*   A search bar to filter products.
*   A checkbox to show only products that are in stock.
*   A table displaying the filtered products, grouped by category.

## Step 1: Break The UI Into a Component Hierarchy

First, we'll draw boxes around every component and subcomponent in the mock and give them all names.

*   `FilterableProductTable` (orange): contains the entirety of the example
*   `SearchBar` (blue): receives all user input
*   `ProductTable` (green): displays and filters the data collection based on user input
*   `ProductCategoryRow` (turquoise): displays a heading for each category
*   `ProductRow` (red): displays a row for each product

## Step 2: Build a Static Version in React

Now that we have our component hierarchy, it's time to implement our app. It’s easiest to build a version that takes your data model and renders the UI but has no interactivity. It’s best to decouple these processes because building a static version requires a lot of typing and no thinking, and adding interactivity requires a lot of thinking and not a lot of typing.

To build a static version of your app that renders your data model, you’ll want to build components that reuse other components and pass data using props. Props are a way of passing data from parent to child.

## Step 3: Identify The Minimal (but complete) Representation of UI State

To make your UI interactive, you need to be able to trigger changes to your underlying data model. React achieves this with **state**.

To build your app correctly, you first need to think of the minimal set of mutable state that your application needs. The key here is DRY: *Don’t Repeat Yourself*. Figure out the absolute minimal representation of the state your application needs and compute everything else you need on-demand.

In our application, we have:

*   The original list of products
*   The search text the user has entered
*   The value of the checkbox
*   The filtered list of products

Let's go through each one and figure out which one is state. Ask three questions about each piece of data:

1.  Is it passed in from a parent via props? If so, it probably isn’t state.
2.  Does it remain unchanged over time? If so, it probably isn’t state.
3.  Can you compute it based on any other state or props in your component? If so, it isn’t state.

The original list of products is passed in as props, so it's not state. The filtered list of products can be computed from the original list, the search text, and the value of the checkbox, so it's not state.

The search text and the value of the checkbox seem to be state because they change over time and can't be computed from anything.

So, our state is:

*   The search text.
*   The value of the checkbox.

## Step 4: Identify Where Your State Should Live

Now we need to identify which component mutates, or “owns”, this state.

Remember: React is all about one-way data flow down the component hierarchy. It may not be immediately clear which component should own what state.

For each piece of state in your application:

*   Identify every component that renders something based on that state.
*   Find a common owner component (a single component above all the components that need the state in the hierarchy).
*   Either the common owner or another component higher up in the hierarchy should own the state.
*   If you can’t find a component where it makes sense to own the state, create a new component simply for holding the state and add it somewhere in the hierarchy above the common owner component.

In our app:

*   `ProductTable` needs to filter the product list based on the state.
*   `SearchBar` needs to display the search text and checkbox value (the state).

The common owner component is `FilterableProductTable`. So, the state should live in `FilterableProductTable`.

## Step 5: Add Inverse Data Flow

So far, we’ve built an app that renders correctly as a function of props and state flowing down the hierarchy. Now it’s time to support data flowing the other way: the form components deep in the hierarchy need to update the state in `FilterableProductTable`.

React makes this data flow explicit to help you understand how your program works, but it does require a little more typing than traditional two-way data binding.

If you try to type or check the box in the current version of the example, you’ll see that React ignores your input. This is intentional, as we’ve set the `value` of the `input` to be a function of the `state` passed in from `FilterableProductTable`.

We need to pass down a function from `FilterableProductTable` to `SearchBar` that will be called whenever the state should be updated. We can use `SearchBar`’s `onChange` events to be notified of it. The functions passed from `FilterableProductTable` will call `setState()`, and the app will be updated.
