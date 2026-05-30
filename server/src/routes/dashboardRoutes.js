import express from 'express';
import { getAlerts, getDashboardSummary } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/summary', getDashboardSummary);
router.get('/alerts', getAlerts);

export default router;