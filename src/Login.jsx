// Import React to create and use React components
import React from "react";

// Import useForm hook from react-hook-form
// It helps to manage form data, input fields, and form submission
import { useForm } from "react-hook-form";

// Import useNavigate and Link from react-router-dom
// useNavigate is used to navigate from one page to another
// Link is used to move between pages without refreshing the page
import { useNavigate, Link } from "react-router-dom";

// Import CSS file to apply styles to the Login component
import "./Login.css";

// Login component
// This component is responsible for handling user login
function Login() {

  // useForm() is a hook from react-hook-form
  // register: Connects input fields with the form
  // handleSubmit: Handles form submission and passes input data to loginLogics
  // reset: Resets all form input fields (not used in this code currently)
  let { register, handleSubmit, reset } = useForm();

  // useNavigate() is a React Router hook
  // It is used to navigate to another page after successful login
  let navigate = useNavigate();

  // loginLogics function
  // This function checks whether the entered email and password
  // match with any registered user's details
  let loginLogics = (loginData) => {

    // Get the registered users from localStorage
    // JSON.parse() converts the stored JSON string into a JavaScript array
    // If no users are available, an empty array is assigned
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check login details in registered users

    // find() checks each user in the registeredUsers array
    // It compares the entered email and password with registered details
    // If both match, it returns that user object
    // Otherwise, it returns undefined
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    // Check whether a valid user is found
    if (validUser) {

      // Store the logged-in user's details in localStorage
      // JSON.stringify() converts the user object into a JSON string
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      // Navigate the user to the Home page after successful login
      navigate("/home");

      // Refresh the page to reload the application
      window.location.reload();

    } else {

      // If email or password does not match,
      // display an error message to the user
      alert("Login Failed! Please check your email and password.");
    }
  };

  // Return statement
  // It displays the login form on the screen
  return (
    <>
      {/* Login form */}
      {/* handleSubmit(loginLogics) validates the form and
          calls loginLogics with the entered form data */}
      <form onSubmit={handleSubmit(loginLogics)}>

        {/* Email input field */}
        {/* type="email" accepts email input
            required: Makes this field mandatory
            register connects this input with react-hook-form */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        {/* Password input field */}
        {/* type="password" hides the entered password
            required: Makes this field mandatory
            register connects this input with react-hook-form */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        {/* Submit button */}
        {/* Clicking this button submits the login form */}
        <button type="submit">Login</button>

        {/* Signup Link */}
        {/* If the user does not have an account,
            this Link takes them to the Signup page */}
        <p className="signup-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </>
  );
}

// Export Login component so it can be imported and used in other files
export default Login;
