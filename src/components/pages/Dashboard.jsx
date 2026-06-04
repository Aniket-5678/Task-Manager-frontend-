import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
const [currentPage, setCurrentPage] = useState(1);
const tasksPerPage = 6;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [editingTask, setEditingTask] = useState(null);

  const token = localStorage.getItem("token");

  const API = "https://task-manager-jgse.onrender.com/api/tasks";

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(API, config);
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setFormData({
      title: "",
      description: "",
    });
    setShowModal(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);

    setFormData({
      title: task.title,
      description: task.description,
    });

    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await axios.put(
          `${API}/${editingTask._id}`,
          formData,
          config
        );
      } else {
        await axios.post(API, formData, config);
      }

      fetchTasks();
      setShowModal(false);

      setFormData({
        title: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await axios.delete(`${API}/${id}`, config);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (id) => {
    try {
      await axios.patch(`${API}/${id}/status`, {}, config);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All"
        ? true
        : task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });


  // Pagination logic
const indexOfLastTask = currentPage * tasksPerPage;
const indexOfFirstTask = indexOfLastTask - tasksPerPage;

const currentTasks = filteredTasks.slice(
  indexOfFirstTask,
  indexOfLastTask
);

const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

 <h1 className="text-xl sm:text-2xl font-bold text-blue-600 text-center sm:text-left">
  Task Manager
</h1>

          <div className="flex items-center gap-4">
            <span className="font-medium">
              Welcome, {user?.name}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold">
              My Tasks
            </h2>

            <p className="text-slate-500">
              Manage your daily work efficiently
            </p>
          </div>

 <button
  onClick={openCreateModal}
  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm sm:text-base"
>
  + Add Task
</button>
        </div>

        {/* Search */}
       <div className="bg-white p-4 rounded-xl mb-6 flex flex-col sm:flex-row gap-4">

  <input
    type="text"
    placeholder="Search task..."
    value={search}
      onChange={(e) => {
    setSearch(e.target.value);
    setCurrentPage(1); // ✅ pagination reset when searching
  }}
    className="w-full border p-3 rounded"
  />

  <select
    value={statusFilter}
      onChange={(e) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1); // ✅ reset pagination on filter change
  }}
    className="w-full sm:w-48 border p-3 rounded"
  >
    <option value="All">All Tasks</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
  </select>

</div>

        {/* Task Cards */}
        {currentTasks.length === 0 ? (
          <div className="bg-white p-10 rounded-xl text-center">
            <h2 className="text-2xl font-bold">
              No Tasks Found
            </h2>
            
          </div>
          
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentTasks.map((task) => (
              <div
                key={task._id}
                className="bg-white p-5 rounded-xl shadow"
              >
                <div className="flex justify-between">

                  <h3 className="text-xl font-semibold">
                    {task.title}
                  </h3>

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <p className="mt-3 text-slate-600">
                  {task.description}
                </p>

                <div className="flex gap-2 mt-5 flex-wrap">

                  <button
                    onClick={() =>
                      toggleStatus(task._id)
                    }
                    className="bg-green-500 text-white px-4 py-2 rounded"
                  >
                    {task.status === "Pending"
                      ? "Complete"
                      : "Undo"}
                  </button>

                  <button
                    onClick={() =>
                      openEditModal(task)
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteTask(task._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
      

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

          <div className="bg-white p-6 rounded-xl w-[400px]">

            <h2 className="text-2xl font-bold mb-4">
              {editingTask
                ? "Update Task"
                : "Create Task"}
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded mb-3"
              />

              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border p-3 rounded mb-3"
              />

              <div className="flex gap-3">

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                  {editingTask
                    ? "Update"
                    : "Create"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="bg-gray-500 text-white px-5 py-2 rounded"
                >
                  Cancel
                </button>

              </div>
              
            </form>

          </div>
        </div>
      )}

{totalPages > 1 && (
  <div className="flex justify-center gap-2 mt-6 flex-wrap">
    
    <button
      onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
      disabled={currentPage === 1}
      className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
    >
      Prev
    </button>

    {[...Array(totalPages)].map((_, i) => (
      <button
        key={i}
        onClick={() => setCurrentPage(i + 1)}
        className={`px-3 py-1 rounded ${
          currentPage === i + 1
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        {i + 1}
      </button>
    ))}

    <button
      onClick={() =>
        setCurrentPage((p) => Math.min(p + 1, totalPages))
      }
      disabled={currentPage === totalPages}
      className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
    >
      Next
    </button>

  </div>
)}
    </div>
  );
};

export default Dashboard;