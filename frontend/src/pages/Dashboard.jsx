import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) navigate("/login");
        else fetchTasks();
    }, [filter]);

    const fetchTasks = async () => {
        const query = filter ? `?status=${filter}` : "";
        const { data } = await API.get(`/tasks${query}`);
        setTasks(data);
    };

    const addTask = async () => {
        if (!newTask.trim()) return;
        await API.post("/tasks", { title: newTask });
        setNewTask("");
        fetchTasks();
    };

    const updateStatus = async (id, status) => {
        await API.put(`/tasks/${id}`, { status });
        fetchTasks();
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Delete this task?")) return;
        await API.delete(`/tasks/${id}`);
        fetchTasks();
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Task Manager</h1>
                    <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">
                        Logout
                    </button>
                </div>

                {/* Input + Filters */}
                <div className="bg-white p-6 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4">
                    <input
                        className="flex-1 border p-3 rounded"
                        placeholder="Add a new task..."
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                    />

                    <button onClick={addTask} className="bg-blue-600 text-white px-6 py-2 rounded">
                        Add Task
                    </button>

                    <select
                        className="border p-3 rounded"
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="">All</option>
                        <option value="Pending">Pending</option>
                        <option value="In-Progress">In-Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                {/* Task List */}
                <div className="space-y-4">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            updateStatus={updateStatus}
                            deleteTask={deleteTask}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;