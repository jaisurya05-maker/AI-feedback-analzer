import { motion } from "motion/react";
import { useState } from "react";
import API from "../../api/api";
import { toast } from "sonner";

import {
  Send,
  Upload,
  Star,
  CheckCircle2
} from "lucide-react";

export default function SubmitFeedback() {

  const [showSuccess, setShowSuccess] =
    useState(false);

  const [formData, setFormData] =
    useState({

      anonymous: false,

      department: "",

      staff: "",

      subject: "",

      product: "",

      rating: 0,

      feedback: "",

      screenshot: null as File | null

    });

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      let sentiment =
        "neutral";

      if (
        formData.rating >= 4
      ) {

        sentiment =
          "positive";

      } else if (
        formData.rating <= 2
      ) {

        sentiment =
          "negative";

      }

      const payload = {

        username:
          formData.anonymous
            ? "Anonymous"
            : formData.staff ||
              "User",

        department:
          formData.department,

        rating:
          formData.rating,

        message:
          formData.feedback,

        sentiment

      };

      await API.post(
        "/feedback",
        payload
      );

      setShowSuccess(true);

      toast.success(
        "Feedback submitted successfully!"
      );

      setTimeout(() => {

        setFormData({

          anonymous: false,

          department: "",

          staff: "",

          subject: "",

          product: "",

          rating: 0,

          feedback: "",

          screenshot: null

        });

        setShowSuccess(false);

      }, 3000);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to submit feedback"
      );

    }

  };

  return (

    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="max-w-4xl mx-auto"
    >

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-foreground mb-2">

          Submit Feedback

        </h1>

        <p className="text-foreground/60">

          Share your experience and help us improve our services

        </p>

      </div>

      <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/40 overflow-hidden">

        <div className="p-8">

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-8"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="block text-sm font-medium mb-2">

                  Department

                </label>

                <select
                  value={
                    formData.department
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      department:
                        e.target
                          .value
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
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

              </div>

              <div>

                <label className="block text-sm font-medium mb-2">

                  Staff Name

                </label>

                <input
                  type="text"
                  value={
                    formData.staff
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      staff:
                        e.target
                          .value
                    })
                  }
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">

                Subject

              </label>

              <input
                type="text"
                value={
                  formData.subject
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    subject:
                      e.target
                        .value
                  })
                }
                placeholder="Enter feedback subject"
                className="w-full px-4 py-3 rounded-xl border border-border bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-4">

                Rating

              </label>

              <div className="flex gap-2">

                {[1, 2, 3, 4, 5].map(
                  (star) => (

                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          rating:
                            star
                        })
                      }
                      className="transition-transform hover:scale-110"
                    >

                      <Star
                        className={`size-8 ${
                          star <=
                          formData.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />

                    </button>

                  )
                )}

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">

                Feedback Message

              </label>

              <textarea
                value={
                  formData.feedback
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    feedback:
                      e.target
                        .value
                  })
                }
                rows={6}
                placeholder="Write your feedback..."
                className="w-full px-4 py-3 rounded-xl border border-border bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                required
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">

                Upload Screenshot

              </label>

              <label className="flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-2xl p-6 cursor-pointer hover:bg-primary/5 transition-colors">

                <Upload className="size-5" />

                <span>

                  Click to upload

                </span>

                <input
                  type="file"
                  className="hidden"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      screenshot:
                        e.target
                          .files?.[0] ||
                        null
                    })
                  }
                />

              </label>

            </div>

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={
                  formData.anonymous
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    anonymous:
                      e.target
                        .checked
                  })
                }
                className="size-4"
              />

              <span className="text-sm">

                Submit anonymously

              </span>

            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-teal-600 text-white py-4 rounded-2xl font-semibold hover:shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
            >

              {showSuccess ? (

                <>

                  <CheckCircle2 className="size-5" />

                  Submitted Successfully

                </>

              ) : (

                <>

                  <Send className="size-5" />

                  Submit Feedback

                </>

              )}

            </button>

          </form>

        </div>

      </div>

    </motion.div>

  );

}