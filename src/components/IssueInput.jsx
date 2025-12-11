import React from "react";

export default function IssueInput({ title, onTitleChange, onAdd, onKeyDown }) {
  return (
    <div className="flex w-full max-w-xl gap-2 mb-6">
      <input
        type="text"
        placeholder="Add a new issue..."
        className="flex-1 p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
        value={title}
        onChange={onTitleChange}
        onKeyDown={onKeyDown}
      />
      <button
        className="bg-blue-500 text-white px-4 py-3 rounded hover:bg-blue-600 transition"
        onClick={onAdd}
      >
        Add
      </button>
    </div>
  );
}
