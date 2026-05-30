const EXPIRY_WINDOW_DAYS = 7;

const isLowStock = (item) => item.quantity <= item.minStockLevel;

const isExpirySoon = (item) => {
  if (!item.expiryDate) {
    return false;
  }

  const expiryDate = new Date(item.expiryDate).getTime();
  const now = Date.now();
  const differenceInDays = (expiryDate - now) / (1000 * 60 * 60 * 24);

  return differenceInDays >= 0 && differenceInDays <= EXPIRY_WINDOW_DAYS;
};

export { isLowStock, isExpirySoon, EXPIRY_WINDOW_DAYS };