import { useEffect, useState } from "react";
import { motion } from "motion/react";

import API from "../../api/api";

import {
  Mail,
  AlertTriangle,
  CheckCircle2,
  Info,
  Star,
  X
} from "lucide-react";

export default function Notifications() {

  const [data, setData] = useState<any>(null);

  useEffect(() => {

    fetchNotifications();

  }, []);

  const fetchNotifications = async () => {

    try {

      const res = await API.get("/notifications");

      setData(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const markAsRead = (id: number) => {

    const updated = {
      ...data,
      notifications: data.notifications.map((n: any) =>
        n.id === id
          ? { ...n, read: true }
          : n
      )
    };

    setData(updated);

  };

  const clearAll = () => {

    setData({
      ...data,
      notifications: []
    });

  };

  const deleteNotification = (id: number) => {

    const updated = {
      ...data,
      notifications: data.notifications.filter(
        (n: any) => n.id !== id
      )
    };

    setData(updated);

  };

  const markAllRead = () => {

    const updated = {
      ...data,
      notifications: data.notifications.map((n: any) => ({
        ...n,
        read: true
      }))
    };

    setData(updated);

  };

  const getIcon = (type: string) => {

    switch (type) {

      case "alert":
        return AlertTriangle;

      case "success":
        return CheckCircle2;

      case "info":
        return Info;

      case "prediction":
        return Star;

      case "mail":
        return Mail;

      default:
        return Info;

    }

  };

  const getColor = (type: string) => {

    switch (type) {

      case "alert":
        return "from-rose-500 to-red-600";

      case "success":
        return "from-emerald-500 to-green-600";

      case "info":
        return "from-blue-500 to-cyan-600";

      case "prediction":
        return "from-violet-500 to-purple-600";

      case "mail":
        return "from-amber-500 to-orange-600";

      default:
        return "from-primary to-teal-600";

    }

  };

  if (!data) {

    return (
      <div className="text-center py-20 text-xl">
        Loading Notifications...
      </div>
    );

  }

  return (
    <div className="space-y-6 overflow-x-hidden">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-foreground mb-2">
            Notifications
          </h1>

          <p className="text-foreground/60">
            Stay updated with alerts and important updates
          </p>

        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={markAllRead}
            className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-border rounded-xl hover:bg-white transition-all font-medium"
          >

            Mark All as Read

          </button>

          <button
            onClick={clearAll}
            className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-border rounded-xl hover:bg-white transition-all font-medium"
          >

            Clear All

          </button>

        </div>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
      >

        <div className="space-y-3">

          {data.notifications.map(
            (notification: any, index: number) => {

              const Icon = getIcon(notification.type);

              return (

                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border transition-all hover:shadow-md ${
                    notification.read
                      ? "bg-white/40 border-border"
                      : "bg-white/80 border-primary/30 shadow-sm"
                  }`}
                >

                  {!notification.read && (
                    <div className="absolute top-4 left-2 size-2 bg-primary rounded-full" />
                  )}

                  <div
                    className={`size-12 rounded-xl bg-gradient-to-br ${getColor(
                      notification.type
                    )} flex items-center justify-center flex-shrink-0`}
                  >

                    <Icon className="size-6 text-white" />

                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="flex items-start justify-between gap-2 mb-1">

                      <h4 className="font-semibold text-foreground">
                        {notification.title}
                      </h4>

                      <button
                        onClick={() =>
                          deleteNotification(notification.id)
                        }
                        className="p-1 hover:bg-foreground/10 rounded-lg transition-colors"
                      >

                        <X className="size-4 text-foreground/40" />

                      </button>

                    </div>

                    <p className="text-sm text-foreground/70 mb-2">
                      {notification.message}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-foreground/50">

                      <span>{notification.time}</span>

                      {!notification.read && (

                        <button
                          onClick={() =>
                            markAsRead(notification.id)
                          }
                          className="text-primary hover:underline font-medium"
                        >

                          Mark as read

                        </button>

                      )}

                    </div>

                  </div>

                </motion.div>

              );

            }
          )}

        </div>

      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
      >

        <h3 className="text-xl font-semibold mb-6">
          Notification Preferences
        </h3>

        <div className="space-y-4">

          {data.preferences.map(
            (pref: any, index: number) => (

              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-border"
              >

                <div>

                  <h4 className="font-medium mb-1">
                    {pref.title}
                  </h4>

                  <p className="text-sm text-foreground/60">
                    {pref.description}
                  </p>

                </div>

                <label className="relative inline-block w-12 h-6 cursor-pointer">

                  <input
                    type="checkbox"
                    className="sr-only peer"
                    defaultChecked={pref.enabled}
                  />

                  <div className="w-12 h-6 bg-foreground/20 rounded-full peer peer-checked:bg-primary transition-colors"></div>

                  <div className="absolute left-1 top-1 size-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>

                </label>

              </div>

            )
          )}

        </div>

      </motion.div>

    </div>
  );
}