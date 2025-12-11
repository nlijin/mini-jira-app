import React from "react";

export default function IssueItem({
  item,
  idx,
  editIndex,
  editText,
  setEditText,
  onDelete,
  onEditStart,
  onUpdate,
  onStatusChange,
  onPriorityChange,
}) {
  const statusOptions = ["To Do", "In Progress", "Done"];
  const priorityOptions = ["Low", "Medium", "High"];

  return (
    <li className="flex flex-col p-4 bg-white rounded shadow-sm space-y-2">
      {editIndex === idx ? (
        <div className="flex flex-col gap-2">
          <input
            type="text"
            className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <button
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
            onClick={onUpdate}
          >
            Update
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-gray-800 font-semibold">{item.title}</h3>
            <div className="flex gap-2">
              <button
                className="text-sm px-2 py-1 rounded bg-yellow-200 hover:bg-yellow-300 transition"
                onClick={onEditStart}
              >
                Edit
              </button>
              <button
                className="text-sm px-2 py-1 rounded bg-red-200 hover:bg-red-300 transition"
                onClick={onDelete}
              >
                Delete
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400">
              {new Date(item.createdAt).toLocaleString()}
            </span>
            <select
              value={item.status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="px-2 py-1 rounded border border-gray-300 text-sm"
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              value={item.priority}
              onChange={(e) => onPriorityChange(e.target.value)}
              className="px-2 py-1 rounded border border-gray-300 text-sm"
            >
              {priorityOptions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <span
              className={`px-2 py-1 rounded text-white text-xs ${
                item.priority === "High"
                  ? "bg-red-500"
                  : item.priority === "Medium"
                  ? "bg-yellow-400"
                  : "bg-green-400"
              }`}
            >
              {item.priority}
            </span>
          </div>
        </>
      )}
    </li>
  );
}
