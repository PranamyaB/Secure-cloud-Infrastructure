import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const AlertsHistory = () => {
  const data = {
    labels: ["Low", "Medium", "High", "Critical"],
    datasets: [
      {
        label: "Incident Severity",
        data: [10, 30, 40, 20],
        backgroundColor: ["#36a2eb", "#ffcd56", "#ff6384", "#ff0000"],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Alerts Overview",
        align: "center",
        font: {
          size: 18,
        },
      },
    },
  };

  return (
    <div className="dashboard-page">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Alerts Dashboard
      </h2>
      <div style={{ maxWidth: "400px", height: "300px", margin: "0 auto" }}>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default AlertsHistory;
  