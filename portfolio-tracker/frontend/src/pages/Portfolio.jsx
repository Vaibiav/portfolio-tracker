import { useEffect, useState } from 'react';
import api from '../api/axios';
import StockCard from '../components/StockCard';
import AddStockForm from '../components/AddStockForm';

const Portfolio = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchPortfolio = async () => {
    try {
      const { data } = await api.get('/portfolio');
      setStocks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const handleAdd = async (stockData) => {
    try {
      await api.post('/portfolio', stockData);
      setShowForm(false);
      fetchPortfolio();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await api.delete(`/portfolio/${id}`);
      fetchPortfolio();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="loading-text">Loading portfolio...</p>;

  return (
    <div className="container">
      <div className="section-header">
        <h2>My Portfolio</h2>
        <button className="btn-primary" style={{ width: 'auto', padding: '10px 18px' }} onClick={() => setShowForm(true)}>
          + Add Stock
        </button>
      </div>

      {stocks.length === 0 ? (
        <p className="loading-text">No stocks added yet. Click "Add Stock" to get started.</p>
      ) : (
        <div className="stock-list">
          {stocks.map((stock) => (
            <StockCard key={stock._id} stock={stock} onRemove={handleRemove} />
          ))}
        </div>
      )}

      {showForm && <AddStockForm onAdd={handleAdd} onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Portfolio;
