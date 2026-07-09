# Warehouse Management System

## Overview

The Warehouse Management System is a web-based application designed to help businesses manage their inventory, warehouses, suppliers, and stock movements in an organized way.

The main goal of this project is to replace manual inventory tracking methods with a simple digital system where users can manage products, monitor stock levels, record transactions, and keep track of warehouse activities.

The system provides different access levels for users, allowing administrators, managers, and staff members to perform tasks based on their responsibilities.


## Features

### User Authentication

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Role-based access control
  - Admin
  - Manager
  - Staff


### Product Management

- Add new products
- View product lists
- Update product information
- Delete products
- Manage product categories
- Track product quantities


### Warehouse Management

- Add and manage warehouses
- Store warehouse locations
- Update warehouse information
- Delete warehouses


### Supplier Management

- Add supplier records
- Update supplier details
- Delete suppliers
- View supplier information


### Inventory Transactions

- Record stock-in operations
- Record stock-out operations
- Track inventory history
- Monitor recent transactions


### Dashboard

The dashboard provides a quick overview of the system including:

- Total number of products
- Total categories
- Total suppliers
- Low stock items
- Recent inventory transactions


## Technologies Used

### Backend

- Node.js
- Express.js
- PostgreSQL
- RESTful API


### Frontend

- HTML5
- CSS3
- JavaScript
- Bootstrap 5


### Security and Other Tools

- JWT Authentication
- bcrypt password hashing
- Morgan HTTP logging
- Winston application logging
- Express Validator
- Express Rate Limiting



## Project Structure
