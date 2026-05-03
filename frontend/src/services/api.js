import axios from 'axios';

const client = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.URL.revokeObjectURL(url);
};

export const generateTests = async (input) => {
  const response = await client.post('/api/generate-tests', { input });
  return response.data.data.test_cases;
};

export const downloadExcel = async (testCases) => {
  const response = await client.post('/api/download-excel', { test_cases: testCases }, { responseType: 'blob' });
  downloadBlob(response.data, 'test-cases.xlsx');
};

export const generateSelenium = async (feature, url) => {
  const response = await client.post('/api/generate-selenium', { feature, url });
  return response.data.data;
};

export const downloadSelenium = async (pageObject, testClass) => {
  const response = await client.post(
    '/api/download-selenium',
    { page_object: pageObject, test_class: testClass },
    { responseType: 'blob' }
  );
  downloadBlob(response.data, 'selenium-framework.zip');
};
