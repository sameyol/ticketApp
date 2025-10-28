import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AuthForm = ({ type }) => {
  const navigate = useNavigate();
  const isLogin = type === "login";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Auto redirect if already logged in
  useEffect(() => {
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (activeUser && activeUser.token) {
      toast.info("You are already logged in!");
      setTimeout(() => navigate("/dashboard"), 1000);
    }
  }, [navigate]);

  // ✅ Email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  // ✅ Form validation
  const validateForm = () => {
    const { fullName, email, password, confirmPassword } = formData;
    const newErrors = {};

    if (!email) newErrors.email = "Email is required.";
    else if (!validateEmail(email)) newErrors.email = "Enter a valid email.";

    if (!password) newErrors.password = "Password is required.";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    if (!isLogin) {
      if (!fullName) newErrors.fullName = "Full Name is required.";
      if (!confirmPassword)
        newErrors.confirmPassword = "Please confirm your password.";
      else if (password !== confirmPassword)
        newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔑 Simulated JWT token generator
  const generateToken = (email) => {
    const randomString = Math.random().toString(36).substring(2);
    const timestamp = Date.now();
    return `${btoa(email)}.${randomString}.${timestamp}`;
  };

  // ✅ Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors and try again.");
      return;
    }

    const { fullName, email, password } = formData;
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // LOGIN
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        const token = generateToken(user.email);

        localStorage.setItem(
          "activeUser",
          JSON.stringify({
            ...user,
            token,
            loggedInAt: new Date().toISOString(),
          })
        );

        toast.success(`Welcome back, ${user.fullName}!`);
        setTimeout(() => navigate("/dashboard"), 1200);
      } else {
        toast.error("Invalid email or password!");
      }
    } else {
      // SIGNUP
      const exists = users.find((u) => u.email === email);
      if (exists) {
        toast.info("User already exists! Try logging in instead.");
        return;
      }

      const token = generateToken(email);
      const newUser = { fullName, email, password, token };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      toast.success("Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/auth/login"), 1500);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm"
      >
        <h1 className="text-2xl font-semibold mb-4 text-center">
          {isLogin ? "Welcome Back 👋" : "Create Account 🧾"}
        </h1>

        {/* Full Name (Signup Only) */}
        {!isLogin && (
          <div className="mb-4">
            <label className="block text-gray-600 text-sm mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-blue-500 ${
                errors.fullName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-600 text-sm mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={`w-full px-3 py-2 border rounded-lg focus:outline-blue-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-600 text-sm mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-blue-500 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 cursor-pointer text-gray-500"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password (Signup Only) */}
        {!isLogin && (
          <div className="mb-6">
            <label className="block text-gray-600 text-sm mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-blue-500 ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        {/* Forgot Password (Login only) */}
        {isLogin && (
          <p className="text-sm text-center mt-3 text-gray-500 cursor-pointer hover:text-blue-600">
            Forgot Password?
          </p>
        )}

        {/* Switch between Login / Signup */}
        <p className="text-sm text-center mt-4">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-blue-600 cursor-pointer font-semibold"
            onClick={() => navigate(isLogin ? "/auth/signup" : "/auth/login")}
          >
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </form>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default AuthForm;
