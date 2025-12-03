/**
 * Auto logout after 4 hours of inactivity
 * This utility monitors user activity and logs out automatically
 */

const AUTO_LOGOUT_TIME = 4 * 60 * 60 * 1000; // 4 hours in milliseconds

let activityTimer = null;
let lastActivityTime = Date.now();

/**
 * Reset the activity timer
 */
export const resetActivityTimer = () => {
  lastActivityTime = Date.now();
};

/**
 * Start monitoring user activity
 * @param {Function} logoutCallback - Callback function to execute on logout
 */
export const startActivityMonitor = (logoutCallback) => {
  // Clear existing timer
  if (activityTimer) {
    clearInterval(activityTimer);
  }

  // Reset activity time
  resetActivityTimer();

  // Set up activity listeners
  const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
  
  const activityHandler = () => {
    resetActivityTimer();
  };

  events.forEach(event => {
    document.addEventListener(event, activityHandler, true);
  });

  // Check every minute if user should be logged out
  activityTimer = setInterval(() => {
    const timeSinceLastActivity = Date.now() - lastActivityTime;
    
    if (timeSinceLastActivity >= AUTO_LOGOUT_TIME) {
      // 4 hours of inactivity - logout
      if (logoutCallback) {
        logoutCallback();
      }
      clearInterval(activityTimer);
      
      // Remove event listeners
      events.forEach(event => {
        document.removeEventListener(event, activityHandler, true);
      });
    }
  }, 60000); // Check every minute

  return {
    stop: () => {
      if (activityTimer) {
        clearInterval(activityTimer);
      }
      events.forEach(event => {
        document.removeEventListener(event, activityHandler, true);
      });
    }
  };
};

/**
 * Stop monitoring activity
 */
export const stopActivityMonitor = () => {
  if (activityTimer) {
    clearInterval(activityTimer);
    activityTimer = null;
  }
};



