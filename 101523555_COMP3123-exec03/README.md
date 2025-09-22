# Lab Exercise 03 - Node.js Web Server

A Node.js web server application that demonstrates HTTP server creation using the core `http` module and modular programming concepts.

## Project Overview

This project implements a RESTful web server that manages employee data through various API endpoints. The server uses Node.js core modules without external dependencies.

## Features

- HTTP server using Node.js core `http` module
- Modular employee data management
- RESTful API endpoints
- JSON response formatting
- Error handling for invalid routes and methods

## Project Structure

```
week03_exercise/
├── index.js          # Main server file
├── Employee.js       # Employee module with data and functions
├── package.json      # Project dependencies
└── README.md         # Project documentation
```

## Installation & Setup

1. Ensure Node.js is installed on your system
2. Navigate to the project directory:
   ```bash
   cd week03_exercise
   ```
3. Install dependencies (if any):
   ```bash
   npm install
   ```

## Running the Server

Start the server with:
```bash
node index.js
```

The server will start on port 8081 (or the port specified in the PORT environment variable).

Expected output:
```
Lab 03 -  NodeJs
Server listening on port 8081
```

## API Endpoints

### GET /
Returns a welcome HTML message.

**Response:**
```html
<h1>Welcome to Lab Exercise 03</h1>
```

### GET /employee
Returns all employee details in JSON format.

**Response:**
```json
[
  {
    "id": 1,
    "firstName": "Pritesh",
    "lastName": "Patel",
    "email": "pritesh@gmail.com",
    "Salary": 5000
  },
  {
    "id": 2,
    "firstName": "Krish",
    "lastName": "Lee",
    "email": "krish@gmail.com",
    "Salary": 4000
  },
  {
    "id": 3,
    "firstName": "Racks",
    "lastName": "Jacson",
    "email": "racks@gmail.com",
    "Salary": 5500
  },
  {
    "id": 4,
    "firstName": "Denial",
    "lastName": "Roast",
    "email": "denial@gmail.com",
    "Salary": 9000
  }
]
```

### GET /employee/names
Returns employee full names in ascending alphabetical order.

**Response:**
```json
["Denial Roast", "Krish Lee", "Pritesh Patel", "Racks Jacson"]
```

### GET /employee/totalsalary
Returns the total salary of all employees.

**Response:**
```json
{"total_salary": 23500}
```

## Error Handling

- **405 Method Not Allowed**: Returns error for non-GET requests
- **404 Not Found**: Returns error for invalid routes

## Testing the API

You can test the endpoints using:

### Browser
- Navigate to `http://localhost:8081/` for the welcome message
- Navigate to `http://localhost:8081/employee` for employee data

### Command Line (PowerShell)
```powershell
# Test welcome message
curl http://localhost:8081/

# Test employee data
curl http://localhost:8081/employee

# Test employee names
curl http://localhost:8081/employee/names

# Test total salary
curl http://localhost:8081/employee/totalsalary
```

### Command Line (curl)
```bash
# Test welcome message
curl http://localhost:8081/

# Test employee data
curl http://localhost:8081/employee

# Test employee names
curl http://localhost:8081/employee/names

# Test total salary
curl http://localhost:8081/employee/totalsalary
```

## Implementation Details

### Employee Module (Employee.js)
- Contains employee data array
- Exports three functions:
  - `getAllEmployees()`: Returns all employee data
  - `getEmployeeNames()`: Returns sorted employee names
  - `getTotalSalary()`: Calculates and returns total salary

### Server Implementation (index.js)
- Uses Node.js core `http` module
- Implements proper HTTP status codes and headers
- Handles different content types (HTML, JSON)
- Includes error handling for invalid routes and methods

## Summary of Changes Made

- ✅ Created Employee module with data management functions
- ✅ Implemented all required API endpoints
- ✅ Added proper HTTP response headers
- ✅ Implemented error handling for 404 and 405 status codes
- ✅ Fixed syntax errors and improved code structure
- ✅ Added comprehensive documentation

## Troubleshooting

### Port Already in Use Error
If you encounter `EADDRINUSE` error:
1. Kill existing Node.js processes: `taskkill /f /im node.exe`
2. Or use a different port: `set PORT=8082 && node index.js`

### Module Not Found Error
Ensure you're running the server from the correct directory containing both `index.js` and `Employee.js` files.

## Contact
For questions or issues, use SLACK or email as mentioned in the original instructions.
