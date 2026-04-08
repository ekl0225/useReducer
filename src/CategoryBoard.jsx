import React from "react";
import TodoItem from "./TodoItem";

const CATEGORIES = [
  { id: "work",      label: "Work",      size: "medium" },
  { id: "social",    label: "Social",    size: "small"  },
  { id: "workout",   label: "Workout",   size: "small"  },
  { id: "selfcare",  label: "Self-care", size: "medium" },
  { id: "groceries", label: "Groceries", size: "wide"   },
  { id: "shopping",  label: "Shopping",  size: "small"  },
  { id: "learning",  label: "Learning",  size: "medium" },
  { id: "other",     label: "Other",     size: "wide"  }
];

function getBoxStyle(size) {
  const base = {
    borderRadius: 0,
    padding: "0.75rem",
    backgroundColor: "#fefce8",
    border: "1px solid #e5e7eb",
    color: "#111827",
    boxShadow: "0 4px 10px rgba(15,23,42,0.08)",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    overflow: "hidden",
    alignSelf: "start"
  };

  if (size === "small") return { ...base, height: "150px" };
  if (size === "medium") return { ...base, height: "230px" };
  if (size === "large") return { ...base, height: "280px", gridRow: "span 2" };
  if (size === "wide") return { ...base, height: "180px", gridColumn: "1 / -1" };

  return base;
}

function CategoryBox({ def, categoryTodos, onToggle, onDelete }) {
  const style = getBoxStyle(def.size);
  const isWide = def.size === "wide";

  return (
    <div style={style}>
      <h2
        
        style={{
          fontSize: "1rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          margin: 0,
          marginBottom: "0.4rem"
        }}
      >
        {def.label}
      </h2>

      <div
        style={{
          flex: 1,
          paddingTop: "0.25rem",
          paddingLeft: "0.25rem",
          paddingRight: "0.25rem",
          overflowY: "auto",
          backgroundImage: `
            repeating-linear-gradient(
              to bottom,
              transparent 0px,
              transparent 19px,
              #e5e7eb 20px
            )
          `,
          backgroundSize: "100% 20px"
        }}
      >
        {categoryTodos.length === 0 ? (
          <p
            style={{
              fontSize: "0.8rem",
              color: "#6b7280",
              margin: 0
            }}
          >
            No tasks yet.
          </p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: isWide ? "grid" : "flex",
              gridTemplateColumns: isWide
                ? "repeat(3, minmax(0, 1fr))"
                : undefined,
              gap: isWide ? "0.5rem" : "0.25rem",
              flexDirection: isWide ? undefined : "column"
            }}
          >
            {categoryTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function CategoryBoard({ todos, onToggle, onDelete }) {
  return (
    <div
      style={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "0.5rem",
        marginTop: "0.5rem",
        gridAutoRows: "min-content"
      }}
    >
      {CATEGORIES.map((cat) => {
        const categoryTodos = todos.filter((t) => t.category === cat.id);
        return (
          <CategoryBox
            key={cat.id}
            def={cat}
            categoryTodos={categoryTodos}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}

export default CategoryBoard;
