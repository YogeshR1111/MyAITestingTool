import ApiError from '../utils/apiError.js';
import { buildExcelBuffer } from '../utils/excelGenerator.js';
import { generateTestCases } from '../services/openaiService.js';

export const generateTests = async (req, res) => {
  const { input } = req.body;
  console.log('Received input for test generation:', input);
  
  if (!input || typeof input !== 'string' || !input.trim()) {
    throw new ApiError(400, 'Feature input is required');
  }

  const test_cases = await generateTestCases(input.trim());

  res.status(200).json({
    success: true,
    data: { test_cases },
    error: null,
  });
};

export const downloadExcel = async (req, res) => {
  const { test_cases } = req.body;

  if (!Array.isArray(test_cases) || test_cases.length === 0) {
    throw new ApiError(400, 'test_cases array is required');
  }

  const buffer = buildExcelBuffer(test_cases);

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="test-cases.xlsx"');
  res.status(200).send(buffer);
};
