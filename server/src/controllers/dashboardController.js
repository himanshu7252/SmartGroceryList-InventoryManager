import GroceryItem from '../models/GroceryItem.js';
import { isExpirySoon, isLowStock, EXPIRY_WINDOW_DAYS } from '../utils/alerts.js';

const getDashboardSummary = async (req, res) => {
  const items = await GroceryItem.find({ user: req.user._id }).sort({ updatedAt: -1 });

  const lowStockItems = items.filter(isLowStock);
  const expirySoonItems = items.filter(isExpirySoon);

  const categorySummary = items.reduce((accumulator, item) => {
    accumulator[item.category] = (accumulator[item.category] || 0) + 1;
    return accumulator;
  }, {});

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  res.json({
    summary: {
      totalItems: items.length,
      totalQuantity,
      lowStockCount: lowStockItems.length,
      expirySoonCount: expirySoonItems.length,
      categorySummary
    },
    lowStockItems,
    expirySoonItems,
    shoppingList: lowStockItems.map((item) => ({
      id: item._id,
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      minStockLevel: item.minStockLevel
    })),
    expiryWindowDays: EXPIRY_WINDOW_DAYS
  });
};

const getAlerts = async (req, res) => {
  const items = await GroceryItem.find({ user: req.user._id });
  const lowStockItems = items.filter(isLowStock);
  const expirySoonItems = items.filter(isExpirySoon);

  res.json({ lowStockItems, expirySoonItems });
};

export { getDashboardSummary, getAlerts };