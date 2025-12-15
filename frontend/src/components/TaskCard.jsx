const TaskCard = ({ task, updateStatus, deleteTask }) => {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm flex flex-col sm:flex-row justify-between items-center border-l-4 border-blue-500">
            <div>
                <h3 className="font-semibold text-lg">{task.title}</h3>
                <span className={`inline-block mt-1 text-xs px-2 py-1 rounded ${
                    task.status === "Completed"
                        ? "bg-green-100 text-green-800"
                        : task.status === "In-Progress"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-600"
                }`}>
                    {task.status}
                </span>
            </div>

            <div className="flex items-center gap-3">
                <select
                    className="border p-2 rounded"
                    value={task.status}
                    onChange={(e) => updateStatus(task._id, e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <button
                    onClick={() => deleteTask(task._id)}
                    className="text-red-500 p-2 hover:text-red-700"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
