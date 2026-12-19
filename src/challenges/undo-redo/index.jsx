import { useState } from "react";

export default function UndoRedo() {
  const [value, setValue] = useState("");
  const [undoHistory, setUndoHistory] = useState([]);
  const [redoHistory, setRedoHistory] = useState([]);

  const handleChange = (e) => {
    setValue(e.target.value);
    setUndoHistory([...undoHistory, value]);
    setRedoHistory([]);
  };

  const undo = () => {
    if (!undoHistory.length) return;
    setRedoHistory([...redoHistory, value]);
    setValue(undoHistory[undoHistory.length - 1]);
    setUndoHistory(undoHistory.slice(0, -1));
  };

  const redo = () => {
    if (!redoHistory.length) return;
    setUndoHistory([...undoHistory, value]);
    setValue(redoHistory[redoHistory.length - 1]);
    setRedoHistory(redoHistory.slice(0, -1));
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        maxWidth: "420px",
        padding: "12px",
        backgroundColor: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <input
        placeholder="Enter data"
        onChange={handleChange}
        value={value}
        style={{
          flex: 1,
          padding: "8px 12px",
          fontSize: "14px",
          color: "#0f172a",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          outline: "none",
        }}
      />

      <button
        onClick={undo}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "8px 12px",
          fontSize: "14px",
          fontWeight: 500,
          color: "#334155",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          cursor: "pointer",
          boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
        </svg>
        Undo
      </button>

      <button
        onClick={redo}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "8px 12px",
          fontSize: "14px",
          fontWeight: 500,
          color: "#334155",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          cursor: "pointer",
          boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 14 5-5-5-5" />
          <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
        </svg>
        Redo
      </button>
    </div>
  );
}
