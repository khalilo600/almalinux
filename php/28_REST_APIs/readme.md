# 28 REST APIs

REST stands for REpresentational State Transfer. It is an architectural style for designing networked applications. An API (Application Programming Interface) that adheres to the principles of REST is called a RESTful API.

REST APIs are commonly used to provide a way for different systems (like a web front-end and a mobile app) to communicate with a central server.

## Core Principles of REST

*   **Client-Server:** The client (e.g., a web browser or mobile app) is separate from the server (the backend that stores the data). They communicate over a network.
*   **Stateless:** Each request from a client to the server must contain all the information needed to understand and complete the request. The server does not store any client context between requests.
*   **Cacheable:** Responses from the server can be cached by the client to improve performance.
*   **Uniform Interface:** This is the fundamental principle of REST and includes several constraints:
    *   **Resource-Based:** Individual resources (e.g., a user, a product) are identified in requests using URIs (Uniform Resource Identifiers). For example, `/api/users/123` would identify a specific user.
    *   **Manipulation of Resources Through Representations:** The client has a representation of a resource (e.g., in JSON or XML format) and can use this representation to modify the resource on the server.
    *   **Self-descriptive Messages:** Each message includes enough information to describe how to process it.
    *   **Hypermedia as the Engine of Application State (HATEOAS):** Responses from the server should include links to other related resources, allowing the client to navigate the API.

## HTTP Verbs

RESTful APIs use standard HTTP methods (verbs) for actions:

*   `GET`: Retrieve a resource.
*   `POST`: Create a new resource.
*   `PUT` / `PATCH`: Update an existing resource.
*   `DELETE`: Delete a resource.

| Verb   | URI Example         | Action                  |
| :---   | :---                | :---                    |
| `GET`  | `/api/users`        | Get a list of all users.|
| `GET`  | `/api/users/123`    | Get a single user.      |
| `POST` | `/api/users`        | Create a new user.      |
| `PUT`  | `/api/users/123`    | Update a user.          |
| `DELETE`| `/api/users/123`   | Delete a user.          |

## HTTP Status Codes

REST APIs use standard HTTP status codes to indicate the outcome of a request.

*   `200 OK`: The request was successful.
*   `201 Created`: A new resource was successfully created.
*   `204 No Content`: The request was successful, but there is no content to return (e.g., after a successful DELETE request).
*   `400 Bad Request`: The request was invalid or cannot be otherwise served.
*   `401 Unauthorized`: Authentication is required and has failed or has not yet been provided.
*   `403 Forbidden`: The server understood the request, but is refusing to fulfill it.
*   `404 Not Found`: The requested resource could not be found.
*   `500 Internal Server Error`: A generic error message, given when an unexpected condition was encountered.

## Building a Simple API in PHP

Building a REST API in PHP involves:

1.  **Routing:** Parsing the request URI to determine which resource and action is being requested.
2.  **Handling HTTP Verbs:** Checking the `$_SERVER['REQUEST_METHOD']` to see if it's a GET, POST, PUT, or DELETE request.
3.  **Interacting with the Database:** Performing the appropriate CRUD operation.
4.  **Returning a JSON Response:** Using `json_encode()` to send the data back to the client and setting the correct HTTP headers (`header("Content-Type: application/json");`).

While you can build a REST API with plain PHP, frameworks like Laravel or Symfony make this process much easier and more robust.