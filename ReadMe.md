# Product Management System REST API

A RESTful Product Management System built using Java 17, Spring Boot 3.x, Spring Data JPA, and MySQL. This project provides CRUD APIs for managing Products and Categories with proper validation, exception handling, and RESTful architecture.

## Features

- CRUD Operations for Products
- CRUD Operations for Categories
- Product-Category Relationship
- Input Validation using Bean Validation
- Global Exception Handling
- Spring Data JPA (Hibernate)
- MySQL Database Integration
- RESTful API Design
- Environment Variable Configuration
- Postman Collection Included

## Tech Stack

- Java 17
- Spring Boot 3.x
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- Lombok
- Postman

## API Endpoints

### Category APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/categories | Create Category |
| GET | /api/categories | Get All Categories |
| GET | /api/categories/{id} | Get Category By ID |
| PUT | /api/categories/{id} | Update Category |
| DELETE | /api/categories/{id} | Delete Category |

### Product APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/products | Create Product |
| GET | /api/products | Get All Products |
| GET | /api/products/{id} | Get Product By ID |
| PUT | /api/products/{id} | Update Product |
| DELETE | /api/products/{id} | Delete Product |

## Product Fields

- id
- name
- description
- price
- stock
- category

## Database

### Categories

- id
- name
- description
- created_at
- updated_at

### Products

- id
- name
- description
- price
- stock
- category_id
- created_at
- updated_at

## How to Run

1. Clone the repository

```bash
git clone https://github.com/yourusername/product-management-system.git
```

2. Open project in IntelliJ IDEA or Eclipse

3. Configure MySQL database

4. Update application.properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/product_db
spring.datasource.username=root
spring.datasource.password=yourpassword
```

5. Run the project

6. Test APIs using Postman

## Project Structure

```
src
 ├── controller
 ├── service
 ├── repository
 ├── entity
 ├── dto
 ├── exception
 ├── config
 └── resources
```

## Deliverables

- Source Code
- README
- Postman Collection
- API Screenshots

## Author
Miss.Prerana Prashantsagar Thorat

Your Name
