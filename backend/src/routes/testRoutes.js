import express from 'express';
import { generateTests, downloadExcel } from '../controllers/testController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.post('/generate-tests', asyncHandler(generateTests));
router.post('/download-excel', asyncHandler(downloadExcel));

export default router;
