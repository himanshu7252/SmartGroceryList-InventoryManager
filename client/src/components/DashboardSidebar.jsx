const DashboardSidebar = ({ activeSection, onNavigate, onEditMode, summary }) => {
  const items = [
    { key: 'overview', label: 'Overview' },
    { key: 'form', label: 'Add Item' },
    { key: 'inventory', label: 'Inventory' },
    { key: 'alerts', label: 'Alerts' },
    { key: 'filters', label: 'Search & Filters' }
  ];

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">
        <p className="eyebrow">Workspace</p>
        <h2>Smart Grocery</h2>
        <p className="muted-text small-text">Use the shortcuts below to move through the dashboard faster.</p>
      </div>

      <nav className="sidebar-nav" aria-label="Dashboard sections">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`sidebar-button ${activeSection === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-card">
        <span className="muted-text small-text">Total Items</span>
        <strong>{summary?.totalItems ?? 0}</strong>
      </div>

      <button type="button" className="button button-primary sidebar-action" onClick={onEditMode}>
        Jump to Edit Form
      </button>
    </aside>
  );
};

export default DashboardSidebar;