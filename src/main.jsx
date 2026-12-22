// Import StrictMode from React
// StrictMode helps to identify potential problems in the application
// during development by checking components and their behavior
import { StrictMode } from "react";

// Import createRoot from react-dom/client
// createRoot is used to create the root of the React application
// where the entire application will be rendered
import { createRoot } from "react-dom/client";

// Import the global CSS file
// This file contains common styles applied to the application
import "./index.css";

// Import the main App component
// App contains the main structure and components of our application
import App from "./App.jsx";

// Import Provider from react-redux
// Provider makes the Redux store available to all React components
// that need to access or update global state
import { Provider } from "react-redux";

// Import the Redux store
// The store contains the global state of the application
import store from "./store.js";

// createRoot() finds the HTML element with the id "root"
// This is the main HTML element where the React application will run
createRoot(document.getElementById("root")).render(

  // StrictMode wraps the application
  // It helps detect potential issues during development
  <StrictMode>

    {/* Provider connects the Redux store with the React application */}
    {/* store={store} passes our Redux store to all child components */}
    <Provider store={store}>

      {/* App is the main component of the React application */}
      {/* All other application components are rendered through App */}
      <App />

    </Provider>

  </StrictMode>,
);
