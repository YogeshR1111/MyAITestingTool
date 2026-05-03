import { useRef, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { downloadSelenium, generateSelenium } from '../services/api';

export default function SeleniumPage({ showToast }) {
  const [feature, setFeature] = useState('');
  const [url, setUrl] = useState('');
  const [pageObject, setPageObject] = useState('');
  const [testClass, setTestClass] = useState('');
  const [activeTab, setActiveTab] = useState('page_object');
  const [isLoading, setIsLoading] = useState(false);
  const codeRef = useRef(null);

  const handleGenerate = async () => {
    if (!feature.trim() || !url.trim()) {
      showToast('error', 'Missing fields', 'Feature and URL are required.');
      return;
    }

    setIsLoading(true);

    try {
      const result = await generateSelenium(feature, url);
      setPageObject(result.page_object);
      setTestClass(result.test_class);
      showToast('success', 'Generated', 'Selenium code is ready.');
      codeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      showToast('error', 'Generation failed', error?.response?.data?.error?.message || error.message || 'Unable to generate Selenium code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (content, label) => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    showToast('success', 'Copied', `${label} copied to clipboard.`);
  };

  const handleDownload = async () => {
    if (!pageObject || !testClass) {
      showToast('error', 'No code', 'Generate Selenium code before downloading.');
      return;
    }

    try {
      await downloadSelenium(pageObject, testClass);
      showToast('success', 'Downloaded', 'Selenium ZIP download started.');
    } catch (error) {
      showToast('error', 'Download failed', error?.response?.data?.error?.message || error.message || 'Unable to download Selenium ZIP.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <Card title="Selenium Framework Generator">
          <div className="space-y-6">
            <Input
              label="Feature description"
              value={feature}
              onChange={(event) => setFeature(event.target.value)}
              placeholder="Describe the workflow or feature to automate..."
            />
            <Input
              label="Target URL"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com/login"
            />
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={handleGenerate} disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Generate'}
              </Button>
              <Button variant="secondary" onClick={handleDownload} disabled={!pageObject || !testClass || isLoading}>
                Download ZIP
              </Button>
            </div>
          </div>
        </Card>

        <Card title="Usage notes">
          <p className="text-sm text-slate-600">The generated code includes a Page Object and a TestNG test class ready for a Java Selenium project.</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>• Uses WebDriverManager and explicit waits.</li>
            <li>• Contains assertions for stable validation.</li>
            <li>• Works with common login and form flows.</li>
          </ul>
        </Card>
      </div>

      <div ref={codeRef} className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Generated Selenium code</h2>
            <p className="text-sm text-slate-500">Switch between the Page Object and Test Class output.</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('page_object')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${activeTab === 'page_object' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Page Object
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('test_class')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${activeTab === 'test_class' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              Test Class
            </button>
          </div>
        </div>

        {pageObject || testClass ? (
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {activeTab === 'page_object' ? 'Page Object' : 'Test Class'}
              </h3>
              <Button variant="secondary" onClick={() => handleCopy(activeTab === 'page_object' ? pageObject : testClass, activeTab === 'page_object' ? 'Page Object' : 'Test Class')}>
                Copy code
              </Button>
            </div>
            <pre className="max-h-[520px] overflow-auto rounded-3xl border border-slate-100 bg-slate-950 p-5 text-xs leading-6 text-slate-100">
              {activeTab === 'page_object' ? pageObject || 'Generate Selenium code to preview the Page Object.' : testClass || 'Generate Selenium code to preview the Test Class.'}
            </pre>
          </div>
        ) : (
          <Card className="border-dashed border-slate-300 bg-slate-50 text-center text-slate-500">
            <p className="text-base">No Selenium code generated yet. Start by entering your feature and URL.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
