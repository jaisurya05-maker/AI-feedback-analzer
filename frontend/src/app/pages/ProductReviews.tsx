
import { useState } from "react";
import { motion } from "motion/react";
import API from "../../api/api";

import {
  Package,
  Upload,
  FileText,
  Brain,
  TrendingUp,
  AlertTriangle,
  ThumbsUp,
  Star
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function ProductReviews() {

  const [productName, setProductName] = useState("");

  const [reviews, setReviews] = useState("");

  const [analyzed, setAnalyzed] = useState(false);

  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {

    try {

      const res = await API.post(
        "/product-reviews/analyze",
        {
          productName,
          reviews,
        }
      );

      setResult(res.data);

      setAnalyzed(true);

    } catch (error) {

      console.log(error);

      alert("Analysis failed");

    }

  };

  const sentimentData = result
    ? [
        {
          name: "Positive",
          value: result.positive,
          color: "#10b981"
        },
        {
          name: "Neutral",
          value: result.neutral,
          color: "#f59e0b"
        },
        {
          name: "Negative",
          value: result.negative,
          color: "#ef4444"
        }
      ]
    : [];

  const ratingData = [
    { rating: "5 Star", count: 145 },
    { rating: "4 Star", count: 89 },
    { rating: "3 Star", count: 42 },
    { rating: "2 Star", count: 18 },
    { rating: "1 Star", count: 12 }
  ];

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold text-foreground mb-2">
          Product Review Analyzer
        </h1>

        <p className="text-foreground/60">
          Analyze customer reviews using AI-powered sentiment analysis
        </p>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
      >

        <div className="space-y-6">

          <div>

            <label className="block text-sm font-medium text-foreground mb-2">

              <Package className="inline size-4 mr-1" />

              Product Name

            </label>

            <input
              type="text"
              value={productName}
              onChange={(e) =>
                setProductName(e.target.value)
              }
              className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl"
              placeholder="e.g., iPhone 15 Pro"
            />

          </div>

          <div>

            <label className="block text-sm font-medium text-foreground mb-2">

              <FileText className="inline size-4 mr-1" />

              Paste Product Reviews

            </label>

            <textarea
              value={reviews}
              onChange={(e) =>
                setReviews(e.target.value)
              }
              className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-border rounded-xl min-h-[200px]"
              placeholder="Paste customer reviews here..."
            />

          </div>

          <button
            onClick={handleAnalyze}
            className="w-full py-4 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
          >

            <Brain className="size-5" />

            Analyze Reviews with AI

          </button>

        </div>

      </motion.div>

      {analyzed && result && (

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">

              <div className="flex items-center justify-between mb-3">

                <ThumbsUp className="size-8" />

                <TrendingUp className="size-5" />

              </div>

              <div className="text-3xl font-bold mb-1">
                {result.positive}
              </div>

              <div className="text-sm opacity-90">
                Positive Reviews
              </div>

            </div>

            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">

              <div className="flex items-center justify-between mb-3">

                <Package className="size-8" />

              </div>

              <div className="text-3xl font-bold mb-1">
                {result.neutral}
              </div>

              <div className="text-sm opacity-90">
                Neutral Reviews
              </div>

            </div>

            <div className="bg-gradient-to-br from-rose-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">

              <div className="flex items-center justify-between mb-3">

                <AlertTriangle className="size-8" />

              </div>

              <div className="text-3xl font-bold mb-1">
                {result.negative}
              </div>

              <div className="text-sm opacity-90">
                Negative Reviews
              </div>

            </div>

            <div className="bg-gradient-to-br from-primary to-teal-600 rounded-2xl p-6 text-white shadow-lg">

              <div className="flex items-center justify-between mb-3">

                <Star className="size-8" />

              </div>

              <div className="text-3xl font-bold mb-1">
                {result.totalReviews}
              </div>

              <div className="text-sm opacity-90">
                Total Reviews
              </div>

            </div>

          </div>

          <div className="grid lg:grid-cols-2 gap-6">

            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40">

              <h3 className="text-xl font-semibold mb-6">
                Sentiment Distribution
              </h3>

              <ResponsiveContainer width="100%" height={300}>

                <PieChart>

                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >

                    {sentimentData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={entry.color}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

            <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40">

              <h3 className="text-xl font-semibold mb-6">
                Rating Distribution
              </h3>

              <ResponsiveContainer width="100%" height={300}>

                <BarChart
                  data={ratingData}
                  layout="vertical"
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis type="number" />

                  <YAxis
                    dataKey="rating"
                    type="category"
                  />

                  <Tooltip />

                  <Bar
                    dataKey="count"
                    fill="#0d9488"
                    radius={[0, 8, 8, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40">

            <h3 className="text-xl font-semibold mb-6">
              AI Review Results
            </h3>

            <div className="space-y-3">

              {result.reviews.map(
                (item: any, index: number) => (

                  <div
                    key={index}
                    className={`p-4 rounded-xl border ${
                      item.sentiment === "positive"
                        ? "bg-emerald-50 border-emerald-200"
                        : item.sentiment === "neutral"
                        ? "bg-amber-50 border-amber-200"
                        : "bg-rose-50 border-rose-200"
                    }`}
                  >

                    <div className="flex items-center justify-between mb-2">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.sentiment === "positive"
                            ? "bg-emerald-200 text-emerald-800"
                            : item.sentiment === "neutral"
                            ? "bg-amber-200 text-amber-800"
                            : "bg-rose-200 text-rose-800"
                        }`}
                      >
                        {item.sentiment}
                      </span>

                    </div>

                    <p className="text-sm">
                      {item.review}
                    </p>

                  </div>

                )
              )}

            </div>

          </div>

        </motion.div>

      )}

    </div>
  );
}