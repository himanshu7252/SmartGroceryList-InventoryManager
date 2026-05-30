const emptyForm = {
  name: '',
  category: 'Kitchen',
  quantity: 1,
  unit: 'pcs',
  minStockLevel: 5,
  expiryDate: '',
  notes: ''
};

const GroceryForm = ({ formData, setFormData, onSubmit, editingId, onCancel }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: name === 'quantity' || name === 'minStockLevel' ? Number(value) : value
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Item Management</p>
          <h2>{editingId ? 'Edit Grocery Item' : 'Add Grocery Item'}</h2>
        </div>
        {editingId ? (
          <button type="button" className="button button-secondary" onClick={resetForm}>
            Cancel Edit
          </button>
        ) : null}
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        <label>
          Item Name
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Milk, Rice, Bread..." />
        </label>
        <label>
          Category
          <input name="category" value={formData.category} onChange={handleChange} placeholder="Kitchen, Dairy, Produce" />
        </label>
        <label>
          Quantity
          <input name="quantity" type="number" min="0" value={formData.quantity} onChange={handleChange} />
        </label>
        <label>
          Unit
          <input name="unit" value={formData.unit} onChange={handleChange} placeholder="kg, L, pcs" />
        </label>
        <label>
          Minimum Stock Level
          <input name="minStockLevel" type="number" min="0" value={formData.minStockLevel} onChange={handleChange} />
        </label>
        <label>
          Expiry Date
          <input name="expiryDate" type="date" value={formData.expiryDate} onChange={handleChange} />
        </label>
        <label className="full-width">
          Notes
          <textarea name="notes" rows="3" value={formData.notes} onChange={handleChange} placeholder="Family pack, weekly purchase, etc." />
        </label>

        <div className="form-actions full-width">
          <button type="submit" className="button button-primary">
            {editingId ? 'Update Item' : 'Add Item'}
          </button>
          <button type="button" className="button button-ghost" onClick={resetForm}>
            Clear
          </button>
        </div>
      </form>
    </section>
  );
};

export default GroceryForm;