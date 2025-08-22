import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const IAMHistory = () => {
  const data = {
    labels: ["Admin", "Developer", "Analyst", "Guest"],
    datasets: [
      {
        label: "User Roles Distribution",
        data: [12, 19, 7, 5],
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">IAM Dashboard</h2>
      <div style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Pie data={data} width={400} height={300} />
      </div>
    </div>
  );
};

export default IAMHistory;
