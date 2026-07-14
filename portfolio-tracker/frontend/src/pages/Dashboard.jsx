import { useEffect, useState } from 'react';
import api from '../api/axios';
import AllocationChart from '../components/AllocationChart';
import PortfolioChart from '../components/PortfolioChart';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, portfolioRes] = await Promise.all([
          api.get('/portfolio/dashboard'),
          api.get('/portfolio')
        ]);
        setSummary(summaryRes.data);
        setStocks(portfolioRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="loading-text">Loading dashboard...</p>;

  const profitLossClass = Number(summary.profitLoss) >= 0 ? 'positive' : 'negative';

  return (
    <div className="container">
      <div className="summary-cards">
        <div className="card">
          <h3>Total Investment</h3>
          <p>${summary.totalInvestment}</p>
        </div>
        <div className="card">
          <h3>Current Value</h3>
          <p>${summary.currentValue}</p>
        </div>
        <div className="card">
          <h3>Profit / Loss</h3>
          <p className={profitLossClass}>${summary.profitLoss} ({summary.profitLossPercent}%)</p>
        </div>
        <div className="card">
          <h3>Total Holdings</h3>
          <p>{stocks.length}</p>
        </div>
      </div>

      {stocks.length > 0 ? (
        <div className="charts-grid">
          <div className="chart-box">
            <h3 style={{ marginBottom: '12px' }}>Asset Allocation</h3>
            <AllocationChart allocation={summary.allocation} />
          </div>
          <div className="chart-box">
            <h3 style={{ marginBottom: '12px' }}>Investment vs Current Value</h3>
            <PortfolioChart stocks={stocks} />
          </div>
        </div>
      ) : (
        <p className="loading-text">Add stocks to your portfolio to see charts.</p>
      )}
    </div>
  );
};

export default Dashboard;
