import XLSX from 'xlsx';

export const buildExcelBuffer = (testCases) => {
  const worksheetData = testCases.map((testCase) => ({
    ID: testCase.id,
    Type: testCase.type,
    Priority: testCase.priority,
    Severity: testCase.severity,
    Description: testCase.description,
    Steps: Array.isArray(testCase.steps) ? testCase.steps.join(' | ') : testCase.steps,
    Expected: testCase.expected_result,
  }));

  const worksheet = XLSX.utils.json_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'TestCases');

  return XLSX.write(workbook, {
    type: 'buffer',
    bookType: 'xlsx',
  });
};
