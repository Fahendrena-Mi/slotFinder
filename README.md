# Node.js TypeScript Boilerplate

A production-ready Node.js TypeScript boilerplate with Express, TypeORM, and modern best practices for building scalable and maintainable applications.

## ✨ Features

- **TypeScript** - Statically typed JavaScript for better developer experience
- **Express** - Fast, unopinionated web framework for Node.js
- **TypeORM** - ORM for TypeScript and JavaScript with support for multiple databases
- **Winston Logging** - Configurable logging with daily rotation and multiple transports
- **Security Middleware** - Helmet, CORS, rate limiting, and request validation
- **Authentication** - JWT-based authentication with refresh tokens
- **Environment Configuration** - Easy configuration using `.env` files
- **Validation** - Request validation using class-validator and Joi
- **Error Handling** - Centralized error handling middleware
- **Testing** - Ready for unit and integration tests
- **Docker Support** - Containerized application with Docker
- **API Documentation** - Auto-generated API documentation (coming soon)

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ (LTS recommended)
- npm or yarn
- PostgreSQL 12+ (or your preferred database)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/node-ts-boilerplate.git
   cd node-ts-boilerplate
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration.

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## 🛠 Project Structure

```
src/
├── config/           # Configuration files
│   └── database.ts   # Database configuration
├── controllers/      # Route controllers
├── entities/         # TypeORM entities
├── middlewares/      # Express middlewares
├── routes/           # Route definitions
├── services/         # Business logic
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── validations/      # Request validation schemas
├── app.ts            # Express application
└── index.ts          # Application entry point
```

## 🔧 Configuration

Copy `.env.example` to `.env` and update the following variables:

```env
# Server
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=node_ts_boilerplate

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
REFRESH_TOKEN_EXPIRES_IN=7d

# Logging
LOG_LEVEL=info

# CORS
CORS_ORIGIN=*
```

## 🚦 Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build the application
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm test` - Run tests (coming soon)

## 📦 Dependencies

### Production Dependencies

- `express` - Web framework
- `typeorm` - ORM for TypeScript
- `winston` - Logging library
- `helmet` - Security middleware
- `cors` - CORS middleware
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `class-validator` - Validation
- `class-transformer` - Object transformation
- `dotenv` - Environment variables
- `reflect-metadata` - Decorator metadata

### Development Dependencies

- `typescript` - TypeScript compiler
- `ts-node` - TypeScript execution
- `nodemon` - Development server
- `eslint` - Code linting
- `prettier` - Code formatting
- `@types/*` - Type definitions

## 🔒 Security

This boilerplate includes several security best practices:

- Helmet for setting secure HTTP headers
- CORS configuration
- Rate limiting
- Request validation
- Secure password hashing with bcrypt
- JWT authentication with refresh tokens
- Input sanitization
- CSRF protection (coming soon)
- Security headers

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [TypeORM](https://typeorm.io/)
- [Express](https://expressjs.com/)
- [Winston](https://github.com/winstonjs/winston)
- [TypeScript](https://www.typescriptlang.org/)
