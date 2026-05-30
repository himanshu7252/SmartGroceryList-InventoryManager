const isLowStock = (item) => item.quantity <= item.minStockLevel;

const isExpirySoon = (item) => {
  if (!item.expiryDate) {
    return false;
  }

  const differenceInDays = (new Date(item.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  return differenceInDays >= 0 && differenceInDays <= 7;
};

const GroceryList = ({ items, onEdit, onDelete, onAdjustStock }) => {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Inventory</p>
          <h2>Grocery List</h2>
        </div>
        <span className="muted-text">{items.length} item(s)</span>
      </div>

      <div className="table-wrap">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Min Level</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>
                  <strong>{item.name}</strong>
                  {item.notes ? <div className="muted-text small-text">{item.notes}</div> : null}
                </td>
                <td>{item.category}</td>
                <td>{item.quantity} {item.unit}</td>
                <td>{item.minStockLevel}</td>
                <td>{item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : 'N/A'}</td>
                <td>
                  <div className="status-stack">
                    {isLowStock(item) ? <span className="badge badge-warning">Low stock</span> : <span className="badge badge-success">Healthy</span>}
                    {isExpirySoon(item) ? <span className="badge badge-danger">Expiry soon</span> : null}
                  </div>
                </td>
                <td>
                  <div className="action-stack">
                    <button type="button" className="mini-button" onClick={() => onAdjustStock(item._id, 'increase', 1)}>+1</button>
                    <button type="button" className="mini-button" onClick={() => onAdjustStock(item._id, 'decrease', 1)}>-1</button>
                    <button type="button" className="mini-button" onClick={() => onEdit(item)}>Edit</button>
                    <button type="button" className="mini-button danger" onClick={() => onDelete(item._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default GroceryList;