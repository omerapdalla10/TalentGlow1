# Authentication & Session Management

## Features Implemented

### 1. User Login with Local Storage
- User data is automatically saved to localStorage upon successful login
- Includes user role, login time, and all user information
- Token-based authentication with JWT

### 2. Automatic Session Management
- **Session Timeout**: 24 hours automatic logout
- **Activity Monitoring**: Session refreshes on user activity
- **Periodic Checks**: Session validity checked every 5 minutes
- **Automatic Logout**: Users are automatically logged out when session expires

### 3. User Role Management
- Supports multiple user roles (employer, talent, admin)
- Role-based navigation and access control
- Role information stored in localStorage

### 4. Logout Functionality
- Manual logout through header dropdown
- Automatic logout on session expiration
- Confirmation dialog for manual logout
- Automatic redirect to login page

## How It Works

### Login Process
1. User enters credentials on login page
2. Backend validates credentials and returns JWT token + user data
3. Frontend saves token and user data to localStorage
4. User is redirected based on their role
5. Session timer starts automatically

### Session Management
1. **SessionManager** component monitors session validity
2. Checks session every 5 minutes
3. Refreshes session on user activity (mouse, keyboard, touch)
4. Automatically logs out after 24 hours of inactivity

### Logout Process
1. Clears all localStorage data (token + user data)
2. Clears session timeouts
3. Redirects to login page
4. Shows confirmation dialog for manual logout

## Components

### UserContext (`src/context/UserContext.jsx`)
- Manages user state globally
- Handles login/logout functions
- Manages session timeouts
- Provides user data to all components

### SessionManager (`src/Components/SessionManager.jsx`)
- Monitors session validity
- Handles automatic logout
- Refreshes sessions on activity
- Runs in background (no UI)

### LogoutButton (`src/Components/LogoutButton.jsx`)
- Reusable logout button component
- Includes confirmation dialog
- Styled with Tailwind CSS

### AuthUtils (`src/utils/authUtils.js`)
- Utility functions for authentication
- Token validation
- Session checking
- User data management

## Usage Examples

### Using UserContext
```jsx
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function MyComponent() {
  const { user, login, logout, refreshSession } = useContext(UserContext);
  
  // Access user data
  console.log(user.role, user.email);
  
  // Manual logout
  logout();
  
  // Refresh session
  refreshSession();
}
```

### Using LogoutButton
```jsx
import LogoutButton from '../Components/LogoutButton';

function MyPage() {
  return (
    <div>
      <h1>My Page</h1>
      <LogoutButton className="mt-4" />
    </div>
  );
}
```

### Checking Authentication
```jsx
import { isAuthenticated, getUserRole } from '../utils/authUtils';

if (isAuthenticated()) {
  const role = getUserRole();
  console.log('User role:', role);
}
```

## Configuration

### Session Timeout
Default session timeout is 24 hours. To change this, modify the `SESSION_TIMEOUT_DURATION` constant in:
- `UserContext.jsx` (line 8)
- `authUtils.js` (line 89)

### Activity Monitoring
Session refreshes after 30 minutes of inactivity. To change this, modify the timeout in `SessionManager.jsx` (line 35).

## Security Features

1. **Token Validation**: JWT tokens are validated on every request
2. **Automatic Cleanup**: Expired sessions are automatically cleared
3. **Secure Storage**: Sensitive data stored in localStorage with proper validation
4. **Session Expiration**: Automatic logout prevents unauthorized access
5. **Activity Monitoring**: Prevents session hijacking through inactivity

## Error Handling

- Invalid tokens are automatically cleared
- Network errors trigger logout
- Corrupted user data is handled gracefully
- Session expiration shows user-friendly messages

## Browser Compatibility

- Works with all modern browsers
- Uses localStorage for data persistence
- Graceful fallback for unsupported features
- Mobile-friendly session management 