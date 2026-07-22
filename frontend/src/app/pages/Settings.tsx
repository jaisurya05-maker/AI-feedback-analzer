import {
  useState,
  useEffect
} from "react";

import { motion } from "motion/react";

import {
  User,
  Lock,
  Bell,
  Globe,
  Palette
} from "lucide-react";

import { toast } from "sonner";

export default function Settings() {

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const savedLanguage =
    localStorage.getItem(
      "language"
    ) || "English";

  const savedCompactMode =
    JSON.parse(
      localStorage.getItem(
        "compactMode"
      ) || "false"
    );

  const [profileImage,
setProfileImage] =
useState(

  localStorage.getItem(
    "profileImage"
  ) || ""

);
  const [activeTab,
  setActiveTab] =
    useState("profile");

  const [settings,
  setSettings] =
    useState<any>({
      fullName:
        user?.name || "",

      email:
        user?.email || "",

      organization:
        "Feedback Analyzer",

      role:
        user?.role || "User",

      bio: "",

      language:
        savedLanguage,

      compactMode:
        savedCompactMode,

      emailNotifications: true,

      twoFactorAuth: false,
    });

  useEffect(() => {

    localStorage.setItem(
      "language",
      settings.language
    );

    localStorage.setItem(
      "compactMode",

      JSON.stringify(
        settings.compactMode
      )
    );

    if (
      settings.language ===
      "Tamil"
    ) {

      document.body.style.fontFamily =
        "'Noto Sans Tamil', sans-serif";

    }

    else {

      document.body.style.fontFamily =
        "sans-serif";

    }

    if (
      settings.compactMode
    ) {

      document.body.classList.add(
        "compact-mode"
      );

    }

    else {

      document.body.classList.remove(
        "compact-mode"
      );

    }

  }, [
    settings.language,
    settings.compactMode
  ]);

 const handleImageUpload =
  (e: any) => {

    const file =
      e.target.files[0];

    if (file) {

      const reader =
        new FileReader();

      reader.onloadend =
        () => {

          const image =
            reader.result as string;

          setProfileImage(
            image
          );

          localStorage.setItem(
            "profileImage",
            image
          );

        };

      reader.readAsDataURL(
        file
      );

    }

  };

  const saveSettings =
    async () => {

      localStorage.setItem(
        "user",

        JSON.stringify({
          ...user,

          name:
            settings.fullName,

          email:
            settings.email,

          role:
            settings.role,
        })
      );

      toast.success(
        "Settings saved successfully"
      );

      window.location.reload();

    };

  const updatePassword =
    () => {

      toast.success(
        "Password updated successfully"
      );

    };

  const tabs = [

    {
      id: "profile",
      label: "Profile",
      icon: User
    },

    {
      id: "security",
      label: "Security",
      icon: Lock
    },

    {
      id: "notifications",
      label: "Notifications",
      icon: Bell
    },

    {
      id: "preferences",
      label: "Preferences",
      icon: Palette
    }

  ];

  return (

    <div className="space-y-6 overflow-x-hidden">

      <div>

        <h1 className="text-3xl font-bold text-foreground mb-2">

          Settings

        </h1>

        <p className="text-foreground/60">

          Manage your account settings and preferences

        </p>

      </div>

      <div className="grid lg:grid-cols-4 gap-6">

        <motion.div
          initial={{
            opacity: 0,
            x: -20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          className="lg:col-span-1"
        >

          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/40 space-y-2">

            {tabs.map((tab) => (

              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(tab.id)
                }
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-primary to-teal-600 text-white shadow-md"
                    : "hover:bg-white/60 text-foreground/70"
                }`}
              >

                <tab.icon className="size-5" />

                <span className="font-medium">

                  {tab.label}

                </span>

              </button>

            ))}

          </div>

        </motion.div>

        <div className="lg:col-span-3">

          {activeTab === "profile" && (

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
            >

              <h2 className="text-2xl font-bold mb-6">

                Profile Settings

              </h2>

              <div className="space-y-6">

                <div className="flex items-center gap-6 flex-wrap">

                  <div className="size-24 rounded-full overflow-hidden bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">

                    {profileImage ? (

                      <img
                        src={profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />

                    ) : (

                      <span className="text-white text-4xl font-bold">

                        {user?.name?.charAt(0)}

                      </span>

                    )}

                  </div>

                  <div>

                    <label className="px-6 py-2.5 bg-primary text-white rounded-xl font-medium mb-2 inline-block cursor-pointer hover:opacity-90 transition-all">

                      Change Photo

                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleImageUpload}
                      />

                    </label>

                    <p className="text-sm text-foreground/60 mt-2">

                      JPG, PNG or GIF. Max size 5MB

                    </p>

                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  <div>

                    <label className="block text-sm font-medium mb-2">

                      Full Name

                    </label>

                    <input
                      type="text"
                      value={settings.fullName}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          fullName: e.target.value
                        })
                      }
                      className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                    />

                  </div>

                  <div>

                    <label className="block text-sm font-medium mb-2">

                      Email Address

                    </label>

                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          email: e.target.value
                        })
                      }
                      className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                    />

                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  <div>

                    <label className="block text-sm font-medium mb-2">

                      Organization

                    </label>

                    <input
                      type="text"
                      value={settings.organization}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          organization: e.target.value
                        })
                      }
                      className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                    />

                  </div>

                  <div>

                    <label className="block text-sm font-medium mb-2">

                      Role

                    </label>

                    <select
                      value={settings.role}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          role: e.target.value
                        })
                      }
                      className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                    >

                      <option>Admin</option>
                      <option>User</option>
                      <option>HOD</option>
                      <option>Staff</option>

                    </select>

                  </div>

                </div>

                <div>

                  <label className="block text-sm font-medium mb-2">

                    Bio

                  </label>

                  <textarea
                    value={settings.bio}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        bio: e.target.value
                      })
                    }
                    className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl min-h-[120px]"
                  />

                </div>

                <button
                  onClick={saveSettings}
                  className="px-8 py-3 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl font-semibold"
                >

                  Save Changes

                </button>

              </div>

            </motion.div>

          )}

          {activeTab === "security" && (

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
            >

              <h2 className="text-2xl font-bold mb-6">

                Security Settings

              </h2>

              <div className="space-y-5">

                <input
                  type="password"
                  placeholder="Current Password"
                  className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                />

                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                />

                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
                />

                <button
                  onClick={updatePassword}
                  className="px-8 py-3 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl font-semibold"
                >

                  Update Password

                </button>

              </div>

            </motion.div>

          )}

          {activeTab === "notifications" && (

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
            >

              <h2 className="text-2xl font-bold mb-6">

                Notification Settings

              </h2>

              <div className="space-y-5">

                <div className="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-border">

                  <div>

                    <h4 className="font-semibold">

                      Email Notifications

                    </h4>

                    <p className="text-sm text-foreground/60">

                      Receive email alerts and updates

                    </p>

                  </div>

                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        emailNotifications:
                          e.target.checked
                      })
                    }
                    className="size-5"
                  />

                </div>

                <div className="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-border">

                  <div>

                    <h4 className="font-semibold">

                      Two Factor Authentication

                    </h4>

                    <p className="text-sm text-foreground/60">

                      Add extra security to your account

                    </p>

                  </div>

                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        twoFactorAuth:
                          e.target.checked
                      })
                    }
                    className="size-5"
                  />

                </div>

              </div>

            </motion.div>

          )}

          {activeTab === "preferences" && (

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 shadow-lg border border-white/40"
            >

              <h2 className="text-2xl font-bold mb-6">

                Preferences

              </h2>

              <div className="space-y-6">

                <div>

  <label className="block text-sm font-medium mb-2">

    <Globe className="inline size-4 mr-1" />

    Language

  </label>

  <input
    type="text"
    value="English"
    disabled
    className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl cursor-not-allowed"
  />

</div>
                <div className="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-border">

                  <div>

                    <h4 className="font-semibold mb-1">

                      Compact Mode

                    </h4>

                    <p className="text-sm text-foreground/60">

                      Show more content in less space

                    </p>

                  </div>

                  <input
                    type="checkbox"
                    checked={settings.compactMode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        compactMode:
                          e.target.checked
                      })
                    }
                    className="size-5"
                  />

                </div>

              </div>

            </motion.div>

          )}

        </div>

      </div>

    </div>

  );

}