
import React from "react";
import { useForm } from "react-hook-form";
import "./SignUp.css";

function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const registerLogics = (userdata) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    const emailExists = users.some(
      (user) => user.email === userdata.email
    );

    if (emailExists) {
      alert("Email already registered!");
      return;
    }

    // Remove confirm password before saving
    const { confirmPassword, terms, ...userData } = userdata;

    users.push(userData);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    reset();
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        <h2>Create Account</h2>
        <p className="signup-subtitle">
          Register to create your new account
        </p>

        <form onSubmit={handleSubmit(registerLogics)}>

          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter Full Name"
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
            <span className="error">{errors.name?.message}</span>
          </div>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter Username"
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
            <span className="error">{errors.username?.message}</span>
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            <span className="error">{errors.email?.message}</span>
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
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
            <span className="error">{errors.password?.message}</span>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
            <span className="error">
              {errors.confirmPassword?.message}
            </span>
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter Phone Number"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
            />
            <span className="error">{errors.phone?.message}</span>
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              {...register("dob", {
                required: "Date of birth is required",
                validate: (value) => {
                  const today = new Date();
                  const birthDate = new Date(value + "T00:00:00");

                  if (birthDate > today) {
                    return "Date of birth cannot be in the future";
                  }

                  let age =
                    today.getFullYear() - birthDate.getFullYear();

                  const monthDifference =
                    today.getMonth() - birthDate.getMonth();

                  if (
                    monthDifference < 0 ||
                    (monthDifference === 0 &&
                      today.getDate() < birthDate.getDate())
                  ) {
                    age--;
                  }

                  return age >= 18 || "You must be at least 18 years old";
                },
              })}
            />
            <span className="error">{errors.dob?.message}</span>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>
            <select
              {...register("gender", {
                required: "Please select your gender",
              })}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
            <span className="error">{errors.gender?.message}</span>
          </div>

          

         

          {/* Buttons */}
          <div className="button-group">
            <button type="submit" className="register-btn">
              Register
            </button>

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

export default SignUp;
