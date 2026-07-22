import { Link } from "react-router";
import { motion } from "motion/react";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-teal-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-9xl font-bold bg-gradient-to-r from-primary to-teal-600 bg-clip-text text-transparent mb-4">
            404
          </h1>
          <h2 className="text-4xl font-bold text-foreground mb-4">Page Not Found</h2>
          <p className="text-xl text-foreground/60 mb-8">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white/70 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/40 mb-8"
        >
          <div className="size-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-teal-200 flex items-center justify-center">
            <Search className="size-16 text-primary" />
          </div>
          <p className="text-foreground/70 mb-6">
            We couldn't find what you're looking for. Here are some helpful links instead:
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="px-8 py-4 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center gap-2"
            >
              <Home className="size-5" />
              Go Home
            </Link>
            <Link
              to="/app"
              className="px-8 py-4 bg-white/80 backdrop-blur-sm border border-border text-foreground rounded-xl hover:bg-white transition-all font-semibold flex items-center gap-2"
            >
              Dashboard
            </Link>
            <button
              onClick={() => window.history.back()}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm border border-border text-foreground rounded-xl hover:bg-white transition-all font-semibold flex items-center gap-2"
            >
              <ArrowLeft className="size-5" />
              Go Back
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-sm text-foreground/50"
        >
          Error Code: 404 | Page Not Found
        </motion.div>
      </motion.div>
    </div>
  );
}
