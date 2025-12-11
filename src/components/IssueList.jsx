import React from "react";
import IssueItem from "./IssueItem";

export default function IssueList({
  issues,
  editIndex,
  editText,
  setEditText,
  handleDelete,
  handleEditStart,
  handleUpdate,
  handleStatusChange,
  handlePriorityChange,
}) {
  return (
    <ul className="w-full max-w-xl space-y-3">
      {issues.map((item, idx) => (
        <IssueItem
          key={item.id}
          item={item}
          idx={idx}
          editIndex={editIndex}
          editText={editText}
          setEditText={setEditText}
          onDelete={() => handleDelete(idx)}
          onEditStart={() => handleEditStart(idx, item)}
          onUpdate={() => handleUpdate(idx)}
          onStatusChange={(status) => handleStatusChange(idx, status)}
          onPriorityChange={(priority) => handlePriorityChange(idx, priority)}
        />
      ))}
    </ul>
  );
}
