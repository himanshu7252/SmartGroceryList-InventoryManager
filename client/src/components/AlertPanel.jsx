const AlertPanel = ({ lowStockItems, expirySoonItems, shoppingList }) => {
  return (
    <section className="alerts-grid">
      <article className="panel alert-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Alerts</p>
            <h2>Low Stock</h2>
          </div>
        </div>
        <ul className="alert-list">
          {lowStockItems.length === 0 ? <li>No low stock items right now.</li> : lowStockItems.map((item) => <li key={item._id}>{item.name} - {item.quantity} {item.unit}</li>)}
        </ul>
      </article>

      <article className="panel alert-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Alerts</p>
            <h2>Expiry Soon</h2>
          </div>
        </div>
        <ul className="alert-list">
          {expirySoonItems.length === 0 ? <li>No items expiring soon.</li> : expirySoonItems.map((item) => <li key={item._id}>{item.name} - {new Date(item.expiryDate).toLocaleDateString()}</li>)}
        </ul>
      </article>

      <article className="panel alert-panel full-width-card">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Shopping List</p>
            <h2>Auto Generated List</h2>
          </div>
        </div>
        <ul className="alert-list shopping-list">
          {shoppingList.length === 0 ? <li>Shopping list is empty. Stock levels are healthy.</li> : shoppingList.map((item) => <li key={item.id}>{item.name} - Buy at least {item.minStockLevel + 1 - item.quantity} {item.unit}</li>)}
        </ul>
      </article>
    </section>
  );
};

export default AlertPanel;