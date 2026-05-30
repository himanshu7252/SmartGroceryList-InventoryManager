import express from 'express';
import {
  getGroceryItems,
  createGroceryItem,
  updateGroceryItem,
  deleteGroceryItem,
  updateStock
} from '../controllers/groceryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateGroceryItem, validateStockUpdate } from '../middleware/validators.js';

const router = express.Router();

router.use(protect);
router.get('/', getGroceryItems);
router.post('/', validateGroceryItem, createGroceryItem);
router.put('/:id', validateGroceryItem, updateGroceryItem);
router.patch('/:id/stock', validateStockUpdate, updateStock);
router.delete('/:id', deleteGroceryItem);

export default router;