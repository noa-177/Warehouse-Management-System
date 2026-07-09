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

├── backend
│ ├── config
│ ├── controllers
│ ├── middleware
│ ├── models
│ ├── routes
│ ├── utils
│ └── server.js
│
└── frontend
├── css
├── js
├── dashboard.html
├── login.html
└── register.html

## Installation and Setup

### Requirements

Make sure you have installed:

- Node.js
- PostgreSQL
- Git


### Backend Setup

Go to the backend folder:
cd backend

Install dependencies:
npm install

Create a `.env` file:
PORT=5000

DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=warehouse_db
DB_PORT=5432

JWT_SECRET=your_secret_key
Start the backend server:
npm start
The API will run on:
http://localhost:5000

### Database Setup

Create a PostgreSQL database:


CREATE DATABASE warehouse_db;


Run the database tables using the provided SQL scripts or migrations.



### Frontend Setup

Open the frontend folder using a live server:
frontend/
Open:
login.html
and start using the system.

## API Modules

The backend provides REST API endpoints for:

- Authentication
- Users
- Products
- Categories
- Suppliers
- Warehouses
- Transactions
- Dashboard

## User Roles

### Admin

Admin users have full access to the system including user and inventory management.

### Manager

Managers can manage products, suppliers, warehouses, and transactions.

### Staff

Staff users can perform daily inventory operations.

## Security Implementation

The system includes:

- Password encryption before storing user data
- JWT token authentication
- Protected API routes
- Role-based permissions
- Request logging
- API rate limiting

## Future Improvements

Some possible improvements for future versions:

- Barcode scanning support
- Email notifications for low stock items
- Export inventory reports
- Advanced analytics
- Mobile application support
