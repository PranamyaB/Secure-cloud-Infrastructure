import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const DataSecurityHistory = () => {
  const data = {
    labels: ["File Encryption", "Backups", "Access Control", "DLP Policies"],
    datasets: [
      {
        label: "Implementation Status",
        data: [80, 70, 90, 60],
        backgroundColor: ["#36a2eb", "#4bc0c0", "#9966ff", "#ff9f40"],
        borderWidth: 1,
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
        text: "Data Security Measures (%)",
        font: { size: 24 },
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h2>Data Security Dashboard</h2>
      <div style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Doughnut data={data} options={options} width={400} height={300} />
      </div>
    </div>
  );
};

export default DataSecurityHistory;
