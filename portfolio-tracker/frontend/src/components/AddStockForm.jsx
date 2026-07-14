import { useState } from 'react';

const AddStockForm = ({ onAdd, onClose }) => {
  const [symbol, setSymbol] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ symbol, companyName, quantity: Number(quantity), buyPrice: Number(buyPrice) });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3 style={{ marginBottom: '16px' }}>Add Stock</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Symbol</label>
            <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="e.g. AAPL" required />
          </div>
          <div className="form-group">
            <label>Company Name</label>
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g. Apple Inc." />
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Buy Price ($)</label>
            <input type="number" min="0" step="0.01" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} required />
          </div>
          <div className="modal-actions">
            <button type="submit" className="btn-primary">Add</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStockForm;
