import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import IssueInput from "./components/IssueInput";
import IssueList from "./components/IssueList";
import FilterControls from "./components/FilterControls";

function App() {
  const [title, setTitle] = useState("");
  const [issues, setIssues] = useState(() => {
    const saved = localStorage.getItem("jiraIssues");
    return saved ? JSON.parse(saved) : [];
  });
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Persist issues
  useEffect(() => {
    localStorage.setItem("jiraIssues", JSON.stringify(issues));
  }, [issues]);

  const handleAdd = () => {
    if (!title.trim()) return;
    const newIssue = {
      id: uuidv4(),
      title: title,
      description: "",
      status: "To Do",
      priority: "Medium",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setIssues([...issues, newIssue]);
    setTitle("");
  };

  const handleDelete = (index) => {
    setIssues(issues.filter((_, idx) => idx !== index));
  };

  const handleEditStart = (index, item) => {
    setEditIndex(index);
    setEditText(item.title);
  };

  const handleUpdate = (index) => {
    const updated = [...issues];
    updated[index] = {
      ...updated[index],
      title: editText,
      updatedAt: new Date().toISOString(),
    };
    setIssues(updated);
    setEditIndex(null);
    setEditText("");
  };

  const handleStatusChange = (index, status) => {
    const updated = [...issues];
    updated[index].status = status;
    updated[index].updatedAt = new Date().toISOString();
    setIssues(updated);
  };

  const handlePriorityChange = (index, priority) => {
    const updated = [...issues];
    updated[index].priority = priority;
    updated[index].updatedAt = new Date().toISOString();
    setIssues(updated);
  };

  // Filters
  const filteredIssues = issues.filter((issue) => {
    if (statusFilter !== "All" && issue.status !== statusFilter) return false;
    if (priorityFilter !== "All" && issue.priority !== priorityFilter)
      return false;
    return true;
  });

  const sortedIssues = [...filteredIssues].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">
        Mini Jira App
      </h1>

      <IssueInput
        title={title}
        onTitleChange={(e) => setTitle(e.target.value)}
        onAdd={handleAdd}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleAdd();
          }
        }}
      />

      <FilterControls
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        issuesLeft={issues.filter((i) => i.status !== "Done").length}
      />

      <IssueList
        issues={sortedIssues}
        editIndex={editIndex}
        editText={editText}
        setEditText={setEditText}
        handleDelete={handleDelete}
        handleEditStart={handleEditStart}
        handleUpdate={handleUpdate}
        handleStatusChange={handleStatusChange}
        handlePriorityChange={handlePriorityChange}
      />
    </div>
  );
}

export default App;
