# 01: Introduction to MySQL

## What is MySQL?

MySQL is an open-source relational database management system (RDBMS). It is a popular choice for use in web applications and is a central component of the LAMP (Linux, Apache, MySQL, PHP) software stack.

## Why Use MySQL?

- **Open Source:** MySQL is free and open-source.
- **Scalability and Flexibility:** MySQL can handle a wide range of applications, from small personal projects to large, scalable websites.
- **Security:** MySQL includes features for ensuring the security of your data.
- **Performance:** MySQL is known for its performance and reliability.

## Basic SQL Commands

SQL (Structured Query Language) is used to interact with a MySQL database. Here are some basic commands:

- **SELECT:** Used to query the database and retrieve data.
  ```sql
  SELECT * FROM customers;
  ```
- **INSERT:** Used to insert new records into a table.
  ```sql
  INSERT INTO customers (name, email) VALUES ('John Doe', 'john.doe@example.com');
  ```
- **UPDATE:** Used to modify existing records in a table.
  ```sql
  UPDATE customers SET email = 'new.email@example.com' WHERE name = 'John Doe';
  ```
- **DELETE:** Used to delete records from a table.
  ```sql
  DELETE FROM customers WHERE name = 'John Doe';
  ```

## Interacting with MySQL

You can interact with a MySQL database using the `mysql` command-line client or through various graphical user interface (GUI) tools like MySQL Workbench, phpMyAdmin, and DBeaver.
