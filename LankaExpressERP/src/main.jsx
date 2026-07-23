import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    window.location.reload();
  }
});

const init = () => {
  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (isLocal) {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    return;
  }

  let checkCount = 0;
  const checkAuth = () => {
    if (window.catalyst && window.catalyst.auth) {
      window.catalyst.auth.isUserAuthenticated()
        .then(res => {
          const user = res.content || res;
          const hasError = user && (user.error_code || user.message === 'Pattern not matched');
          const isValidUser = user && typeof user === 'object' && (user.first_name || user.email_address || user.email_id || user.email);
          
          if (res.status === false || res.status === 'failure' || hasError || !isValidUser) {
            // ONLY clear app data, DO NOT clear document.cookies manually
            localStorage.clear();
            sessionStorage.clear();
            
            // Redirect using location.replace to wipe the back-button history stack cleanly
            window.location.replace('/__catalyst/auth/login');
          } else {
            ReactDOM.createRoot(document.getElementById('root')).render(
              <React.StrictMode>
                <App user={user} />
              </React.StrictMode>,
            );
          }
        })
        .catch(() => {
          localStorage.clear();
          sessionStorage.clear();
          window.location.replace('/__catalyst/auth/login');
        });
    } else {
      checkCount++;
      if (checkCount < 100) {
        setTimeout(checkAuth, 50);
      } else {
        localStorage.clear();
        sessionStorage.clear();
        window.location.replace('/__catalyst/auth/login');
      }
    }
  };

  checkAuth();
};

init();
