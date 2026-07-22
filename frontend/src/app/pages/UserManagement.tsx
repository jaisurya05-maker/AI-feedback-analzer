import { useEffect, useState } from "react";
import { motion } from "motion/react";

import API from "../../api/api";

import {
  Users,
  UserPlus,
  Search,
  MoreVertical,
  Shield,
  Ban,
  Edit,
  Trash2
} from "lucide-react";

export default function UserManagement() {

  const [data, setData] = useState<any>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [roleFilter, setRoleFilter] =
    useState("All Roles");

  const [statusFilter, setStatusFilter] =
    useState("All Status");

  const [showAddUser, setShowAddUser] =
    useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
    department: ""
  });

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const res = await API.get("/users");

      setData(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const deleteUser = async (
  id: string
) => {

  try {

    await API.delete(
      `/users/${id}`
    );

    fetchUsers();

  } catch (error) {

    console.log(error);

  }

};

  const toggleStatus = (id: number) => {

    const updated = {
      ...data,
      users: data.users.map((user: any) =>

        user.id === id
          ? {
              ...user,
              status:
                user.status === "active"
                  ? "inactive"
                  : "active"
            }
          : user
      )
    };

    setData(updated);

  };

const addUser = async () => {

  try {

    if (
      !newUser.name ||
      !newUser.email ||
      !newUser.role ||
      !newUser.department
    ) {

      alert(
        "Please fill all fields"
      );

      return;

    }
await API.post(
  "/users",
  {

    name:
      newUser.name,

    email:
      newUser.email,

    password:
      "123456",

    role:
      newUser.role,

    department:
      newUser.department,

    status:
      "active"

  }
);

    fetchUsers();

    setShowAddUser(false);

    setNewUser({

      name: "",
      email: "",
      role: "",
      department: ""

    });

  } catch (error) {

    console.log(error);

  }

};

  const getRoleBadgeColor = (role: string) => {

    switch (role) {

      case "Admin":
        return "bg-rose-100 text-rose-700";

      case "HOD":
        return "bg-violet-100 text-violet-700";

      case "Product Manager":
        return "bg-blue-100 text-blue-700";

      case "Staff":
        return "bg-amber-100 text-amber-700";

      default:
        return "bg-gray-100 text-gray-700";

    }

  };

  if (!data) {

    return (
      <div className="text-center py-20 text-xl">
        Loading Users...
      </div>
    );

  }

  const filteredUsers = data.users.filter(
    (user: any) => {

      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesRole =
        roleFilter === "All Roles" ||
        user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        user.status.toLowerCase() ===
          statusFilter.toLowerCase();

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus
      );

    }
  );

  return (
    <div className="space-y-6 overflow-x-hidden">

      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>

          <h1 className="text-3xl font-bold text-foreground mb-2">
            User Management
          </h1>

          <p className="text-foreground/60">
            Manage users, roles, and permissions
          </p>

        </div>

        <button
          onClick={() =>
            setShowAddUser(true)
          }
          className="px-6 py-3 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold flex items-center gap-2"
        >

          <UserPlus className="size-5" />

          Add New User

        </button>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {[
          {
            label: "Total Users",
            count: data.stats.total,
            color: "from-primary to-teal-600",
            icon: Users
          },

          {
            label: "Active",
            count: data.stats.active,
            color:
              "from-emerald-500 to-green-600",
            icon: Users
          },

          {
            label: "Inactive",
            count: data.stats.inactive,
            color:
              "from-amber-500 to-orange-600",
            icon: Ban
          },

          {
            label: "Admins",
            count: data.stats.admins,
            color:
              "from-rose-500 to-red-600",
            icon: Shield
          }

        ].map((stat, index) => (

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
              delay: 0.05 * index
            }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg`}
          >

            <div className="flex items-center justify-between mb-3">

              <stat.icon className="size-8" />

            </div>

            <div className="text-3xl font-bold mb-1">
              {stat.count}
            </div>

            <div className="text-sm opacity-90">
              {stat.label}
            </div>

          </motion.div>

        ))}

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

        <div className="flex flex-wrap items-center gap-4 mb-6">

          <div className="relative flex-1 min-w-[250px]">

            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
              placeholder="Search users..."
              className="w-full pl-12 pr-4 py-3 bg-white/60 border border-border rounded-xl"
            />

          </div>

          <select
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(
                e.target.value
              )
            }
            className="px-4 py-3 bg-white/60 border border-border rounded-xl"
          >

            <option>
              All Roles
            </option>

            <option>
              Admin
            </option>

            <option>
              User
            </option>

            <option>
              HOD
            </option>

            <option>
              Staff
            </option>

          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="px-4 py-3 bg-white/60 border border-border rounded-xl"
          >

            <option>
              All Status
            </option>

            <option>
              Active
            </option>

            <option>
              Inactive
            </option>

          </select>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead>

              <tr className="border-b border-border">

                <th className="text-left py-3 px-4">
                  User
                </th>

                <th className="text-left py-3 px-4">
                  Role
                </th>

                <th className="text-left py-3 px-4">
                  Department
                </th>

                <th className="text-left py-3 px-4">
                  Status
                </th>

                <th className="text-left py-3 px-4">
                  Feedbacks
                </th>

                <th className="text-left py-3 px-4">
                  Joined
                </th>

                <th className="text-left py-3 px-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredUsers.map(
                (
                  user: any,
                  index: number
                ) => (

                  <motion.tr
                    key={user.id}
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay:
                        0.05 * index
                    }}
                    className="border-b border-border/50 hover:bg-white/40 transition-colors"
                  >

                    <td className="py-4 px-4">

                      <div className="flex items-center gap-3">

                        <div className="size-10 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white font-semibold">

                          {user.name
                            .split(" ")
                            .map(
                              (
                                n: string
                              ) =>
                                n[0]
                            )
                            .join("")}

                        </div>

                        <div>

                          <div className="font-medium">
                            {user.name}
                          </div>

                          <div className="text-sm text-foreground/60">
                            {user.email}
                          </div>

                        </div>

                      </div>

                    </td>

                    <td className="py-4 px-4">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(
                          user.role
                        )}`}
                      >

                        {user.role}

                      </span>

                    </td>

                    <td className="py-4 px-4">
                      {user.department}
                    </td>

                    <td className="py-4 px-4">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.status ===
                          "active"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >

                        {user.status}

                      </span>

                    </td>

                    <td className="py-4 px-4">
                      {user.feedbacks}
                    </td>

                    <td className="py-4 px-4 text-sm">
                      {user.joined}
                    </td>

                    <td className="py-4 px-4">

                      <div className="flex items-center gap-2">

                        <button className="p-2 hover:bg-primary/10 rounded-lg">

                          <Edit className="size-4 text-primary" />

                        </button>

                        <button
                          onClick={() =>
                            toggleStatus(
                              user.id
                            )
                          }
                          className="p-2 hover:bg-amber-100 rounded-lg"
                        >

                          <Ban className="size-4 text-amber-600" />

                        </button>

                        <button
                          onClick={() =>
                            deleteUser(
                              user.id
                            )
                          }
                          className="p-2 hover:bg-rose-100 rounded-lg"
                        >

                          <Trash2 className="size-4 text-rose-600" />

                        </button>

                        <button className="p-2 hover:bg-foreground/10 rounded-lg">

                          <MoreVertical className="size-4 text-foreground/40" />

                        </button>

                      </div>

                    </td>

                  </motion.tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </motion.div>

      {showAddUser && (

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-6"
          onClick={() =>
            setShowAddUser(false)
          }
        >

          <motion.div
            initial={{
              scale: 0.9,
              y: 20
            }}
            animate={{
              scale: 1,
              y: 0
            }}
            onClick={(e) =>
              e.stopPropagation()
            }
            className="bg-white/90 rounded-3xl p-8 shadow-2xl max-w-md w-full"
          >

            <h3 className="text-2xl font-bold mb-6">
              Add New User
            </h3>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Full Name"
                value={newUser.name}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    name:
                      e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    email:
                      e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
              />

              <select
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    role:
                      e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
              >

                <option value="">
                  Select Role
                </option>

                <option>
                  User
                </option>

                <option>
                  Admin
                </option>

                <option>
                  HOD
                </option>

                <option>
                  Staff
                </option>

              </select>

              <select
                value={
                  newUser.department
                }
                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    department:
                      e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-white/60 border border-border rounded-xl"
              >

                <option value="">
                  Select Department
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

              <div className="flex gap-3 pt-4">

                <button
                  onClick={() =>
                    setShowAddUser(false)
                  }
                  className="flex-1 py-3 bg-white border border-border rounded-xl font-semibold"
                >

                  Cancel

                </button>

                <button
                  onClick={addUser}
                  className="flex-1 py-3 bg-gradient-to-r from-primary to-teal-600 text-white rounded-xl font-semibold"
                >

                  Add User

                </button>

              </div>

            </div>

          </motion.div>

        </motion.div>

      )}

    </div>
  );
}