import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,  
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const NetworkHistory = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Threats Detected",
        data: [5, 9, 6, 7, 4, 3],
        borderColor: "#ff6384",
        backgroundColor: "rgba(255,99,132,0.2)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 18 } },
      },
      title: {
        display: true,
        text: "Monthly Threat Detection Trend",
        font: { size: 24 },
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h2>Network Security Dashboard</h2>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Line data={data} options={options} width={600} height={300} />
      </div>
    </div>
  );
};

export default NetworkHistory;
