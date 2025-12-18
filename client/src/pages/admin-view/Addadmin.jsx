import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner"; // optional if you use toast for notifications

const Addadmin = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:4000/api/auth/add-admin",
        formData
      );

      if (response.data.success) {
        toast?.success(response.data.message || "Admin added successfully!");
        setFormData({ userName: "", email: "", password: "" });
      } else {
        toast?.error(response.data.message || "Failed to add admin!");
      }
    } catch (error) {
      console.error(error);
      toast?.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-6 rounded-xl w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Add Admin</h2>

        <input
          type="text"
          name="userName"
          placeholder="Enter Username"
          value={formData.userName}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Admin"}
        </button>
      </form>
    </div>
  );
};

export default Addadmin;
