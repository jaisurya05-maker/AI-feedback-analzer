import { motion } from "motion/react";
import { useEffect, useState } from "react";
import API from "../../api/api";

import {
  TrendingUp,
  ThumbsUp,
  Meh,
  ThumbsDown,
  Star,
  Users,
  AlertCircle,
  Award,
  ArrowUp,
  ArrowDown
} from "lucide-react";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";

export default function Dashboard() {

  const [stats, setStats] =
    useState<any>(null);

  const [feedbacks, setFeedbacks] =
    useState<any[]>([]);

  useEffect(() => {

    fetchDashboardStats();
    fetchFeedbacks();

  }, []);

  const fetchDashboardStats =
    async () => {

      try {

        const res =
          await API.get(
            "/dashboard/stats"
          );

        setStats(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  const fetchFeedbacks =
    async () => {

      try {

        const res =
          await API.get(
            "/feedback"
          );

        setFeedbacks(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  const statsCards = [
    {
      title: "Total Feedback",
      value:
        stats?.totalFeedback || 0,
      change: "+12.5%",
      icon: TrendingUp,
      color:
        "from-primary to-teal-600"
    },

    {
      title: "Positive Reviews",
      value:
        stats?.positiveReviews || 0,
      change: "+8.2%",
      icon: ThumbsUp,
      color:
        "from-emerald-500 to-green-600"
    },

    {
      title: "Neutral Reviews",
      value:
        stats?.neutralReviews || 0,
      change: "-2.4%",
      icon: Meh,
      color:
        "from-amber-500 to-orange-600"
    },

    {
      title: "Negative Reviews",
      value:
        stats?.negativeReviews || 0,
      change: "-15.3%",
      icon: ThumbsDown,
      color:
        "from-rose-500 to-red-600"
    },

    {
      title: "Satisfaction Score",
      value:
        stats?.satisfactionScore || 0,
      change: "+0.3",
      icon: Star,
      color:
        "from-violet-500 to-purple-600"
    },

    {
      title: "Active Users",
      value:
        stats?.activeUsers || 0,
      change: "+18.7%",
      icon: Users,
      color:
        "from-blue-500 to-cyan-600"
    }
  ];

  const monthlyData =
    feedbacks.map(
      (
        item: any,
        index: number
      ) => ({

        month: `F${index + 1}`,

        positive:
          item.sentiment
            ?.toLowerCase() ===
          "positive"
            ? 1
            : 0,

        neutral:
          item.sentiment
            ?.toLowerCase() ===
          "neutral"
            ? 1
            : 0,

        negative:
          item.sentiment
            ?.toLowerCase() ===
          "negative"
            ? 1
            : 0,
      })
    );

  const sentimentData = [
    {
      name: "Positive",
      value:
        stats?.positiveReviews || 0,
      color: "#10b981"
    },

    {
      name: "Neutral",
      value:
        stats?.neutralReviews || 0,
      color: "#f59e0b"
    },

    {
      name: "Negative",
      value:
        stats?.negativeReviews || 0,
      color: "#ef4444"
    }
  ];

  const departmentMap: any = {};

feedbacks.forEach((item: any) => {

  const dept =
    item.department?.trim();

  if (!dept) return;

  if (!departmentMap[dept]) {

    departmentMap[dept] = 0;

  }

  departmentMap[dept] += 1;

});

const departmentData =
  Object.keys(departmentMap).map(
    (dept) => ({
      department: dept,
      score: departmentMap[dept]
    })
  );

  const aiSuggestions = [
    {
      id: 1,
      title:
        "Improve IT Response Time",
      priority: "high",
      impact:
        "High satisfaction boost expected"
    },

    {
      id: 2,
      title:
        "Enhance Onboarding Process",
      priority: "medium",
      impact:
        "Reduce neutral feedback by 15%"
    },

    {
      id: 3,
      title:
        "Team Communication Workshop",
      priority: "medium",
      impact:
        "Improve cross-department collaboration"
    }
  ];

  return (

    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-foreground mb-2">

            Dashboard

          </h1>

          <p className="text-foreground/60">

            Welcome back!
            Here's your analytics overview

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {statsCards.map(
          (stat, index) => (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.4,
                delay:
                  index * 0.05
              }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
            >

              <div className="flex items-start justify-between mb-4">

                <div
                  className={`size-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                >

                  <stat.icon className="size-6 text-white" />

                </div>

                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                    stat.change.startsWith(
                      "+"
                    )
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >

                  {stat.change.startsWith(
                    "+"
                  ) ? (

                    <ArrowUp className="size-3" />

                  ) : (

                    <ArrowDown className="size-3" />

                  )}

                  {stat.change}

                </div>

              </div>

              <div className="text-3xl font-bold text-foreground mb-1">

                {stat.value}

              </div>

              <div className="text-sm text-foreground/60">

                {stat.title}

              </div>

            </motion.div>

          )
        )}

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
        >

          <h3 className="text-xl font-semibold mb-6">

            Monthly Feedback Trend

          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <AreaChart
              data={monthlyData}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="positive"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
              />

              <Area
                type="monotone"
                dataKey="neutral"
                stackId="1"
                stroke="#f59e0b"
                fill="#f59e0b"
              />

              <Area
                type="monotone"
                dataKey="negative"
                stackId="1"
                stroke="#ef4444"
                fill="#ef4444"
              />

            </AreaChart>

          </ResponsiveContainer>

        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
        >

          <h3 className="text-xl font-semibold mb-6">

            Sentiment Distribution

          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <PieChart>

              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >

                {sentimentData.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell
                      key={index}
                      fill={
                        entry.color
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </motion.div>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
        >

          <h3 className="text-xl font-semibold mb-6">

            Top Performing Departments

          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart
              data={
                departmentData
              }
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="department" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="score"
                fill="#0d9488"
                radius={[
                  8,
                  8,
                  0,
                  0
                ]}
              />

            </BarChart>

          </ResponsiveContainer>

        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
        >

          <h3 className="text-xl font-semibold mb-6">

            Recent Feedback

          </h3>

          <div className="space-y-4">

            {feedbacks
              .slice()
              .reverse()
              .slice(0, 5)
              .map(
                (item: any) => (

                  <div
                    key={item._id}
                    className="flex items-start gap-3 p-4 bg-white/60 rounded-xl border border-white/40"
                  >

                    <div className="size-12 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white font-semibold">

                      {item.department?.charAt(
                        0
                      )}

                    </div>

                    <div className="flex-1">

                      <div className="flex items-center justify-between mb-1">

                        <div>

                          <h4 className="font-semibold text-sm">

                            {
                              item.username
                            }

                          </h4>

                          <p className="text-xs text-foreground/60">

                            {
                              item.department
                            }

                          </p>

                          <p className="text-xs text-primary font-medium">

                             {
                             item.subject}

                          </p>
                        </div>

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.sentiment
                              ?.toLowerCase() ===
                            "positive"
                              ? "bg-emerald-100 text-emerald-700"
                              : item.sentiment
                                  ?.toLowerCase() ===
                                "neutral"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >

                          {
                            item.sentiment
                          }

                        </span>

                      </div>

                      <p className="text-sm text-foreground/70">

                        {item.message ||
                          item.feedback}

                      </p>

                    </div>

                  </div>

                )
              )}

          </div>

        </motion.div>

      </div>

      <motion.div className="bg-gradient-to-br from-primary/10 to-teal-50 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-primary/20">

        <div className="flex items-center gap-2 mb-6">

          <Award className="size-6 text-primary" />

          <h3 className="text-xl font-semibold">

            AI-Powered Suggestions

          </h3>

        </div>

        <div className="grid md:grid-cols-3 gap-4">

          {aiSuggestions.map(
            (suggestion) => (

              <div
                key={
                  suggestion.id
                }
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/60"
              >

                <div className="flex items-center gap-2 mb-3">

                  <AlertCircle className="size-5 text-primary" />

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      suggestion.priority ===
                      "high"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >

                    {
                      suggestion.priority
                    }

                  </span>

                </div>

                <h4 className="font-semibold mb-2">

                  {suggestion.title}

                </h4>

                <p className="text-sm text-foreground/70">

                  {suggestion.impact}

                </p>

              </div>

            )
          )}

        </div>

      </motion.div>

    </div>
  );
}