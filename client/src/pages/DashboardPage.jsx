import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import GroceryForm from '../components/GroceryForm';
import GroceryList from '../components/GroceryList';
import AlertPanel from '../components/AlertPanel';
import DashboardSidebar from '../components/DashboardSidebar';
import {
  createGroceryItem,
  deleteGroceryItem,
  getDashboardAlerts,
  getDashboardSummary,
  getGroceryItems,
  updateGroceryItem,
  updateStock
} from '../services/groceryService';

const emptyForm = {
  name: '',
  category: 'Kitchen',
  quantity: 1,
  unit: 'pcs',
  minStockLevel: 5,
  expiryDate: '',
  notes: ''
};

const DashboardPage = () => {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [expirySoonItems, setExpirySoonItems] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeSection, setActiveSection] = useState('overview');
  const formSectionRef = useRef(null);
  const overviewSectionRef = useRef(null);
  const alertsSectionRef = useRef(null);
  const inventorySectionRef = useRef(null);
  const filtersSectionRef = useRef(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.set('search', search);
      if (category !== 'All') query.set('category', category);

      const [itemsResponse, summaryResponse, alertsResponse] = await Promise.all([
        getGroceryItems(query.toString() ? `?${query.toString()}` : ''),
        getDashboardSummary(),
        getDashboardAlerts()
      ]);

      setItems(itemsResponse.data.items);
      setSummary(summaryResponse.data.summary);
      setLowStockItems(alertsResponse.data.lowStockItems);
      setExpirySoonItems(alertsResponse.data.expirySoonItems);
      setShoppingList(summaryResponse.data.shoppingList);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const categoryOptions = useMemo(() => {
    const categories = new Set(items.map((item) => item.category));
    return ['All', ...Array.from(categories)];
  }, [items]);

  const refreshDashboard = async () => {
    await loadData();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      if (editingId) {
        await updateGroceryItem(editingId, formData);
        setMessage('Item updated successfully');
      } else {
        await createGroceryItem(formData);
        setMessage('Item added successfully');
      }

      setFormData(emptyForm);
      setEditingId(null);
      await refreshDashboard();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save item');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      minStockLevel: item.minStockLevel,
      expiryDate: item.expiryDate ? item.expiryDate.slice(0, 10) : '',
      notes: item.notes || ''
    });

    setActiveSection('form');
    window.requestAnimationFrame(() => {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleDelete = async (id) => {
    await deleteGroceryItem(id);
    setMessage('Item deleted successfully');
    await refreshDashboard();
  };

  const handleAdjustStock = async (id, action, amount) => {
    await updateStock(id, { action, amount });
    setMessage('Stock updated successfully');
    await refreshDashboard();
  };

  const clearEditMode = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  const navigateToSection = (section) => {
    setActiveSection(section);

    const sectionMap = {
      overview: overviewSectionRef,
      form: formSectionRef,
      alerts: alertsSectionRef,
      inventory: inventorySectionRef,
      filters: filtersSectionRef
    };

    sectionMap[section]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusEditForm = () => {
    setActiveSection('form');
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    await refreshDashboard();
  };

  if (loading) {
    return <div className="page-shell center-panel">Loading dashboard...</div>;
  }

  return (
    <div className="app-shell">
      <Navbar />

      <div className="dashboard-layout">
        <DashboardSidebar
          activeSection={activeSection}
          onNavigate={navigateToSection}
          onEditMode={focusEditForm}
          summary={summary}
        />

        <main className="dashboard-grid">
          <section className="hero-panel" ref={overviewSectionRef}>
            <div>
              <p className="eyebrow">Inventory Intelligence</p>
              <h2>Track groceries, stock levels, and expiry dates in one place.</h2>
              <p className="hero-copy">
                This dashboard turns a simple grocery list into a real inventory system with alerts, shopping reminders,
                and update controls that mimic professional product workflows.
              </p>
            </div>
            <SummaryCards summary={summary} />
          </section>

          {message ? <div className="message-banner">{message}</div> : null}

          <section className="panel filter-panel" ref={filtersSectionRef}>
            <form className="filter-form" onSubmit={handleSearchSubmit}>
              <label>
                Search
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search items, category, notes" />
              </label>
              <label>
                Category
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <button type="submit" className="button button-primary">Filter</button>
            </form>
          </section>

          <section ref={formSectionRef}>
            <GroceryForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              editingId={editingId}
              onCancel={clearEditMode}
            />
          </section>

          <section ref={alertsSectionRef}>
            <AlertPanel lowStockItems={lowStockItems} expirySoonItems={expirySoonItems} shoppingList={shoppingList} />
          </section>

          <section ref={inventorySectionRef}>
            <GroceryList
              items={items}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAdjustStock={handleAdjustStock}
            />
          </section>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;