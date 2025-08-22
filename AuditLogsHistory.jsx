import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AuditLogsHistory = () => {
  const data = {
    labels: ["Login", "File Access", "Admin Actions", "Alerts"],
    datasets: [
      {
        label: "Log Count",
        data: [300, 200, 150, 100],
        backgroundColor: "#7e57c2",
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "Audit Log Summary",
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h2>Audit Logs Dashboard</h2>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Bar data={data} options={options} width={600} height={300} />
      </div>
    </div>
  );
};

export default AuditLogsHistory;
