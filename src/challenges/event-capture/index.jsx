import { useState } from "react";

const DEFAULT_COLOR = "#808080";

const stylesInner = {
  width: 100,
  height: 100,
  cursor: "pointer",
};

const BOXES = [
  { id: "innerEle1", color: "#F77960", border: "1px solid #F77960" },
  { id: "innerEle2", color: "#60E092", border: "1px solid #60E092" },
];

const EventCapture = () => {
  const [restored, setRestored] = useState(() =>
    Object.fromEntries(BOXES.map((b) => [b.id, true])),
  );
  const [logs, setLogs] = useState([]);

  const log = (msg) => setLogs((prev) => [...prev.slice(-5), msg]);

  const handleOuterCapture = () => {
    setRestored({});
    log("1. Outer Capture: reset all");
  };

  const handleInnerCapture = (e, box) => {
    e.stopPropagation();
    setRestored((prev) => ({ ...prev, [box.id]: true }));
    log(`2. Inner Capture (${box.id}): restored + stopped`);
  };

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 320 }}>
      <h4>Event Capture</h4>
      <div
        onClickCapture={handleOuterCapture}
        style={{
          background: DEFAULT_COLOR,
          width: 300,
          height: 300,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {BOXES.map((ele) => (
          <div
            key={ele.id}
            onClickCapture={(e) => handleInnerCapture(e, ele)}
            style={{
              ...stylesInner,
              background: restored[ele.id] ? ele.color : DEFAULT_COLOR,
              border: ele.border,
            }}
          />
        ))}
      </div>
      <ul style={{ fontSize: 12, paddingLeft: 18 }}>
        {logs.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default EventCapture;
