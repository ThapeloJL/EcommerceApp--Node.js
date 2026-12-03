# Food Ordering Backend API

A RESTful backend API for a food ordering application. It provides user authentication, restaurant discovery, menu browsing, address management, order placement, and image uploads.

## Features

- User signup and login
- JWT access and refresh authentication
- Email verification and password reset
- User profile and profile picture management
- Restaurant, nearby restaurant, and menu discovery
- City, category, banner, address, and order management
- MongoDB data storage with Mongoose
- Redis integration
- Image uploads with Multer
- Request validation with Express Validator
- CORS support

## Tech Stack

- Node.js
- Express
- TypeScript
- MongoDB and Mongoose
- Redis
- JSON Web Tokens
- bcrypt
- Multer
- Nodemailer
- Express Validator

## Project Structure

```text
src/
  controllers/    Route handler logic
  environments/   Environment configuration
  errors/         Custom HTTP errors
  middlewares/    Authentication and request middleware
  models/         Mongoose models
  routers/        Express route definitions
  uploads/        Uploaded banner, item, profile, and restaurant images
  utils/          JWT, Redis, email, and helper utilities
  validators/     Express Validator request rules
  index.ts        Application entry point
  server.ts       Express server configuration
```

## Prerequisites

- Node.js
- npm
- MongoDB
- Redis
- A Gmail account with an app password

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
NODE_ENV=development

DB_URI=mongodb://127.0.0.1:27017/your-database

JWT_SECRET_KEY_DEV=your-development-jwt-secret
JWT_REFRESH_SECRET_KEY_DEV=your-development-refresh-secret

GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password

LOCAL_REDIS_USERNAME=your-local-redis-username
LOCAL_REDIS_PASSWORD=your-local-redis-password
LOCAL_REDIS_HOST=127.0.0.1
LOCAL_REDIS_PORT=6379
```

For production, use the production environment variable names:

```env
NODE_ENV=production

JWT_SECRET_KEY_PROD=your-production-jwt-secret
JWT_REFRESH_SECRET_KEY_PROD=your-production-refresh-secret

SERVER_REDIS_USERNAME=your-redis-username
SERVER_REDIS_PASSWORD=your-redis-password
SERVER_REDIS_HOST=your-redis-host
SERVER_REDIS_PORT=6379
```

The database URI and Gmail variables are shared by both environments.

## Running the API

```bash
npm start
```

The server runs at `http://localhost:3000` unless `PORT` is configured.

## API Routes

| Resource | Base route |
|---|---|
| Users | `/api/user` |
| Banners | `/api/banner` |
| Cities | `/api/city` |
| Restaurants | `/api/restaurant` |
| Categories | `/api/category` |
| Items | `/api/item` |
| Addresses | `/api/address` |
| Orders | `/api/order` |
| Uploaded files | `/src/uploads` |

### Example Routes

```text
GET  /api/user/profile
GET  /api/user/login
POST /api/user/signup
POST /api/user/refresh_token
POST /api/user/logout

GET  /api/restaurant/getRestaurants
GET  /api/restaurant/nearbyRestaurants
GET  /api/restaurant/searchNearbyRestaurants
POST /api/restaurant/create

GET  /api/item/menuItems/:restaurantId
POST /api/item/create

GET  /api/address/userAddresses
POST /api/address/create
PUT  /api/address/edit/:id
DELETE /api/address/delete/:id

GET  /api/order/userOrders
POST /api/order/create
```

## Authentication

Protected routes require a JWT access token in the request header:

```text
Authorization: Bearer <access-token>
```

Admin-only routes also require the authenticated user to have the admin role.

## Uploaded Files

Uploaded files are served statically from:

```text
http://localhost:3000/src/uploads
```

Uploads are stored in the corresponding subdirectories under `src/uploads`.

## Security

Never commit real database credentials, JWT secrets, Gmail app passwords, or Redis passwords. Use environment-specific values and keep the `.env` file out of version control.

## Author
--Thapelo Legote , Full-Stack AI Engineer. Zaio Institute of Technology

