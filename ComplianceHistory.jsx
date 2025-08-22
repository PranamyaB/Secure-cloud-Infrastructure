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

const ComplianceHistory = () => {
  const data = {
    labels: ["PCI", "HIPAA", "GDPR", "ISO 27001"],
    datasets: [
      {
        label: "Compliance Status",
        data: [85, 90, 75, 80],
        backgroundColor: ["#4bc0c0", "#36a2eb", "#ffcd56", "#ff6384"],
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
        text: "Compliance Adherence (%)",
        font: { size: 24 },
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h2>Compliance Dashboard</h2>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <Bar data={data} options={options} width={600} height={300} />
      </div>
    </div>
  );
};

export default ComplianceHistory;
