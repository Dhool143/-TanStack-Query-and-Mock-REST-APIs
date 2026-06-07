import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export default function App() {
  const queryClient = useQueryClient();

  const {
  register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      bio: "",
      notifications: false,
    },
  });

  // Fetch profile
  const { data, isLoading } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const response = await axios.get(
        "http://localhost:3001/profile"
      );
      return response.data;
    },
  });

  // Populate form when data arrives
  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  // Update profile
  const mutation = useMutation({
    mutationFn: async (formData) => {
      // Simulate server conflict
      if (formData.email === "conflict@example.com") {
        throw {
          field: "email",
          message: "Email already exists.",
        };
      }

      const response = await axios.put(
        "http://localhost:3001/profile",
        formData
      );

      return response.data;
    },

    onSuccess: (updatedData) => {
      queryClient.invalidateQueries({
        queryKey: ["userProfile"],
      });

      reset(updatedData);
    },

    onError: (error) => {
      if (error.field === "email") {
        setError("email", {
          type: "server",
          message: error.message,
        });
      }
    },
  });

  const onSubmit = (formData) => {
    mutation.mutate(formData);
  };

  if (isLoading) {
    return <h2>Loading profile...</h2>;
  }

  return (
    <div
    style={{

      width: "400px",

      margin: "50px auto",

      padding: "20px",

      border: "1px solid #ddd",

      borderRadius: "8px",

      backgroundColor: "#e0f2fe",

      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",

    }}
      
    >
      <h1>Profile Editor</h1>
  
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "15px" }}>
          <label>Username</label>
          <br />
          <input
            type="text"
            {...register("username", {
              required: "Username is required",
            })}
          />
          {errors.username && (
            <p>{errors.username.message}</p>
          )}
        </div>
  
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <br />
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email format",
              },
            })}
          />
          {errors.email && (
            <p>{errors.email.message}</p>
          )}
        </div>
  
        <div style={{ marginBottom: "15px" }}>
          <label>Bio</label>
          <br />
          <textarea
            rows="4"
            cols="50"
            {...register("bio")}
          />
        </div>
  
<div
  style={{
    marginBottom: "15px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <label
    style={{
      display: "flex",
      alignItems: "center",
      gap: "8px",
      margin: 0,
    }}
  >
    <input
      type="checkbox"
      {...register("notifications")}
    />
    Enable Notifications
  </label>
</div>
  
        <button
          type="submit"
          disabled={!isDirty || mutation.isPending}
        >
          {mutation.isPending
            ? "Saving..."
            : "Save Profile"}
        </button>
      </form>
    </div>
  );
}