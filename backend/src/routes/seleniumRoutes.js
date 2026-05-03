import express from 'express';
import { generateSelenium, downloadSelenium } from '../controllers/seleniumController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.post('/generate-selenium', asyncHandler(generateSelenium));
router.post('/download-selenium', asyncHandler(downloadSelenium));

export default router;
