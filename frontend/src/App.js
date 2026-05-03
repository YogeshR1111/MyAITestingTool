import React, { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [username, setUsername] = useState("");

  const [activeTab, setActiveTab] = useState("test");

  const [input, setInput] = useState("");
  const [testCases, setTestCases] = useState([]);

  const [feature, setFeature] = useState("");
  const [url, setUrl] = useState("");
  const [pageObject, setPageObject] = useState("");
  const [testClass, setTestClass] = useState("");

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState("");

  // Load history
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`history_${user}`);
      if (saved) setHistory(JSON.parse(saved));
    }
  }, [user]);

  // Save history
  const saveHistory = (type, data) => {
    const newEntry = {
      type,
      data,
      time: new Date().toLocaleString(),
    };

    const updated = [newEntry, ...history];
    setHistory(updated);
    localStorage.setItem(`history_${user}`, JSON.stringify(updated));
  };

  // LOGIN
  const login = () => {
    if (!username) return alert("Enter username");
    localStorage.setItem("user", username);
    setUser(username);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // TEST CASE GENERATION
  const generateTestCases = async () => {
    if (!input) return alert("Enter feature");

    setLoading("Generating...");

    const res = await fetch("http://localhost:3000/generate-tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    setLoading("");

    setTestCases(data.data.test_cases);
    saveHistory("testcases", data.data.test_cases);
  };

  // SELENIUM GENERATION
  const generateSelenium = async () => {
    if (!feature || !url) return alert("Enter feature & URL");

    setLoading("Generating Selenium...");

    const res = await fetch("http://localhost:3000/generate-selenium", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feature, url }),
    });

    const data = await res.json();
    setLoading("");

    setPageObject(data.data.page_object);
    setTestClass(data.data.test_class);

    saveHistory("selenium", data.data);
  };

  // DOWNLOADS
  const downloadExcel = async () => {
    const res = await fetch("http://localhost:3000/download-excel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ test_cases: testCases }),
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "test-cases.xlsx";
    a.click();
  };

  const downloadZip = async () => {
    const res = await fetch("http://localhost:3000/download-selenium", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page_object: pageObject, test_class: testClass }),
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "selenium-framework.zip";
    a.click();
  };

  // LOGIN SCREEN
  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>🔐 Login</h2>
        <input
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: "200px", background: "#111", color: "#fff", padding: "20px" }}>
        <h3>🚀 AI QA Tool</h3>
        <p onClick={() => setActiveTab("test")} style={{ cursor: "pointer" }}>📋 Test</p>
        <p onClick={() => setActiveTab("selenium")} style={{ cursor: "pointer" }}>🤖 Selenium</p>
        <p onClick={() => setActiveTab("history")} style={{ cursor: "pointer" }}>📜 History</p>

        <hr />
        <p>{user}</p>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "20px" }}>

        {loading && <p>{loading}</p>}

        {activeTab === "test" && (
          <>
            <h2>Test Case Generator</h2>
            <input value={input} onChange={(e) => setInput(e.target.value)} />
            <br /><br />
            <button onClick={generateTestCases}>Generate</button>
            <button onClick={downloadExcel}>Download Excel</button>

            {testCases.map(tc => (
              <div key={tc.id}>
                <b>{tc.id}</b> - {tc.description}
              </div>
            ))}
          </>
        )}

        {activeTab === "selenium" && (
          <>
            <h2>Selenium Generator</h2>
            <input value={feature} onChange={(e) => setFeature(e.target.value)} placeholder="Feature" />
            <br /><br />
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL" />
            <br /><br />
            <button onClick={generateSelenium}>Generate</button>
            <button onClick={downloadZip}>Download ZIP</button>

            <h3>Page Object</h3>
            <pre>{pageObject}</pre>

            <h3>Test Class</h3>
            <pre>{testClass}</pre>
          </>
        )}

        {activeTab === "history" && (
          <>
            <h2>History</h2>
            {history.map((item, i) => (
              <div key={i} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
                <b>{item.type}</b> - {item.time}
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  );
}

export default App;