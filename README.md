# Social Profile Management System

A robust and scalable mobile application designed for seamless social profile management, featuring a React Native (Expo) frontend and a Node.js Express backend with MySQL integration. This project demonstrates high-quality full-stack development practices, including RESTful API design, database normalization, and cross-platform mobile UI/UX implementation.

## Project Overview

The Social Profile Management System allows users to view and update their personal account information in real-time. It provides a sleek, modern interface for managing core profile attributes such as full name, email address, and contact number, ensuring data consistency across the mobile client and the central database.

## Technology Stack

### Frontend
- **Framework**: React Native (Expo)
- **State Management**: React Hooks (useState, useEffect)
- **UI Components**: SafeAreaProvider, TextInput, Pressable
- **Styling**: StyleSheet (Custom Design System)
- **Networking**: Fetch API

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL (mysql2/promise)
- **Middleware**: CORS, express.json()

### Database
- **Engine**: MySQL
- **Schema Management**: SQL (schema.sql)

## System Architecture

The following diagram illustrates the interaction between the mobile client and the centralized backend services.

```mermaid
graph TD
    A[Mobile Client - React Native] -->|GET /profile/:id| B[REST API - Express.js]
    A -->|PUT /profile/:id| B
    B -->|SQL Queries| C[MySQL Database]
    C -->|Result Sets| B
    B -->|JSON Response| A
```

## Key Features

- **Profile Retrieval**: Fetches synchronized user data from the MySQL database on application initialization.
- **Dynamic Profile Updates**: Real-time validation and persistence of profile modifications.
- **Cross-Platform Compatibility**: Optimized for both Android and iOS environments.
- **Modern UI/UX**: Features a premium, card-based design with subtle shadows and intuitive input layouts.
- **Error Handling**: Implements clean state transitions and confirmation messaging for user actions.

## Project Structure

```text
07-social-profile-edit/
├── backend/
│   ├── .env.example       # Environment configuration template
│   ├── schema.sql         # Database structure and seed data
│   ├── server.js          # Core Express server logic
│   ├── package.json       # Backend dependencies
│   └── node_modules/      # Server-side packages
├── frontend/
│   ├── App.js             # Main application logic and UI
│   ├── app.json           # Expo manifest configuration
│   ├── package.json       # Frontend dependencies
│   ├── babel.config.js    # Babel configuration
│   └── .expo/             # Expo build artifacts
└── README.md              # Project documentation
```

## Setup and Installation

### Prerequisites
- Node.js (v16.x or higher)
- MySQL Server
- Expo Go app (for mobile testing) or Android Studio / Xcode

### Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   - Import `schema.sql` into your MySQL server.
   - Database name: `task_07_social_profile_edit`
4. Configure environment:
   - Ensure MySQL is running on `localhost`.
   - Update credentials in `server.js` if necessary.
5. Start the server:
   ```bash
   node server.js
   ```

### Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Scan the QR code with Expo Go or run on an emulator.

## API Specification

### Get User Profile
- **Endpoint**: `GET /profile/:id`
- **Description**: Retrieves profile data for a specific user.
- **Response**:
  ```json
  {
    "id": 1,
    "name": "Hamid Khan",
    "email": "hamid@example.com",
    "phone": "+92 300 1234567"
  }
  ```

### Update User Profile
- **Endpoint**: `PUT /profile/:id`
- **Description**: Updates existing profile data.
- **Payload**:
  ```json
  {
    "name": "Hamid Khan",
    "email": "hamid@newemail.com",
    "phone": "+92 300 1234567"
  }
  ```
- **Response**: `{"message": "updated"}`

## Database Schema

| Column | Type | Constraints |
| :--- | :--- | :--- |
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(120) | NOT NULL |
| email | VARCHAR(180) | NOT NULL |
| phone | VARCHAR(40) | NOT NULL |

## Author

Hamid Saleem - Mobile Application Developer
Specializing in Full-Stack Mobile Solutions
