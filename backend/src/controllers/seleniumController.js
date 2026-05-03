import ApiError from '../utils/apiError.js';
import { generateSeleniumCode } from '../services/openaiService.js';
import { buildSeleniumZip } from '../utils/zipGenerator.js';

export const generateSelenium = async (req, res) => {
  const { feature, url } = req.body;

  if (!feature || typeof feature !== 'string' || !feature.trim()) {
    throw new ApiError(400, 'Feature description is required');
  }

  if (!url || typeof url !== 'string' || !url.trim()) {
    throw new ApiError(400, 'Target URL is required');
  }

  const seleniumResult = await generateSeleniumCode(feature.trim(), url.trim());

  res.status(200).json({
    success: true,
    data: seleniumResult,
    error: null,
  });
};

export const downloadSelenium = async (req, res) => {
  const { page_object, test_class } = req.body;

  if (!page_object || !test_class) {
    throw new ApiError(400, 'page_object and test_class are required');
  }

  const buffer = await buildSeleniumZip(page_object, test_class);

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', 'attachment; filename="selenium-framework.zip"');
  res.status(200).send(buffer);
};
