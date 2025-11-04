import React, { useCallback, memo } from "react";
import { useForm } from "react-hook-form";
import { useUsers } from "../hooks/useUsers";

const UserForm = memo(() => {
  const { addUser } = useUsers();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      username: "",
    },
  });

  const onSubmit = useCallback(
    async (data) => {
      try {
        await addUser(data);
        reset();
      } catch (error) {
        console.error("Failed to add user:", error);
      }
    },
    [addUser, reset]
  );

  return (
    <div className="user-form-container">
      <form className="user-form" onSubmit={handleSubmit(onSubmit)}>
        <h3>Add New User</h3>

        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            className={`form-input ${errors.name ? "error" : ""}`}
            type="text"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
          />
          {errors.name && (
            <span className="error-message">{errors.name.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            className={`form-input ${errors.email ? "error" : ""}`}
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            className={`form-input ${errors.username ? "error" : ""}`}
            type="text"
            {...register("username", {
              required: "Username is required",
              minLength: {
                value: 3,
                message: "Username must be at least 3 characters",
              },
              pattern: {
                value: /^[a-zA-Z0-9_]+$/,
                message:
                  "Username can only contain letters, numbers, and underscores",
              },
            })}
          />
          {errors.username && (
            <span className="error-message">{errors.username.message}</span>
          )}
        </div>

        <button className="form-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding..." : "Add User"}
        </button>
      </form>
    </div>
  );
});

UserForm.displayName = "UserForm";

export default UserForm;
