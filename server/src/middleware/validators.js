const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }

  if (!email || !email.includes('@')) {
    errors.push('A valid email is required');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !email.includes('@')) {
    errors.push('A valid email is required');
  }

  if (!password) {
    errors.push('Password is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  next();
};

const validateGroceryItem = (req, res, next) => {
  const { name, category, quantity, unit, minStockLevel, expiryDate } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Item name must be at least 2 characters long');
  }

  if (!category || category.trim().length < 2) {
    errors.push('Category is required');
  }

  if (quantity === undefined || Number.isNaN(Number(quantity)) || Number(quantity) < 0) {
    errors.push('Quantity must be a valid number 0 or greater');
  }

  if (!unit || unit.trim().length < 1) {
    errors.push('Unit is required');
  }

  if (minStockLevel === undefined || Number.isNaN(Number(minStockLevel)) || Number(minStockLevel) < 0) {
    errors.push('Minimum stock level must be a valid number 0 or greater');
  }

  if (expiryDate) {
    const parsedDate = new Date(expiryDate);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.push('Expiry date must be a valid date');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  next();
};

const validateStockUpdate = (req, res, next) => {
  const { amount, action } = req.body;
  const errors = [];

  if (!['increase', 'decrease', 'set'].includes(action)) {
    errors.push('Action must be increase, decrease, or set');
  }

  if (amount === undefined || Number.isNaN(Number(amount)) || Number(amount) < 0) {
    errors.push('Amount must be a valid number 0 or greater');
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  next();
};

export { validateRegister, validateLogin, validateGroceryItem, validateStockUpdate };