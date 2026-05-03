import { useRef, useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { generateTests, downloadExcel } from '../services/api';

export default function DashboardPage({ showToast }) {
  const [input, setInput] = useState('');
  const [testCases, setTestCases] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const resultRef = useRef(null);

  const handleGenerate = async () => {
    if (!input.trim()) {
      showToast('error', 'Missing input', 'Describe a feature or requirement before generating.');
      return;
    }

    setIsLoading(true);

    try {
      const cases = await generateTests(input);
      setTestCases(cases);
      showToast('success', 'Ready', 'Generated test cases successfully.');
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      showToast('error', 'Generation failed', error?.response?.data?.error?.message || error.message || 'Unable to generate test cases.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!testCases.length) {
      showToast('error', 'No data', 'Generate test cases before downloading.');
      return;
    }

    try {
      await downloadExcel(testCases);
      showToast('success', 'Exported', 'Excel download started.');
    } catch (error) {
      showToast('error', 'Export failed', error?.response?.data?.error?.message || error.message || 'Unable to download Excel.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <Card title="Generate Test Cases">
          <div className="space-y-6">
            <Input
              label="Feature or requirement"
              multiline
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Describe the feature, user story, or expected behavior..."
            />
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={handleGenerate} disabled={isLoading}>
                {isLoading ? 'Generating...' : 'Generate'}
              </Button>
              <Button variant="secondary" onClick={handleDownload} disabled={!testCases.length || isLoading}>
                Download Excel
              </Button>
            </div>
          </div>
        </Card>

        <Card title="Quick summary">
          <div className="space-y-4 text-sm text-slate-600">
            <p>Generate AI-powered test cases for functional, edge, security and UI scenarios.</p>
            <p>Download a ready-made Excel file for stakeholder review or automation planning.</p>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-slate-500">Test cases generated</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{testCases.length}</p>
            </div>
          </div>
        </Card>
      </div>

      <div ref={resultRef} className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Test cases</h2>
            <p className="text-sm text-slate-500">Review AI-generated test scenarios and export when ready.</p>
          </div>
        </div>

        {testCases.length ? (
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft">
            <div className="max-h-[520px] overflow-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Priority</th>
                    <th className="px-6 py-4">Severity</th>
                    <th className="px-6 py-4">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {testCases.map((testCase) => (
                    <tr key={testCase.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{testCase.id}</td>
                      <td className="px-6 py-4 text-slate-600">{testCase.type}</td>
                      <td className="px-6 py-4 text-slate-600">{testCase.priority}</td>
                      <td className="px-6 py-4 text-slate-600">{testCase.severity}</td>
                      <td className="px-6 py-4 text-slate-600">{testCase.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <Card className="border-dashed border-slate-300 bg-slate-50 text-center text-slate-500">
            <p className="text-base">No test cases yet. Generate a new suite to get started.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
