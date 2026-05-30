import GroceryItem from '../models/GroceryItem.js';

const buildQuery = (req) => {
  const query = { user: req.user._id };
  const { search, category } = req.query;

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } }
    ];
  }

  if (category && category !== 'All') {
    query.category = category;
  }

  return query;
};

const getGroceryItems = async (req, res) => {
  const query = buildQuery(req);
  const items = await GroceryItem.find(query).sort({ updatedAt: -1 });
  res.json({ items });
};

const createGroceryItem = async (req, res) => {
  const item = await GroceryItem.create({
    ...req.body,
    user: req.user._id,
    name: req.body.name.trim(),
    category: req.body.category.trim(),
    unit: req.body.unit.trim(),
    notes: req.body.notes ? req.body.notes.trim() : '',
    expiryDate: req.body.expiryDate || undefined
  });

  res.status(201).json({ message: 'Grocery item created', item });
};

const updateGroceryItem = async (req, res) => {
  const item = await GroceryItem.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    {
      ...req.body,
      name: req.body.name?.trim(),
      category: req.body.category?.trim(),
      unit: req.body.unit?.trim(),
      notes: req.body.notes ? req.body.notes.trim() : '',
      expiryDate: req.body.expiryDate || undefined
    },
    { new: true, runValidators: true }
  );

  if (!item) {
    return res.status(404).json({ message: 'Grocery item not found' });
  }

  res.json({ message: 'Grocery item updated', item });
};

const deleteGroceryItem = async (req, res) => {
  const item = await GroceryItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });

  if (!item) {
    return res.status(404).json({ message: 'Grocery item not found' });
  }

  res.json({ message: 'Grocery item deleted' });
};

const updateStock = async (req, res) => {
  const { action, amount } = req.body;
  const item = await GroceryItem.findOne({ _id: req.params.id, user: req.user._id });

  if (!item) {
    return res.status(404).json({ message: 'Grocery item not found' });
  }

  const numericAmount = Number(amount);

  if (action === 'increase') {
    item.quantity += numericAmount;
  }

  if (action === 'decrease') {
    item.quantity = Math.max(0, item.quantity - numericAmount);
  }

  if (action === 'set') {
    item.quantity = numericAmount;
  }

  await item.save();

  res.json({ message: 'Stock updated', item });
};

export { getGroceryItems, createGroceryItem, updateGroceryItem, deleteGroceryItem, updateStock };