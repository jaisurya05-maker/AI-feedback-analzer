import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import API from "../../api/api";

import {
  Brain,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Building
} from "lucide-react";

export default function RegisterPage() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    password: "",
    department:"",
    confirmPassword: "",
    agreeToTerms: false
  });

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        department: formData.organization,
      });

      alert("Registration Successful🚀👍");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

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
              Create Account
            </h1>

            <p className="text-foreground/60">
              Start analyzing feedback with AI
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>

              <label className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>

              <div className="relative">

                <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="John Doe"
                  required
                />

              </div>

            </div>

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
                Organization
              </label>

              <div className="relative">

                <Building className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      organization: e.target.value
                    })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Your Company"
                />

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium text-foreground mb-2">
                Role
              </label>

              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >

                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="hod">HOD</option>
                <option value="staff">Staff</option>

              </select>

            </div>

            <div>
<select
    
    value={formData.department}
  onChange={(e) =>
    setFormData({
      ...formData,
      department:
        e.target.value
    })
  }
  className="w-full px-4 py-3 rounded-xl border border-border"
>

    <option value="B.Sc Computer Science">
  B.Sc Computer Science
</option>

<option value="AI & ML">
  AI & ML
</option>

<option value="Data Science">
  Data Science
</option>

<option value="IT">
  IT
</option>

<option value="BCA">
  BCA
</option>

<option value="B.Com General">
  B.Com General
</option>

<option value="B.Com Accounting">
  B.Com Accounting
</option>

<option value="B.Com Finance">
  B.Com Finance
</option>

<option value="BBA">
  BBA
</option>

<option value="Biotechnology">
  Biotechnology
</option>

<option value="Psychology">
  Psychology
</option>

<option value="English Literature">
  English Literature
</option>

<option value="Hotel Management">
  Hotel Management
</option>

</select>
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

            <div>

              <label className="block text-sm font-medium text-foreground mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value
                    })
                  }
                  className="w-full pl-12 pr-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="••••••••"
                  required
                />

              </div>

            </div>

            <label className="flex items-start gap-2 cursor-pointer">

              <input
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    agreeToTerms: e.target.checked
                  })
                }
                className="mt-1 size-4 rounded border-border text-primary"
                required
              />

              <span className="text-sm text-foreground/70">
                I agree to the Terms of Service and Privacy Policy
              </span>

            </label>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
            >
              Create Account
            </button>

            <div className="text-center text-sm text-foreground/60">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-primary font-semibold hover:underline"
              >
                Sign in
              </Link>

            </div>

          </form>

        </div>

      </motion.div>

    </div>
  );
}

