// import React, { useEffect, useContext } from 'react';
// import { UserContext } from '../context/UserContext';
// import { isSessionValid, refreshSession } from '../utils/authUtils';

// const SessionManager = () => {
//   const { logout } = useContext(UserContext);

//   useEffect(() => {
//     // Check session validity on component mount
//     if (!isSessionValid()) {
//       logout();
//       return;
//     }

//     // Set up periodic session checks (every 5 minutes)
//     const sessionCheckInterval = setInterval(() => {
//       if (!isSessionValid()) {
//         logout();
//         return;
//       }
      
//       // Refresh session if it's still valid
//       refreshSession();
//     }, 5 * 60 * 1000); // 5 minutes

//     // Set up activity monitoring for session refresh
//     let activityTimeout;
    
//     const resetActivityTimeout = () => {
//       clearTimeout(activityTimeout);
//       activityTimeout = setTimeout(() => {
//         // Refresh session on user activity
//         if (isSessionValid()) {
//           refreshSession();
//         }
//       }, 30 * 60 * 1000); // 30 minutes of inactivity
//     };

//     // Listen for user activity
//     const activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
//     activityEvents.forEach(event => {
//       document.addEventListener(event, resetActivityTimeout, true);
//     });

//     // Initial activity timeout
//     resetActivityTimeout();

//     // Cleanup function
//     return () => {
//       clearInterval(sessionCheckInterval);
//       clearTimeout(activityTimeout);
//       activityEvents.forEach(event => {
//         document.removeEventListener(event, resetActivityTimeout, true);
//       });
//     };
//   }, [logout]);

//   // This component doesn't render anything
//   return null;
// };

// export default SessionManager; 