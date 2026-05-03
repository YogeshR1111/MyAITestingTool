import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState(localStorage.getItem('user') || 'Yogesh');
  const [activeTab, setActiveTab] = useState('test');
  const [input, setInput] = useState('');
  const [testCases, setTestCases] = useState([]);
  const [feature, setFeature] = useState('');
  const [url, setUrl] = useState('');
  const [pageObject, setPageObject] = useState('');
  const [testClass, setTestClass] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Load history
  useEffect(() => {
    if (!user) return;
    const saved = localStorage.getItem(`history_${user}`);
    if (saved) setHistory(JSON.parse(saved));
  }, [user]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (type, message) => {
    setToast({ type, message });
  };

  const saveHistory = (type, entry) => {
    const next = [{ type, entry, time: new Date().toLocaleString() }, ...history];
    setHistory(next);
    localStorage.setItem(`history_${user}`, JSON.stringify(next));
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser('');
  };

  const generateTestCases = async () => {
    if (!input.trim()) {
      showToast('error', 'Please enter a feature or requirement.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/generate-tests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ input: input.trim() }),
      });


      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate test cases.');

      setTestCases(data.data.test_cases || []);
      saveHistory('Test Cases', input.trim());
      showToast('success', 'Test cases generated successfully.');
    } catch (error) {
      showToast('error', error.message || 'Unable to generate test cases.');
    } finally {
      setLoading(false);
    }
  };

  const generateSelenium = async () => {
    if (!feature.trim() || !url.trim()) {
      showToast('error', 'Feature and URL are required.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/generate-selenium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feature: feature.trim(), url: url.trim() }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate Selenium code.');

      setPageObject(data.data.page_object || '');
      setTestClass(data.data.test_class || '');
      saveHistory('Selenium Suite', feature.trim());
      showToast('success', 'Selenium code generated successfully.');
    } catch (error) {
      showToast('error', error.message || 'Unable to generate Selenium code.');
    } finally {
      setLoading(false);
    }
  };

  // DOWNLOADS
  const downloadExcel = async () => {
    if (!testCases.length) {
      showToast('error', 'Generate test cases before downloading.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/download-excel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test_cases: testCases }),
      });

      if (!response.ok) throw new Error('Unable to download Excel file.');

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = 'test-cases.xlsx';
      anchor.click();
      window.URL.revokeObjectURL(downloadUrl);
      showToast('success', 'Excel download started.');
    } catch (error) {
      showToast('error', error.message || 'Unable to download Excel file.');
    }
  };

  const downloadZip = async () => {
    if (!pageObject || !testClass) {
      showToast('error', 'Generate Selenium code before downloading.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/download-selenium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page_object: pageObject, test_class: testClass }),
      });

      if (!response.ok) throw new Error('Unable to download Selenium ZIP.');

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = 'selenium-framework.zip';
      anchor.click();
      window.URL.revokeObjectURL(downloadUrl);
      showToast('success', 'Selenium ZIP download started.');
    } catch (error) {
      showToast('error', error.message || 'Unable to download Selenium ZIP.');
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🚀</span>
          <div>
            <p className="brand-subtitle">AI QA Tool</p>
            <h1 className="brand-title">TestCraft</h1>
          </div>
        </div>

        <nav className="nav-menu">
          <button className={`nav-item ${activeTab === 'test' ? 'active' : ''}`} onClick={() => setActiveTab('test')}>
            📋 Test
          </button>
          <button className={`nav-item ${activeTab === 'selenium' ? 'active' : ''}`} onClick={() => setActiveTab('selenium')}>
            🤖 Selenium
          </button>
          <button className={`nav-item ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
            📜 History
          </button>
        </nav>

        <div className="sidebar-footer">
          <div>
            <p className="user-label">Signed in as</p>
            <p className="user-name">{user || 'Yogesh'}</p>
          </div>
          <button className="secondary-button small" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="main-header">
          <div>
            <h2>AI QA Studio</h2>
            <p>Generate test cases, export Excel, and scaffold Selenium automation with one workflow.</p>
          </div>
          <div className="status-chip">Production MVP</div>
        </header>

        <section className="workspace">
          {loading && <div className="status-banner">{loading}</div>}

          {activeTab === 'test' && (
            <div className="grid-layout">
              <section className="panel card">
                <div className="panel-header">
                  <h3>Generate Test Cases</h3>
                  <span className="badge">AI Powered</span>
                </div>
                <textarea
                  className="input-field"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter feature or requirement, e.g. login flow with password reset"
                  rows={6}
                  disabled={loading}
                />
                <div className="button-row">
                  <button className="primary-button" onClick={generateTestCases} disabled={loading}>
                    {loading ? 'Generating...' : 'Generate'}
                  </button>
                  <button className="secondary-button" onClick={downloadExcel} disabled={!testCases.length || loading}>
                    Download Excel
                  </button>
                </div>
              </section>

              <section className="panel card compact-card">
                <h3>Summary</h3>
                <div className="summary-grid">
                  <div>
                    <p className="summary-label">Generated cases</p>
                    <p className="summary-value">{testCases.length}</p>
                  </div>
                  <div>
                    <p className="summary-label">Last action</p>
                    <p className="summary-value">{history[0]?.type || 'N/A'}</p>
                  </div>
                </div>
              </section>

              <section className="panel card full-width">
                <div className="panel-header">
                  <h3>Test Cases</h3>
                  <span className="text-muted">Review AI output in one place</span>
                </div>
                {testCases.length ? (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Type</th>
                          <th>Priority</th>
                          <th>Severity</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testCases.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.type}</td>
                            <td>{item.priority}</td>
                            <td>{item.severity}</td>
                            <td>{item.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-state">No test cases yet — generate a suite to preview results here.</div>
                )}
              </section>
            </div>
          )}

          {activeTab === 'selenium' && (
            <div className="grid-layout">
              <section className="panel card">
                <div className="panel-header">
                  <h3>Selenium Suite</h3>
                  <span className="badge">Java + TestNG</span>
                </div>
                <input
                  className="input-field"
                  value={feature}
                  onChange={(e) => setFeature(e.target.value)}
                  placeholder="Describe the feature to automate"
                  disabled={loading}
                />
                <input
                  className="input-field"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Target URL"
                  disabled={loading}
                />
                <div className="button-row">
                  <button className="primary-button" onClick={generateSelenium} disabled={loading}>
                    {loading ? 'Generating...' : 'Generate'}
                  </button>
                  <button className="secondary-button" onClick={downloadZip} disabled={!pageObject || !testClass || loading}>
                    Download ZIP
                  </button>
                </div>
              </section>

              <section className="panel card full-width">
                <div className="panel-header">
                  <h3>Generated Code</h3>
                  <span className="text-muted">Click a code block to copy.</span>
                </div>
                <div className="code-tabs">
                  <button className="tab active">Page Object</button>
                  <button className="tab">Test Class</button>
                </div>
                <div className="code-block" onClick={() => navigator.clipboard.writeText(pageObject)}>
                  <pre>{pageObject || 'Generate Selenium code to preview the Page Object class.'}</pre>
                </div>
                <div className="code-block" onClick={() => navigator.clipboard.writeText(testClass)}>
                  <pre>{testClass || 'Generate Selenium code to preview the Test Class.'}</pre>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'history' && (
            <section className="panel card full-width">
              <div className="panel-header">
                <h3>History</h3>
                <span className="text-muted">Recent AI generation activity</span>
              </div>
              {history.length ? (
                <div className="history-list">
                  {history.map((item, index) => (
                    <div className="history-item" key={`${item.type}-${index}`}>
                      <div>
                        <p className="history-type">{item.type}</p>
                        <p className="history-time">{item.time}</p>
                      </div>
                      <p className="history-entry">{item.entry}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">No history available yet. Generate something to populate your timeline.</div>
              )}
            </section>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;