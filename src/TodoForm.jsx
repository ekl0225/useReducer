import React, { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("none");
  const [priorityOpen, setPriorityOpen] = useState(false);
  const [category, setCategory] = useState("work");
  const [categoryOpen, setCategoryOpen] = useState(false);

  const categoryOptions = [
    { value: "work",      label: "Work" },
    { value: "home",      label: "Home" },
    { value: "groceries", label: "Groceries" },
    { value: "workout",   label: "Workout" },
    { value: "shopping",  label: "Shopping" },
    { value: "selfcare",  label: "Self-care" },
    { value: "learning",  label: "Learning" },
    { value: "social",    label: "Social" },
    { value: "other",     label: "Other" }
  ];

  const selectedCategoryLabel =
    categoryOptions.find((opt) => opt.value === category)?.label || "Category";

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddTodo(trimmed, priority, category);
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        alignItems: "center",
        marginTop: "1rem",
        justifyContent: "space-between"
      }}
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Skriv en oppgave..."
        style={{
          flex: "1 1 260px",
          minWidth: "200px",
          padding: "0.5rem 0.75rem",
          borderRadius: 0,
          border: "1px solid #d1d5db",
          fontSize: "0.9rem",
          backgroundColor: "#ffffff",
          color: "#111827"
        }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.4rem",
          alignItems: "center",
          justifyContent: "flex-end",
          minWidth: "260px"
        }}
      >
        {/* PRIORITY-DROPDOWN */}
        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setPriorityOpen((open) => !open)}
            style={{
              padding: "0.4rem 0.6rem",
              borderRadius: 0,
              border: "1px solid #d1d5db",
              fontSize: "0.8rem",
              cursor: "pointer",
              minWidth: "120px",
              backgroundColor: "#ffffff",
              color: "#111827",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.4rem"
            }}
          >
            <span>
              Priority:{" "}
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </span>
            <span style={{ fontSize: "0.7rem" }}>▾</span>
          </button>

          {priorityOpen && (
            <div
              style={{
                position: "absolute",
                top: "110%",
                left: 0,
                right: 0,
                backgroundColor: "#ffffff",
                border: "1px solid #d1d5db",
                borderRadius: 0,
                padding: "0.25rem 0",
                boxShadow: "0px 4px 12px rgba(15, 23, 42, 0.08)",
                zIndex: 100
              }}
            >
              {["none", "low", "medium", "high"].map((level) => {
                const isActive = priority === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      setPriority(level);
                      setPriorityOpen(false);
                    }}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "0.35rem 0.7rem",
                      backgroundColor: isActive ? "#111827" : "transparent",
                      color: isActive ? "#fefce8" : "#111827",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.8rem"
                    }}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* CATEGORY-DROPDOWN */}
        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setCategoryOpen((open) => !open)}
            style={{
              padding: "0.4rem 0.6rem",
              borderRadius: 0,
              border: "1px solid #d1d5db",
              fontSize: "0.8rem",
              cursor: "pointer",
              minWidth: "130px",
              backgroundColor: "#ffffff",
              color: "#111827",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.4rem"
            }}
          >
            <span>Category: {selectedCategoryLabel}</span>
            <span style={{ fontSize: "0.7rem" }}>▾</span>
          </button>

          {categoryOpen && (
            <div
              style={{
                position: "absolute",
                top: "110%",
                left: 0,
                right: 0,
                backgroundColor: "#ffffff",
                border: "1px solid #d1d5db",
                borderRadius: 0,
                padding: "0.25rem 0",
                boxShadow: "0px 4px 12px rgba(15, 23, 42, 0.08)",
                zIndex: 100
              }}
            >
              {categoryOptions.map((opt) => {
                const isActive = category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setCategory(opt.value);
                      setCategoryOpen(false);
                    }}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "0.35rem 0.7rem",
                      backgroundColor: isActive ? "#111827" : "transparent",
                      color: isActive ? "#fefce8" : "#111827",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.8rem"
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* LEGG TIL-KNAPP */}
        <button
          type="submit"
          style={{
            padding: "0.4rem 0.7rem",
            borderRadius: 0,
            border: "1px solid #111827",
            backgroundColor: "#111827",
            color: "#fefce8",
            fontSize: "0.8rem",
            cursor: "pointer",
            whiteSpace: "nowrap"
          }}
        >
          Legg til
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
