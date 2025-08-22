import React, { useState } from "react";
import IAMHistory from "./IAMhistory";
import NetworkHistory from "./NetworkHistory";
import AuditLogsHistory from "./AuditLogsHistory";
import AlertsHistory from "./AlertsHistory";
import DataSecurityHistory from "./DataSecurityHistory";
import ComplianceHistory from "./ComplianceHistory";
const cardData = [
  { id: "iam", title: "IAM History", description: "View recent IAM activities and access management events." },
  { id: "network", title: "Network History", description: "Overview of network traffic and connection logs." },
  { id: "auditlog", title: "Audit Log History", description: "Track audit logs and security events across your system." },
  { id: "alert", title: "Alert History", description: "Monitor security alerts and notifications." },
  { id: "datasecurity", title: "Data Security History", description: "Check data security incidents and compliance records." },
  { id: "compliance", title: "Compliance History", description: "Review compliance audit and regulatory status." },
];

const DashboardPage = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  const cardBgColor = "rgba(51, 65, 85, 0.8)";
  const cardHoverColor = "rgba(71, 85, 105, 0.9)";
  const cardSelectedColor = "#0ea5e9";
  const textColor = "#e0e7ff";

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "linear-gradient(to right, #151c36, #2b3758)",
        padding: "40px",
        color: textColor,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflowY: "auto",
      }}
    >
<div style={{ display: "flex", justifyContent: "center", marginBottom: "30px" }}>
  <h1 style={{ color: "#60a5fa", fontSize: "28px", textAlign: "center" }}>
    Welcome to Secure Cloud Infrastructure Dashboard
  </h1>
</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          marginBottom: "40px",
        }}
      >
        {cardData.map((card) => (
          <div
            key={card.id}
            onClick={() => setSelectedCard(card.id)}
            style={{
              backgroundColor: cardBgColor,
              padding: "25px",
              borderRadius: "12px",
              boxShadow:
                selectedCard === card.id
                  ? "0 0 15px 3px #0ea5e9"
                  : "0 4px 6px rgba(0,0,0,0.2)",
              cursor: "pointer",
              color: textColor,
              transition: "all 0.3s ease",
              minHeight: "160px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = cardHoverColor)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor =
                selectedCard === card.id ? cardSelectedColor : cardBgColor)
            }
          >
            <h3 style={{ marginBottom: "12px" }}>{card.title}</h3>
            <p style={{ flexGrow: 1, fontSize: "0.9rem", opacity: 0.85 }}>
              {card.description}
            </p>
            <button
              style={{
                alignSelf: "flex-start",
                marginTop: "15px",
                backgroundColor:
                  selectedCard === card.id ? "#fff" : cardSelectedColor,
                color: selectedCard === card.id ? cardSelectedColor : "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "6px 14px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "all 0.3s",
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCard(card.id);
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>

     <div
  style={{
    backgroundColor: cardBgColor,
    padding: "25px",
    borderRadius: "12px",
    color: textColor,
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    minHeight: "200px",
    backdropFilter: "blur(6px)",
    width: "75%",
    margin: "0 auto",
    transition: "all 0.3s ease",
  }}
>

        {selectedCard === "iam" && <IAMHistory />}
        {selectedCard === "network" && <NetworkHistory />}
        {selectedCard === "auditlog" && <AuditLogsHistory />}
        {selectedCard === "alert" && <AlertsHistory />}
        {selectedCard === "datasecurity" && <DataSecurityHistory />}
        {selectedCard === "compliance" && <ComplianceHistory />}
      </div>
    </div>
  );
};

export default DashboardPage;
