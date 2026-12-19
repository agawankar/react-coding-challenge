import { useState } from "react";

const CODE = [
  'console.log("start");',
  "",
  'setTimeout(() => console.log("timeout"), 0);',
  "",
  'Promise.resolve().then(() => console.log("promise"));',
  "",
  "function greet() {",
  '  console.log("hello");',
  "}",
  "greet();",
  "",
  'console.log("end");',
];

// line is the index in CODE, the last item of stack is the one running
const STEPS = [
  {
    line: null,
    stack: [],
    micro: [],
    macro: [],
    output: [],
    note: "Nothing has run yet. Press Next.",
  },
  {
    line: 0,
    stack: ["script", 'log("start")'],
    micro: [],
    macro: [],
    output: ["start"],
    note: "The script goes on the stack first, then console.log on top of it.",
  },
  {
    line: 2,
    stack: ["script", "setTimeout()"],
    micro: [],
    macro: ["timeout callback"],
    output: ["start"],
    note: "setTimeout only hands over the callback. Even with 0ms it has to wait in the task queue.",
  },
  {
    line: 4,
    stack: ["script", "then()"],
    micro: ["promise callback"],
    macro: ["timeout callback"],
    output: ["start"],
    note: "The promise is already resolved, so its callback goes to the microtask queue.",
  },
  {
    line: 9,
    stack: ["script", "greet()"],
    micro: ["promise callback"],
    macro: ["timeout callback"],
    output: ["start"],
    note: "greet is a normal function call, so it goes straight on the stack.",
  },
  {
    line: 7,
    stack: ["script", "greet()", 'log("hello")'],
    micro: ["promise callback"],
    macro: ["timeout callback"],
    output: ["start", "hello"],
    note: "greet calls console.log. Last in, first out: log finishes before greet does.",
  },
  {
    line: 11,
    stack: ["script", 'log("end")'],
    micro: ["promise callback"],
    macro: ["timeout callback"],
    output: ["start", "hello", "end"],
    note: "greet is done and popped. This is the last line of the script.",
  },
  {
    line: null,
    stack: [],
    micro: ["promise callback"],
    macro: ["timeout callback"],
    output: ["start", "hello", "end"],
    note: "The stack is empty, so the event loop can pick up waiting work. Microtasks go first.",
  },
  {
    line: 4,
    stack: ["promise callback", 'log("promise")'],
    micro: [],
    macro: ["timeout callback"],
    output: ["start", "hello", "end", "promise"],
    note: "The promise callback runs before the timeout, even though it was added later.",
  },
  {
    line: 2,
    stack: ["timeout callback", 'log("timeout")'],
    micro: [],
    macro: [],
    output: ["start", "hello", "end", "promise", "timeout"],
    note: "No microtasks left, so the timeout finally gets its turn.",
  },
  {
    line: null,
    stack: [],
    micro: [],
    macro: [],
    output: ["start", "hello", "end", "promise", "timeout"],
    note: "Done. Normal code first, then microtasks, then tasks.",
  },
];

// Same code as above, but writing to the page instead of the console
const runForReal = (log) => {
  log("start");

  setTimeout(() => log("timeout"), 0);

  Promise.resolve().then(() => log("promise"));

  function greet() {
    log("hello");
  }
  greet();

  log("end");
};

const Box = ({ title, items, color }) => (
  <div style={{ flex: "1 1 150px" }}>
    <h4 style={{ margin: "0 0 6px" }}>{title}</h4>
    <div
      style={{
        border: `2px solid ${color}`,
        borderRadius: 6,
        padding: 6,
        minHeight: 120,
      }}
    >
      {items.map((item) => (
        <div
          key={item}
          style={{
            background: color,
            color: "#fff",
            padding: "4px 8px",
            marginBottom: 4,
            borderRadius: 4,
            fontSize: 13,
          }}
        >
          {item}
        </div>
      ))}
    </div>
  </div>
);

const CallStack = () => {
  const [step, setStep] = useState(0);
  const [realOutput, setRealOutput] = useState([]);

  const { line, stack, micro, macro, output, note } = STEPS[step];

  const handleRun = () => {
    setRealOutput([]);
    runForReal((msg) => setRealOutput((prev) => [...prev, msg]));
  };

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 640 }}>
      <pre
        style={{
          background: "#1e293b",
          color: "#e2e8f0",
          padding: "10px 0",
          borderRadius: 6,
          fontSize: 13,
          overflowX: "auto",
        }}
      >
        {CODE.map((text, i) => (
          <div
            key={i}
            style={{
              padding: "2px 12px",
              minHeight: 18,
              background: i === line ? "#b45309" : "transparent",
            }}
          >
            {text}
          </div>
        ))}
      </pre>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button
          disabled={step === STEPS.length - 1}
          onClick={() => setStep(step + 1)}
        >
          Next
        </button>
        <button disabled={step === 0} onClick={() => setStep(0)}>
          Reset
        </button>
        <span style={{ fontSize: 13 }}>
          Step {step} of {STEPS.length - 1}
        </span>
      </div>

      <p aria-live="polite" style={{ minHeight: 44 }}>
        {note}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {/* Reversed so the top of the stack is at the top */}
        <Box title="Call stack" items={[...stack].reverse()} color="#2563eb" />
        <Box title="Microtask queue" items={micro} color="#7c3aed" />
        <Box title="Task queue" items={macro} color="#b45309" />
        <Box title="Console" items={output} color="#475569" />
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={handleRun}>Run the real code</button>
        <p data-testid="real-output">{realOutput.join(" → ")}</p>
      </div>
    </div>
  );
};

export default CallStack;
