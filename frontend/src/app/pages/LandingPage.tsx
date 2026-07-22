import { Link } from "react-router";
import { motion } from "motion/react";

import {
  Brain,
  BarChart3,
  Package,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {

  const onGetStarted = () => {
    window.location.href = "/register";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-teal-50">

      {/* Navbar */}
      <nav className="backdrop-blur-md bg-white/70 border-b border-border">

        <div className="container mx-auto px-6 py-6 flex justify-between items-center">

          {/* Logo + Project Name */}
          <div className="flex items-center gap-3">

            <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">
              <Brain className="size-6 text-white" />
            </div>

            <span className="text-3xl font-bold text-foreground">
              AI Feedback Analyzer System
            </span>

          </div>

          {/* Navbar Links */}
          <div className="hidden md:flex items-center gap-10">

            <a
              href="#ai-analytics"
              className="text-foreground/70 hover:text-primary transition-colors text-lg"
            >
              AI Analytics
            </a>

            <a
              href="#product-analysis"
              className="text-foreground/70 hover:text-primary transition-colors text-lg"
            >
              Product Analysis
            </a>

            <a
              href="#how-it-works"
              className="text-foreground/70 hover:text-primary transition-colors text-lg"
            >
              How It Works
            </a>

          </div>

          {/* Login & Register */}
          <div className="flex items-center gap-4">

            <Link
              to="/login"
              className="text-foreground/70 hover:text-primary transition-colors text-lg"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all shadow-md hover:shadow-lg text-lg"
            >
              Register
            </Link>

          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-32">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center"
        >

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight max-w-6xl">
            AI Powered Feedback & Sentiment Analysis Platform
          </h1>

          <p className="text-2xl text-foreground/70 max-w-4xl leading-relaxed">
            Collect, analyze, predict and improve user satisfaction using
            AI-powered feedback intelligence.
          </p>

          {/* Get Started Button */}
          <button
            onClick={onGetStarted}
            className="mt-10 px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition-colors text-lg inline-flex items-center gap-2"
          >
            Get Started

            <CheckCircle2 className="w-5 h-5" />
          </button>

        </motion.div>
      </section>

      {/* Features Section */}
      <section
        id="ai-analytics"
        className="container mx-auto px-6 py-20"
      >

        <div className="text-center mb-16">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >

            <h2 className="text-4xl font-bold text-foreground mb-4">
              Powerful Features
            </h2>

            <p className="text-xl text-foreground/70">
              Everything you need to understand your feedback
            </p>

          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              icon: Brain,
              title: "AI Analytics",
              description:
                "Advanced machine learning algorithms analyze sentiment and predict trends automatically",
            },

            {
              icon: Package,
              title: "Product Analysis",
              description:
                "Deep dive into product reviews with fake review detection and satisfaction scoring",
            },

            {
              icon: BarChart3,
              title: "Real-time Dashboard",
              description:
                "Beautiful visualizations and charts to track performance metrics in real-time",
            },

            {
              icon: TrendingUp,
              title: "Predictive Insights",
              description:
                "Forecast future satisfaction trends and identify potential issues before they escalate",
            },

            {
              icon: Shield,
              title: "Secure & Private",
              description:
                "Enterprise-grade security with anonymous feedback options and data encryption",
            },

            {
              icon: Zap,
              title: "Lightning Fast",
              description:
                "Process thousands of feedback entries in seconds with our optimized AI engine",
            },

          ].map((feature, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40 hover:shadow-xl transition-all hover:-translate-y-1"
            >

              <div className="size-14 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center mb-6">
                <feature.icon className="size-7 text-white" />
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>

              <p className="text-foreground/70">
                {feature.description}
              </p>

            </motion.div>

          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="container mx-auto px-6 py-20"
      >

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>

          <p className="text-xl text-foreground/70">
            Get started in three simple steps
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              step: "01",
              title: "Collect Feedback",
              description:
                "Gather feedback from multiple sources with our easy-to-use forms",
            },

            {
              step: "02",
              title: "AI Analysis",
              description:
                "Our AI automatically analyzes sentiment and extracts insights",
            },

            {
              step: "03",
              title: "Take Action",
              description:
                "Get actionable recommendations and improve satisfaction",
            },

          ].map((item, index) => (

            <div key={index} className="text-center">

              <div className="size-20 mx-auto rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center mb-6 text-white text-2xl font-bold">
                {item.step}
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>

              <p className="text-foreground/70">
                {item.description}
              </p>

            </div>

          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-xl border-t border-border mt-20">

        <div className="container mx-auto px-6 py-12">

          <div className="grid md:grid-cols-4 gap-8">

            <div>

              <div className="flex items-center gap-2 mb-4">

                <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">
                  <Brain className="size-5 text-white" />
                </div>

                <span className="font-semibold">
                  Feedback Analyzer
                </span>

              </div>

              <p className="text-sm text-foreground/60">
                AI-powered feedback intelligence for modern businesses
              </p>

            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-foreground/60">
            © 2026 Feedback Analyzer. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}