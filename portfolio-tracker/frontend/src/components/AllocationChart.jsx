import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#8b5cf6', '#0891b2', '#db2777'];

const AllocationChart = ({ allocation }) => {
  const data = {
    labels: allocation.map((item) => item.symbol),
    datasets: [
      {
        data: allocation.map((item) => item.value),
        backgroundColor: COLORS.slice(0, allocation.length)
      }
    ]
  };

  return <Pie data={data} />;
};

export default AllocationChart;
