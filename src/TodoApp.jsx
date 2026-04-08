import React, { useReducer, useEffect } from "react";
import TodoForm from "./TodoForm";
import CategoryBoard from "./CategoryBoard";
import TodoItem from "./TodoItem";
import "./App.css"

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO": {
      const newTodo = {
        id: Date.now(),
        text: action.payload.text,
        completed: false,
        priority: action.payload.priority || "medium",
        category: action.payload.category || "general",
        createdAt: new Date().toISOString()
      };

      return {
        ...state,
        todos: [...state.todos, newTodo]
      };
    }

    case "TOGGLE_TODO": {
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    }

    case "DELETE_TODO": {
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id)
      };
    }

    case "SET_FILTER": {
      return {
        ...state,
        filter: action.payload.filter
      };
    }

    case "CLEAR_TODOS": {
      return {
        ...state,
        todos: []
      };
    }

    default:
      return state;
  }
}

function init(initialState) {
  const stored = localStorage.getItem("todos");
  if (!stored) return initialState;

  try {
    const parsed = JSON.parse(stored);
    return { ...initialState, todos: parsed };
  } catch {
    return initialState;
  }
}

function TodoApp() {
  const initialState = {
    todos: [],
    filter: "all"
  };

  const [state, dispatch] = useReducer(todoReducer, initialState, init);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  function handleAddTodo(text, priority, category) {
    dispatch({
      type: "ADD_TODO",
      payload: { text, priority, category }
    });
  }

  function handleToggleTodo(id) {
    dispatch({
      type: "TOGGLE_TODO",
      payload: { id }
    });
  }

  function handleDeleteTodo(id) {
    dispatch({
      type: "DELETE_TODO",
      payload: { id }
    });
  }

  function handleFilterChange(filter) {
    dispatch({
      type: "SET_FILTER",
      payload: { filter }
    });
  }

  function handleClearAll() {
    if (state.todos.length === 0) return;
    dispatch({ type: "CLEAR_TODOS" });
  }

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "active") return !todo.completed;
    if (state.filter === "completed") return todo.completed;
    return true;
  });

  const totalCount = state.todos.length;
  const activeCount = state.todos.filter((todo) => !todo.completed).length;
  const completedCount = state.todos.filter((todo) => todo.completed).length;

  const homeTodos = filteredTodos.filter((todo) => todo.category === "home");
  const otherTodos = filteredTodos.filter((todo) => todo.category !== "home");

  const clearDisabled = state.todos.length === 0;

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "2rem",
        display: "flex",
        justifyContent: "center",
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.2fr)",
          gridTemplateRows: "auto auto",
          columnGap: "1rem",
          rowGap: "0.75rem"
        }}
      >
        {/* RAD 1 – VENSTRE: HEADER */}
        <div
          style={{
            backgroundColor: "#fefce8",
            border: "1px solid #e5e7eb",
            padding: "1.5rem 1.75rem",
            boxShadow: "0 6px 18px rgba(15, 23, 42, 0.10)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            borderRadius: 0
          }}
        >
          {/* Header + filterknapper */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "1rem"
            }}
          >
            <div>
              <h1
                className="signature"
                style={{
                  fontSize: "5rem",
                  margin: 0,
                  color: "#111827"
                }}
              >
                For today
              </h1>
              <p
                style={{
                  marginTop: "0.25rem",
                  fontSize: "0.9rem",
                  color: "#6b7280"
                }}
              >
                Plan your day, one task at a time.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                flexWrap: "wrap"
              }}
            >
              {["all", "active", "completed"].map((f) => (
                <button
                  key={f}
                  onClick={() => handleFilterChange(f)}
                  style={{
                    padding: "0.40rem 0.75rem",
                    borderRadius: 0,
                    border: "1px solid #111827",
                    backgroundColor:
                      state.filter === f ? "#111827" : "#fefce8",
                    color: state.filter === f ? "#fefce8" : "#111827",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    textTransform: "capitalize"
                  }}
                >
                  {f}
                </button>
              ))}

              <button
                onClick={handleClearAll}
                disabled={clearDisabled}
                style={{
                  padding: "0.40rem 0.75rem",
                  borderRadius: 0,
                  border: "1px solid #b91c1c",
                  backgroundColor: clearDisabled ? "#fef2f2" : "#ffffff",
                  color: clearDisabled ? "#b91c1c80" : "#b91c1c",
                  cursor: clearDisabled ? "default" : "pointer",
                  fontSize: "0.8rem"
                }}
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Form */}
          <TodoForm onAddTodo={handleAddTodo} />

          {/* Stats */}
          <p
            style={{
              marginTop: "0.25rem",
              fontSize: "0.9rem",
              color: "#6b7280"
            }}
          >
            {activeCount} active of {totalCount} total ({completedCount} completed)
          </p>
        </div>

        {/* RAD 1 – HØYRE: HOME */}
        <div
          style={{
            backgroundColor: "#fefce8",
            border: "1px solid #e5e7eb",
            padding: "0.75rem",
            boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
            display: "flex",
            flexDirection: "column",
            borderRadius: 0,
            color: "#111827"
          }}
        >
          <h2
            style={{
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              margin: 0,
              marginBottom: "0.5rem",
              fontWeight: 600
            }}
          >
            Home
          </h2>

          {/* Notat-linjer */}
          <div
            style={{
              flex: 1,
              padding: "0.25rem",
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
            {homeTodos.length === 0 ? (
              <p style={{ margin: 0, fontSize: "0.8rem", color: "#6b7280" }}>
                No tasks yet.
              </p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {homeTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* RAD 2 – CATEGORYBOARD */}
        <div style={{ gridColumn: "1 / -1" }}>
          <CategoryBoard
            todos={otherTodos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default TodoApp;
