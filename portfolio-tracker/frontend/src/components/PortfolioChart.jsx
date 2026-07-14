import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const PortfolioChart = ({ stocks }) => {
  const data = {
    labels: stocks.map((stock) => stock.symbol),
    datasets: [
      {
        label: 'Invested Amount ($)',
        data: stocks.map((stock) => stock.buyPrice * stock.quantity),
        backgroundColor: '#94a3b8'
      },
      {
        label: 'Current Value ($)',
        data: stocks.map((stock) => stock.currentPrice * stock.quantity),
        backgroundColor: '#2563eb'
      }
    ]
  };

  return <Bar data={data} />;
};

export default PortfolioChart;
