# Meeting Slot API

A RESTful API for finding available meeting slots based on participants' availability. Built with Node.js, TypeScript, and Express.

## ✨ Features

- **TypeScript** - Statically typed JavaScript for better developer experience
- **Express** - Fast, unopinionated web framework for Node.js
- **Modern ES2020+** - Utilizes the latest JavaScript features
- **RESTful API** - Clean and intuitive API design
- **Request Validation** - Built-in validation for all API endpoints
- **Error Handling** - Centralized error handling middleware
- **CORS** - Cross-Origin Resource Sharing support
- **Environment Configuration** - Easy configuration using `.env` files

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/meeting-slot-api.git
   cd meeting-slot-api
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
   Update the `.env` file if needed (minimal configuration required).

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The API will be available at `http://localhost:3000`

## 🛠 Project Structure

```
src/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middlewares/      # Express middlewares
├── routes/           # Route definitions
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── validations/      # Request validation schemas
├── app.ts            # Express application
└── index.ts          # Application entry point
```

## 🔧 Configuration

Minimal configuration is required. Copy `.env.example` to `.env` and update if needed:

```env
# Server
NODE_ENV=development
PORT=3000

# CORS (allow all origins in development)
CORS_ORIGIN=*

# Logging
LOG_LEVEL=info
```

## 📚 API Documentation

### Find Available Slots

**Endpoint:** `POST /meetings/slots`

Find available meeting slots based on participants' availability.

**Request Body:**
```json
{
  "durationRequestedInMn": 60,
  "participants": [
    {
      "name": "John",
      "availability": [
        {
          "start": "2025-09-16T09:00:00+03:00",
          "end": "2025-09-16T17:00:00+03:00"
        }
      ]
    },
    {
      "name": "Jane",
      "availability": [
        {
          "start": "2025-09-16T10:00:00+03:00",
          "end": "2025-09-16T16:00:00+03:00"
        }
      ]
    }
  ]
}
```

**Response:**
```json
[
  {
    "start": "2025-09-16T10:00:00+03:00",
    "end": "2025-09-16T11:00:00+03:00",
    "attendees": ["John", "Jane"]
  },
  {
    "start": "2025-09-16T11:00:00+03:00",
    "end": "2025-09-16T12:00:00+03:00",
    "attendees": ["John", "Jane"]
  },
  {
    "start": "2025-09-16T14:00:00+03:00",
    "end": "2025-09-16T15:00:00+03:00",
    "attendees": ["John", "Jane"]
  },
  {
    "start": "2025-09-16T15:00:00+03:00",
    "end": "2025-09-16T16:00:00+03:00",
    "attendees": ["John", "Jane"]
  }
]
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
