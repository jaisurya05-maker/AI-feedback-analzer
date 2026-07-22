import { useState, useEffect } from "react";

import { motion } from "motion/react";

import API from "../../api/api";

import {
  Filter,
  Download,
  Calendar,
  BarChart3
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
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const COLORS = [
  "#10b981",
  "#f59e0b",
  "#ef4444"
];

export default function ReportsAnalytics() {

  const [filters, setFilters] =
    useState({

      dateRange: "30days",

      department: "all"

    });

  const [dashboardStats,
  setDashboardStats] =
    useState<any>(null);

  const [feedbacks,
  setFeedbacks] =
    useState<any[]>([]);

  const [users,
  setUsers] =
    useState<any[]>([]);

  useEffect(() => {

    fetchAllData();

  }, []);

  const fetchAllData =
  async () => {

    try {

      const res =
        await API.get(
          "/reports/analytics"
        );

      setDashboardStats({

        positiveReviews:
          res.data
            .positiveReviews,

        neutralReviews:
          res.data
            .neutralReviews,

        negativeReviews:
          res.data
            .negativeReviews

      });

      setFeedbacks(
        res.data.feedbacks
      );

      setUsers(
        res.data.users
      );

    } catch (error) {

      console.log(error);

    }

  };

  const departmentMap: any =
    {};

  feedbacks.forEach(
    (item: any) => {

      const dept =
        item.department;

      if (!dept) return;

      if (
        !departmentMap[dept]
      ) {

        departmentMap[dept] = {

          department: dept,

          positive: 0,

          neutral: 0,

          negative: 0

        };

      }

      if (
        item.sentiment ===
        "positive"
      ) {

        departmentMap[
          dept
        ].positive++;

      }

      else if (
        item.sentiment ===
        "neutral"
      ) {

        departmentMap[
          dept
        ].neutral++;

      }

      else {

        departmentMap[
          dept
        ].negative++;

      }

    }
  );

  const departmentData =
    Object.values(
      departmentMap
    );

  const sentimentData = [

    {
      name: "Positive",

      value:
        dashboardStats
          ?.positiveReviews ||
        0
    },

    {
      name: "Neutral",

      value:
        dashboardStats
          ?.neutralReviews ||
        0
    },

    {
      name: "Negative",

      value:
        dashboardStats
          ?.negativeReviews ||
        0
    }

  ];

  const monthlyComparison =
    feedbacks.map(
      (
        item: any,
        index: number
      ) => ({

        month:
          `F${index + 1}`,

        thisYear:
          item.rating || 0,

        lastYear:
          Math.floor(
            Math.random() * 5
          ) + 1

      })
    );

  return (

    <div className="space-y-6">

      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>

          <h1 className="text-3xl font-bold text-foreground mb-2">

            Reports & Analytics

          </h1>

          <p className="text-foreground/60">

            Real-time feedback analytics and reporting dashboard

          </p>

        </div>

        <button className="px-6 py-3 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center gap-2">

          <Download className="size-5" />

          Export Report

        </button>

      </div>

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

        <div className="flex items-center gap-2 mb-6">

          <Filter className="size-5 text-primary" />

          <h3 className="text-lg font-semibold">

            Filters

          </h3>

        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <div>

            <label className="block text-sm font-medium mb-2">

              <Calendar className="inline size-4 mr-1" />

              Date Range

            </label>

            <select
              value={filters.dateRange}
              onChange={(e) =>
                setFilters({

                  ...filters,

                  dateRange:
                    e.target.value

                })
              }
              className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
            >

              <option value="7days">
                Last 7 Days
              </option>

              <option value="15days">
                Last 15 Days
              </option>

              <option value="30days">
                Last 30 Days
              </option>

              <option value="month">
                This Month
              </option>

            </select>

          </div>

            <select

      
  className="w-full px-4 py-3 bg-white border border-border rounded-xl"
>

  <option value="All Departments">

    All Departments

  </option>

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

  <option value="B.Com">

    B.Com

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

      </motion.div>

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

          <div className="flex items-center gap-2 mb-6">

            <BarChart3 className="size-5 text-primary" />

            <h3 className="text-xl font-semibold">

              Department-wise Analytics

            </h3>

          </div>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart
              data={departmentData}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="department" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="positive"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="neutral"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="negative"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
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

                {sentimentData.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index
                        ]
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

          Feedback Ratings Trend

        </h3>

        <ResponsiveContainer width="100%" height={350}>

          <AreaChart
            data={monthlyComparison}
          >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Area
              type="monotone"
              dataKey="thisYear"
              stroke="#0d9488"
              fill="#0d9488"
              fillOpacity={0.6}
            />

            <Area
              type="monotone"
              dataKey="lastYear"
              stroke="#94a3b8"
              fill="#94a3b8"
              fillOpacity={0.3}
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

          User Performance Analytics

        </h3>

        <div className="space-y-4">

          {users.map(
            (
              user: any,
              index: number
            ) => (

              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white/60 rounded-xl border border-border"
              >

                <div className="size-12 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white font-semibold">

                  {user.name
                    ?.split(" ")
                    .map(
                      (n: string) =>
                        n[0]
                    )
                    .join("")}

                </div>

                <div className="flex-1">

                  <div className="flex items-center justify-between mb-2">

                    <span className="font-medium">

                      {user.name}

                    </span>

                    <span className="text-sm text-foreground/60">

                      {
                        user.feedbacks || 0
                      }{" "}
                      feedbacks

                    </span>

                  </div>

                  <div className="flex items-center gap-3">

                    <div className="flex-1 h-2 bg-foreground/10 rounded-full overflow-hidden">

                      <div
                        className="h-full bg-gradient-to-r from-primary to-teal-600 rounded-full"
                        style={{
                          width: `${
                            Math.floor(
                              Math.random() * 40
                            ) + 60
                          }%`
                        }}
                      />

                    </div>

                    <span className="text-sm font-bold text-primary">

                      {
                        Math.floor(
                          Math.random() * 40
                        ) + 60
                      }%

                    </span>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </motion.div>

    </div>

  );

}