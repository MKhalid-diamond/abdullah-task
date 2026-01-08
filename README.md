# User Management Dashboard

A professional frontend web application built with React, TypeScript, and Material-UI that demonstrates real-world frontend skills including data fetching, state management, pagination, searching, authentication flow, and form validation.

## Features

### Core Functionality
- **Mock Authentication**: Login screen with form validation and error handling
- **User List Dashboard**: Display users fetched from Random User API
- **Client-Side Pagination**: 10 users per page with navigation controls
- **Search/Filter**: Case-insensitive search by user name
- **User Details Modal**: View detailed user information including profile picture, contact details, and full address
- **Edit Profile**: Update logged-in user profile with comprehensive form validation

### Bonus Features Implemented ✅
- **TypeScript Support**: Full TypeScript implementation for type safety
- **Vite**: Fast build tool instead of Create React App
- **Persistent Authentication**: Auth state persists across browser sessions
- **Refresh Users Button**: Reload user data from API on demand

## Tech Stack

- **React 18** with TypeScript
- **Vite** - Next-generation frontend tooling
- **Redux Toolkit** - State management
- **React Router DOM** - Client-side routing
- **Material-UI (MUI)** - Component library
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client

## Project Structure

```
abdaullah-task/
├── src/
│   ├── components/
│   │   ├── Layout.tsx              # Main layout with navigation
│   │   ├── ProtectedRoute.tsx      # Route guard for authentication
│   │   └── UserDetailsModal.tsx    # Modal for user details
│   ├── pages/
│   │   ├── Login.tsx               # Login page
│   │   ├── Dashboard.tsx           # User list dashboard
│   │   └── Profile.tsx             # Edit profile page
│   ├── store/
│   │   ├── authSlice.ts            # Authentication state
│   │   ├── usersSlice.ts           # Users data and pagination
│   │   ├── profileSlice.ts         # User profile state
│   │   ├── hooks.ts                # Typed Redux hooks
│   │   └── index.ts                # Store configuration
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   ├── App.tsx                     # Main app component with routing
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Setup and Run Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/mac/Documents/abdaullah-task
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Login Credentials

Use the following credentials to log in:

- **Email:** `q@quantum.io`
- **Password:** `qTask123#`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Implementation Details

### State Management
- **Redux Toolkit** is used for centralized state management
- Three main slices:
  - `authSlice`: Manages authentication state and tokens
  - `usersSlice`: Handles user data, search, and pagination
  - `profileSlice`: Manages user profile updates

### Authentication Flow
- Mock authentication validates credentials on the frontend
- Access and refresh tokens are stored in localStorage
- Protected routes redirect unauthenticated users to login
- Logout clears tokens and redirects to login page

### Data Fetching
- Users are fetched from `https://randomuser.me/api/?results=50`
- API calls use Axios with proper error handling
- Loading states are displayed during API calls
- Errors are shown with user-friendly messages

### Search & Pagination
- Search is implemented client-side with case-insensitive filtering
- Pagination resets to page 1 when search query changes
- 10 users displayed per page
- MUI TablePagination component for navigation

### Form Validation
- Login form validates email format and required fields
- Profile form validates:
  - Name (required, min 3 characters)
  - Phone (required, valid phone format)
  - Job title (required)
  - Years of experience (0-70 range)
  - Address (required)
  - Working hours (required)

### Responsive Design
- Mobile-friendly layout using Material-UI Grid system
- TailwindCSS utilities for spacing and styling
- Responsive table on dashboard
- Modal adapts to screen size

## Assumptions and Decisions

1. **Mock Data Persistence**: User profile changes are saved to localStorage only (no backend API)

2. **Default Profile**: A default profile is provided for the logged-in user with sample data

3. **Single User Profile**: Only the logged-in user can edit their own profile (not other users in the list)

4. **Pagination**: Fixed page size of 10 users as recommended in requirements

5. **Search Behavior**: Search filters the full name (first + last) and works seamlessly with pagination

6. **Token Storage**: Using localStorage for token persistence (in production, consider more secure options)

7. **Error Recovery**: Users can dismiss error messages and retry failed operations

8. **UI Library Choice**: Material-UI was chosen for its comprehensive component library and excellent TypeScript support

## API Reference

### Random User API
- **Endpoint**: `https://randomuser.me/api/?results=50`
- **Method**: GET
- **Response**: Returns 50 random user profiles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add unit tests using Jest and React Testing Library
- Implement role-based access control
- Add user creation and deletion features
- Export user data to CSV/Excel
- Dark mode toggle
- Advanced filtering options (by country, gender, etc.)
- Sorting functionality

## License

This project is created as a technical assessment task.

## Contact

For questions or feedback, please reach out to the development team.
