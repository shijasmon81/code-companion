import { useState } from "react";
import Editor from "@monaco-editor/react";
import "./App.css";

function App() {
  const [code, setCode] = useState("# Write your code here\nprint('Hello, World!')");
  const [task, setTask] = useState("explain");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    try {
      setLoading(true);
      setResult("");
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, task }),
      });
      const data = await res.json();
      setResult(data.result);
    } catch (error) {
      console.error(error);
      setResult("❌ Error: Could not connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <span className="gradient-text">Code Companion: Explain • Debug • Optimize</span>
      </header>


      <main className="main">
        {/* Left: Editor */}
        <section className="editor-section">
          <Editor
            height="100%"
            defaultLanguage="python"
            value={code}
            onChange={(value) => setCode(value || "")}
            theme="vs-dark"
            options={{
                   fontSize: 14,   // 🔥 change font size here
                   minimap: { enabled: false }, // optional: hide minimap for cleaner look
            }}
          />
        </section>

        {/* Right: Controls + Output */}
        <section className="output-section">
          <div className="controls">
            <select
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="task-select"
            >
              <option value="explain">Explain Code</option>
              <option value="debug">Find Bugs</option>
              <option value="optimize">Suggest Optimization</option>
            </select>
            <button
              onClick={analyzeCode}
              className="analyze-btn"
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </div>

          <div className="result-box">
            <h3>Result:</h3>
            {loading ? (
              <div className="loading-spinner">⏳ Analyzing...</div>
            ) : (
              <pre>{result}</pre>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
