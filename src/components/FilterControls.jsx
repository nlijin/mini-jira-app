import React from "react";

export default function FilterControls({
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  issuesLeft,
}) {
  return (
    <div className="flex flex-col md:flex-row justify-between w-full max-w-xl mb-4 gap-2 text-gray-600 text-sm">
      <span>{issuesLeft} issues left</span>
      <div className="flex gap-2">
        {["All", "To Do", "In Progress", "Done"].map((f) => (
          <button
            key={f}
            className={`px-2 py-1 rounded ${
              statusFilter === f ? "bg-gray-300" : "bg-gray-100"
            }`}
            onClick={() => setStatusFilter(f)}
          >
            {f}
          </button>
        ))}
        {["All", "Low", "Medium", "High"].map((f) => (
          <button
            key={f}
            className={`px-2 py-1 rounded ${
              priorityFilter === f ? "bg-gray-300" : "bg-gray-100"
            }`}
            onClick={() => setPriorityFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
