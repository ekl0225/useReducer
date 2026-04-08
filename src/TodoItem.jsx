import React from "react";

const priorityStyles = {
  low: {
    backgroundColor: "#dcfce7",
    color: "#166534"
  },
  medium: {
    backgroundColor: "#fef9c3",
    color: "#854d0e"
  },
  high: {
    backgroundColor: "#fee2e2",
    color: "#b91c1c"
  }
};

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.5rem",
        padding: "0.4rem 0.6rem",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        opacity: todo.completed ? 0.6 : 1,
        transition: "background-color 0.2s ease, opacity 0.2s ease",
        marginBottom: "0.25rem",
        borderRadius: 0
      }}
    >
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          flex: 1
        }}
      >
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            color: "#111827",
            fontSize: "0.9rem"
          }}
        >
          {todo.text}
        </span>
        {todo.priority !== "none" && (
            <span
                style={{
                ...(priorityStyles[todo.priority] || priorityStyles.medium),
                marginLeft: "0.5rem",
                fontSize: "0.7rem",
                fontWeight: "bold",
                padding: "2px 8px",
                textTransform: "uppercase",
                letterSpacing: "0.05em"
                }}
            >
                [{todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}]
            </span>
            )}

      </label>

      <button
        onClick={() => onDelete(todo.id)}
        style={{
          marginLeft: "0.5rem",
          fontSize: "0.75rem",
          padding: "0.25rem 0.5rem",
          border: "1px solid #ef4444",
          backgroundColor: "#ffffff",
          color: "#b91c1c",
          cursor: "pointer",
          borderRadius: 0
        }}
      >
        Slett
      </button>
    </li>
  );
}

export default TodoItem;
