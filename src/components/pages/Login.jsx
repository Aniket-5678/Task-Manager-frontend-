import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await axios.post(
        "https://task-manager-jgse.onrender.com/api/auth/login",
        formData
      );

      login(data.user, data.token);

      navigate("/dashboard");
    } catch (error) {
      toast.success(
        error.response?.data?.message ||
          "Invalid Credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2">
        
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <h1 className="text-5xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="mt-6 text-lg text-blue-100">
            Login to access your tasks, track progress,
            and stay organized every day.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-green-300 text-xl">
                ✓
              </span>
              <p>Manage Daily Tasks</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-300 text-xl">
                ✓
              </span>
              <p>Track Completion Status</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-300 text-xl">
                ✓
              </span>
              <p>Secure JWT Authentication</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-slate-800">
              Sign In
            </h2>

            <p className="text-slate-500 mt-2">
              Enter your credentials to continue.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-3 rounded-xl font-semibold"
            >
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/"
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Register
              </Link>
            </p>
          </div>

          <div className="mt-8 border-t pt-6 text-center">
            <p className="text-sm text-slate-500">
              MERN Task Management System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;