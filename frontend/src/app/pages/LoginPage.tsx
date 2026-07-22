import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import API from "../../api/api";

import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

export default function LoginPage() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: true
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {

      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);

      alert("Login Successful👍");

      navigate("/app");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials");

    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-teal-50 flex items-center justify-center p-6">

      <Link
        to="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-foreground hover:text-primary transition-colors"
      >
        <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">
          <Brain className="size-5 text-white" />
        </div>

        <span className="font-semibold">
          Feedback Analyzer
        </span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >

        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 p-8">

          <div className="text-center mb-8">

            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome Back
            </h1>

            <p className="text-foreground/60">
              Sign in to your account to continue
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>

              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value
                    })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="you@example.com"
                  required
                />

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value
                    })
                  }
                  className="w-full pl-12 pr-12 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="••••••••"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition-colors"
                >

                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}

                </button>

              </div>

            </div>

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rememberMe: e.target.checked
                    })
                  }
                  className="size-4 rounded border-border text-primary"
                />

                <span className="text-sm text-foreground/70">
                  Remember me
                </span>

              </label>

              <a
                href="#"
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </a>

            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
            >
              Sign In
            </button>

            <div className="text-center text-sm text-foreground/60">

              Don't have an account?{" "}

              <Link
                to="/register"
                className="text-primary font-semibold hover:underline"
              >
                Sign up
              </Link>

            </div>

          </form>

        </div>

      </motion.div>

    </div>
  );
}

