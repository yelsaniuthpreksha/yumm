// Import React to create React components
import React from "react";

// Import useForm hook from react-hook-form
// It helps to manage form inputs, validation, submission, and errors
import { useForm } from "react-hook-form";

// Import CSS file to apply styles to the Signup component
import "./SignUp.css";

// SignUp component
// This component is used to register a new user
function SignUp() {

  // useForm() is a hook from react-hook-form
  // It provides different methods to manage the form

  const {
    register, 
    // register: Connects input fields with react-hook-form
    // It tracks the input values and applies validation rules

    handleSubmit,
    // handleSubmit: Handles form submission
    // It checks the validation rules before calling registerLogics

    watch,
    // watch: Watches and gets the current value of a particular input field
    // Here it is used to get the password entered by the user

    reset,
    // reset: Clears all form input fields and resets their values

    formState: { errors },
    // errors: Stores validation error messages for each input field
    // We display these messages below the corresponding input fields

  } = useForm();

  // watch("password") gets the current password entered by the user
  // This value is used to compare the password with confirm password
  const password = watch("password");

  // registerLogics function
  // This function handles the complete user registration process
  // It receives all form data after successful validation
  const registerLogics = (userdata) => {

    // Get existing registered users from localStorage
    // JSON.parse() converts the stored JSON string into a JavaScript array
    // If no users are available, an empty array is assigned
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email

    // some() checks whether at least one user has the same email
    // If the email already exists, it returns true
    // Otherwise, it returns false
    const emailExists = users.some(
      (user) => user.email === userdata.email
    );

    // Check whether the email is already registered
    if (emailExists) {

      // Display an alert if the email already exists
      alert("Email already registered!");

      // Stop the registration process
      // The user will not be registered again with the same email
      return;
    }

    // Remove confirm password before saving

    // Destructuring is used to separate unwanted fields
    // confirmPassword: Used only to check whether passwords match
    // terms: Excluded from the saved data
    // ...userData: Stores all remaining user details in a new object
    const { confirmPassword, terms, ...userData } = userdata;

    // Add the new user's details to the users array
    users.push(userData);

    // Save the updated users array in localStorage
    // JSON.stringify() converts the JavaScript array into a JSON string
    localStorage.setItem("users", JSON.stringify(users));

    // Display a success message after registration
    alert("Registration successful!");

    // Clear all input fields after successful registration
    reset();
  };

  // Return statement
  // It displays the complete Signup form on the screen
  return (
    <div className="signup-container">

      {/* Main Signup card container */}
      <div className="signup-card">

        {/* Signup page heading */}
        <h2>Create Account</h2>

        {/* Short description below the heading */}
        <p className="signup-subtitle">
          Register to create your new account
        </p>

        {/* Signup form */}
        {/* handleSubmit() checks all validation rules first
            If validation is successful, it calls registerLogics
            and passes all entered form data to it */}
        <form onSubmit={handleSubmit(registerLogics)}>

          {/* Full Name */}
          <div className="form-group">

            {/* Label for Full Name input */}
            <label>Full Name</label>

            {/* Full Name input field */}
            <input
              type="text"
              placeholder="Enter Full Name"

              // register connects this input with react-hook-form
              // required: Full name cannot be empty
              // minLength: Name must contain at least 3 characters
              // pattern: Allows only alphabets and spaces
              {...register("name", {
                required: "Full name is required",
                minLength: {
                  value: 3,
                  message: "Name must contain at least 3 characters",
                },
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "Name should contain only letters",
                },
              })}
            />

            {/* Display Full Name validation error if any */}
            {/* errors.name?.message gets the error message safely */}
            <span className="error">{errors.name?.message}</span>
          </div>

          {/* Username */}
          <div className="form-group">

            {/* Label for Username input */}
            <label>Username</label>

            {/* Username input field */}
            <input
              type="text"
              placeholder="Enter Username"

              // required: Username cannot be empty
              // minLength: Username must contain at least 4 characters
              // maxLength: Username cannot exceed 20 characters
              {...register("username", {
                required: "Username is required",
                minLength: {
                  value: 4,
                  message: "Username must contain at least 4 characters",
                },
                maxLength: {
                  value: 20,
                  message: "Username cannot exceed 20 characters",
                },
              })}
            />

            {/* Display Username validation error if any */}
            <span className="error">{errors.username?.message}</span>
          </div>

          {/* Email */}
          <div className="form-group">

            {/* Label for Email input */}
            <label>Email Address</label>

            {/* Email input field */}
            <input
              type="email"
              placeholder="Enter Email Address"

              // required: Email cannot be empty
              // pattern: Checks whether the entered email follows a valid format
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            {/* Display Email validation error if any */}
            <span className="error">{errors.email?.message}</span>
          </div>

          {/* Password */}
          <div className="form-group">

            {/* Label for Password input */}
            <label>Password</label>

            {/* Password input field */}
            <input
              type="password"
              placeholder="Enter Password"

              // required: Password cannot be empty
              // minLength: Password must contain at least 8 characters
              // pattern: Checks whether password contains:
              // At least one lowercase letter
              // At least one uppercase letter
              // At least one number
              // At least one special character
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must contain at least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
                  message:
                    "Include uppercase, lowercase, number and special character",
                },
              })}
            />

            {/* Display Password validation error if any */}
            <span className="error">{errors.password?.message}</span>
          </div>

          {/* Confirm Password */}
          <div className="form-group">

            {/* Label for Confirm Password input */}
            <label>Confirm Password</label>

            {/* Confirm Password input field */}
            <input
              type="password"
              placeholder="Confirm Password"

              // required: User must enter the confirm password
              // validate: Custom validation function
              // It compares the entered confirm password with the original password
              // If both passwords match, validation is successful
              // Otherwise, it displays "Passwords do not match"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />

            {/* Display Confirm Password validation error if any */}
            <span className="error">
              {errors.confirmPassword?.message}
            </span>
          </div>

          {/* Phone Number */}
          <div className="form-group">

            {/* Label for Phone Number input */}
            <label>Phone Number</label>

            {/* Phone Number input field */}
            <input
              type="tel"
              placeholder="Enter Phone Number"

              // required: Phone number cannot be empty
              // pattern: Accepts exactly 10 digits from 0 to 9
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
            />

            {/* Display Phone Number validation error if any */}
            <span className="error">{errors.phone?.message}</span>
          </div>

          {/* Date of Birth */}
          <div className="form-group">

            {/* Label for Date of Birth input */}
            <label>Date of Birth</label>

            {/* Date input field */}
            <input
              type="date"

              // required: Date of birth cannot be empty
              // validate: Custom validation function to check the user's age
              {...register("dob", {
                required: "Date of birth is required",

                // This function checks whether the entered date is valid
                // and whether the user is at least 18 years old
                validate: (value) => {

                  // Get the current date
                  const today = new Date();

                  // Convert the entered date of birth into a JavaScript Date object
                  // T00:00:00 sets the time to midnight
                  const birthDate = new Date(value + "T00:00:00");

                  // Check whether the entered date is in the future
                  if (birthDate > today) {
                    return "Date of birth cannot be in the future";
                  }

                  // Calculate the age using the current year and birth year
                  let age =
                    today.getFullYear() - birthDate.getFullYear();

                  // Calculate the difference between the current month and birth month
                  const monthDifference =
                    today.getMonth() - birthDate.getMonth();

                  // Check whether the user's birthday has occurred this year
                  // If the birthday has not occurred yet, reduce the age by 1
                  if (
                    monthDifference < 0 ||
                    (monthDifference === 0 &&
                      today.getDate() < birthDate.getDate())
                  ) {
                    age--;
                  }

                  // Check whether the user is at least 18 years old
                  // If age is 18 or above, validation is successful
                  // Otherwise, display the error message
                  return age >= 18 || "You must be at least 18 years old";
                },
              })}
            />

            {/* Display Date of Birth validation error if any */}
            <span className="error">{errors.dob?.message}</span>
          </div>

          {/* Gender */}
          <div className="form-group">

            {/* Label for Gender dropdown */}
            <label>Gender</label>

            {/* Select dropdown for choosing gender */}
            <select

              // required: User must select a gender
              {...register("gender", {
                required: "Please select your gender",
              })}
            >

              {/* Default option */}
              <option value="">Select Gender</option>

              {/* Available gender options */}
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>

            {/* Display Gender validation error if any */}
            <span className="error">{errors.gender?.message}</span>
          </div>

          {/* Buttons */}
          <div className="button-group">

            {/* Register button */}
            {/* type="submit" submits the form
                handleSubmit checks validation before calling registerLogics */}
            <button type="submit" className="register-btn">
              Register
            </button>

            {/* Clear Form button */}
            {/* type="button" prevents this button from submitting the form
                onClick calls reset() to clear all form fields */}
            <button
              type="button"
              className="reset-btn"
              onClick={() => reset()}
            >
              Clear Form
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

// Export SignUp component
// This allows us to import and use this component in other files
export default SignUp;
