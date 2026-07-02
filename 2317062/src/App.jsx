import React, { useState, useEffect } from "react";


const PRIORITY_LEVELS = {
  placement: 3,
  result: 2,
  event: 1,
};

export default function App() {

  const [currentPage, setCurrentPage] = useState("inbox");
  const [notifications, setNotifications] = useState([]);
  const [isStreamingActive, setIsStreamingActive] = useState(true);


  useEffect(() => {
    const seedData = [
      {
        id: "notif_1",
        type: "placement",
        message: "Google SDE-1 recruitment application portal is now active.",
        timestamp: Date.now() - 600000,
      },
      {
        id: "notif_2",
        type: "result",
        message:
          "Re-evaluation outcomes for Autumn Semester have been updated.",
        timestamp: Date.now() - 450000,
      },
      {
        id: "notif_3",
        type: "event",
        message: "Annual Tech Symposium team registrations close tonight.",
        timestamp: Date.now() - 300000,
      },
      {
        id: "notif_4",
        type: "placement",
        message:
          "Microsoft Pre-Placement Talk scheduled for tomorrow at 10:00 AM.",
        timestamp: Date.now() - 150000,
      },
      {
        id: "notif_5",
        type: "result",
        message: "Departmental grade sheets for Phase 1 are now viewable.",
        timestamp: Date.now() - 50000,
      },
    ];
    setNotifications(seedData);
  }, []);

 
  useEffect(() => {
    if (!isStreamingActive) return;

    const pipelinePool = [
      {
        type: "placement",
        message:
          "Amazon off-campus hiring drive link distributed to final year students.",
      },
      {
        type: "result",
        message:
          "Supplementary examination results published on the main portal.",
      },
      {
        type: "event",
        message:
          "Guest seminar on Cloud Architecture happening in Seminar Hall 3.",
      },
    ];

    const pipelineInterval = setInterval(() => {
      const selectedItem =
        pipelinePool[Math.floor(Math.random() * pipelinePool.length)];
      const freshRecord = {
        id: "stream_" + Math.random().toString(36).substring(2, 7),
        type: selectedItem.type,
        message: selectedItem.message,
        timestamp: Date.now(),
      };
      setNotifications((prev) => [freshRecord, ...prev]);
    }, 6000);

    return () => clearInterval(pipelineInterval);
  }, [isStreamingActive]);

 
  const processTop10Notifications = () => {
    return [...notifications]
      .sort((a, b) => {
        const scoreA = PRIORITY_LEVELS[a.type] || 0;
        const scoreB = PRIORITY_LEVELS[b.type] || 0;

        if (scoreB !== scoreA) {
          return scoreB - scoreA;
        }
        return b.timestamp - a.timestamp;
      })
      .slice(0, 10);
  };

  const top10Records = processTop10Notifications();


  const injectManualAlert = () => {
    const categories = ["placement", "result", "event"];
    const fallbackCategory =
      categories[Math.floor(Math.random() * categories.length)];
    const manualRecord = {
      id: "manual_" + Math.random().toString(36).substring(2, 6),
      type: fallbackCategory,
      message: `System Alert: Direct urgent broadcast updates regarding ${fallbackCategory} criteria.`,
      timestamp: Date.now(),
    };
    setNotifications((prev) => [manualRecord, ...prev]);
  };


  const fetchBadgeStyles = (type) => {
    switch (type) {
      case "placement":
        return {
          backgroundColor: "#fee2e2",
          color: "#991b1b",
          border: "1px solid #fca5a5",
        };
      case "result":
        return {
          backgroundColor: "#dbeafe",
          color: "#1e40af",
          border: "1px solid #93c5fd",
        };
      case "event":
        return {
          backgroundColor: "#dcfce7",
          color: "#166534",
          border: "1px solid #86efac",
        };
      default:
        return {
          backgroundColor: "#f1f5f9",
          color: "#334155",
          border: "1px solid #cbd5e1",
        };
    }
  };

  return (
    <div style={inlineLayoutStyles.appViewport}>
      {/* Global Navigation Shell */}
      <header style={inlineLayoutStyles.navBar}>
        <div style={inlineLayoutStyles.brandIdentity}>
          <span style={inlineLayoutStyles.brandText}>Campus Portal</span>
          <span style={inlineLayoutStyles.divider}>/</span>
          <span style={inlineLayoutStyles.subBrandText}>Notification Hub</span>
        </div>
        <nav style={inlineLayoutStyles.navigationLinkGroup}>
          <button
            onClick={() => setCurrentPage("inbox")}
            style={
              currentPage === "inbox"
                ? inlineLayoutStyles.activeLink
                : inlineLayoutStyles.inactiveLink
            }
          >
            Dashboard
          </button>
          <button
            onClick={() => setCurrentPage("analytics")}
            style={
              currentPage === "analytics"
                ? inlineLayoutStyles.activeLink
                : inlineLayoutStyles.inactiveLink
            }
          >
            Analytics & Reports
          </button>
          <button
            onClick={() => setCurrentPage("settings")}
            style={
              currentPage === "settings"
                ? inlineLayoutStyles.activeLink
                : inlineLayoutStyles.inactiveLink
            }
          >
            System Configuration
          </button>
        </nav>
      </header>

      {/* Main Context Wrapper */}
      <main style={inlineLayoutStyles.contentContainer}>
        {/* VIEW 1: MAIN INBOX DASHBOARD */}
        {currentPage === "inbox" && (
          <div>
            <div style={inlineLayoutStyles.viewHeader}>
              <div>
                <h1 style={inlineLayoutStyles.primaryHeading}>Stage 1</h1>
                <p style={inlineLayoutStyles.captionText}>
                  Rule-based Priority Engine processing real-time notifications
                  by Weight (Placement &gt; Result &gt; Event) and Recency.
                </p>
              </div>
              <div style={inlineLayoutStyles.actionControlBar}>
                <button
                  onClick={injectManualAlert}
                  style={inlineLayoutStyles.buttonPrimary}
                >
                  Trigger Notification
                </button>
                <button
                  onClick={() => setIsStreamingActive(!isStreamingActive)}
                  style={{
                    ...inlineLayoutStyles.buttonSecondary,
                    backgroundColor: isStreamingActive ? "#dc2626" : "#16a34a",
                  }}
                >
                  {isStreamingActive
                    ? "Pause Influx Feed"
                    : "Resume Influx Feed"}
                </button>
                <button
                  onClick={() => setNotifications([])}
                  style={inlineLayoutStyles.buttonDanger}
                >
                  Flush Memory Logs
                </button>
              </div>
            </div>

            <div style={inlineLayoutStyles.dashboardGrid}>
              {/* Primary Sorted Inbox Display Container */}
              <div style={inlineLayoutStyles.dataCard}>
                <div style={inlineLayoutStyles.cardHeaderLayout}>
                  <h2 style={inlineLayoutStyles.cardTitle}>
                    Priority Inbox (Top 10)
                  </h2>
                  <span style={inlineLayoutStyles.counterBadge}>
                    {top10Records.length} Items
                  </span>
                </div>
                <div style={inlineLayoutStyles.cardBodyListing}>
                  {top10Records.length === 0 ? (
                    <p style={inlineLayoutStyles.noDataFallback}>
                      No priority records detected.
                    </p>
                  ) : (
                    top10Records.map((item, index) => (
                      <div
                        key={item.id}
                        style={inlineLayoutStyles.rowStructure}
                      >
                        <div style={inlineLayoutStyles.rowMetaDetails}>
                          <span style={inlineLayoutStyles.indexIdentifier}>
                            #{index + 1}
                          </span>
                          <div>
                            <div style={inlineLayoutStyles.mainMessageBody}>
                              {item.message}
                            </div>
                            <span style={inlineLayoutStyles.timestampMeta}>
                              Logged at:{" "}
                              {new Date(item.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                        <span
                          style={{
                            ...inlineLayoutStyles.typeBadgeContainer,
                            ...fetchBadgeStyles(item.type),
                          }}
                        >
                          {item.type}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Secondary Raw System Log Display Container */}
              <div style={inlineLayoutStyles.dataCard}>
                <div style={inlineLayoutStyles.cardHeaderLayout}>
                  <h2 style={inlineLayoutStyles.cardTitle}>
                    Live System Influx (Raw Feed)
                  </h2>
                  <span style={inlineLayoutStyles.counterBadge}>
                    Total Stack: {notifications.length}
                  </span>
                </div>
                <div style={inlineLayoutStyles.cardBodyListing}>
                  {notifications.length === 0 ? (
                    <p style={inlineLayoutStyles.noDataFallback}>
                      Buffer memory queue is empty.
                    </p>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          ...inlineLayoutStyles.rowStructure,
                          borderLeft: "3px solid #cbd5e1",
                        }}
                      >
                        <div>
                          <div style={inlineLayoutStyles.mainMessageBody}>
                            {item.message}
                          </div>
                          <span style={inlineLayoutStyles.timestampMeta}>
                            Timestamp:{" "}
                            {new Date(item.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                        <span
                          style={{
                            ...inlineLayoutStyles.typeBadgeContainer,
                            ...fetchBadgeStyles(item.type),
                          }}
                        >
                          {item.type}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ANALYTICS & REPORTS PAGE */}
        {currentPage === "analytics" && (
          <div style={inlineLayoutStyles.dataCard}>
            <div style={inlineLayoutStyles.cardHeaderLayout}>
              <h2 style={inlineLayoutStyles.cardTitle}>
                System Metrics & Volume Performance
              </h2>
            </div>
            <div style={{ padding: "30px" }}>
              <h3
                style={{ marginTop: 0, fontSize: "1.1rem", fontWeight: "600" }}
              >
                Current Memory Stack Breakdown
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "0.9rem",
                  marginBottom: "20px",
                }}
              >
                Real-time transactional audit tracking distribution percentages
                across system buckets.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                  maxWidth: "500px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.85rem",
                      marginBottom: "5px",
                    }}
                  >
                    <span>Placement Trackers (Weight 3)</span>
                    <strong>
                      {
                        notifications.filter((n) => n.type === "placement")
                          .length
                      }
                    </strong>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      backgroundColor: "#e2e8f0",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        backgroundColor: "#991b1b",
                        width: `${(notifications.filter((n) => n.type === "placement").length / (notifications.length || 1)) * 100}%`,
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.85rem",
                      marginBottom: "5px",
                    }}
                  >
                    <span>Academic Result Bulletins (Weight 2)</span>
                    <strong>
                      {notifications.filter((n) => n.type === "result").length}
                    </strong>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      backgroundColor: "#e2e8f0",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        backgroundColor: "#1e40af",
                        width: `${(notifications.filter((n) => n.type === "result").length / (notifications.length || 1)) * 100}%`,
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.85rem",
                      marginBottom: "5px",
                    }}
                  >
                    <span>Campus Event Notifications (Weight 1)</span>
                    <strong>
                      {notifications.filter((n) => n.type === "event").length}
                    </strong>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      backgroundColor: "#e2e8f0",
                      borderRadius: "4px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        backgroundColor: "#166534",
                        width: `${(notifications.filter((n) => n.type === "event").length / (notifications.length || 1)) * 100}%`,
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: CONFIGURATION SETTINGS PAGE */}
        {currentPage === "settings" && (
          <div style={inlineLayoutStyles.dataCard}>
            <div style={inlineLayoutStyles.cardHeaderLayout}>
              <h2 style={inlineLayoutStyles.cardTitle}>
                Notification Engine Settings
              </h2>
            </div>
            <div style={{ padding: "30px", maxWidth: "600px" }}>
              <h3
                style={{ marginTop: 0, fontSize: "1.1rem", fontWeight: "600" }}
              >
                Priority Weight Stratification
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "0.9rem",
                  marginBottom: "25px",
                }}
              >
                These system rules are read-only properties mapping directly to
                the sorting interface criteria.
              </p>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.9rem",
                }}
              >
                <thead>
                  <tr
                    style={{
                      borderBottom: "2px solid #e2e8f0",
                      textAlign: "left",
                    }}
                  >
                    <th style={{ padding: "10px 5px", color: "#475569" }}>
                      Notification Category
                    </th>
                    <th style={{ padding: "10px 5px", color: "#475569" }}>
                      Priority Rank Weight
                    </th>
                    <th style={{ padding: "10px 5px", color: "#475569" }}>
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 5px", fontWeight: "500" }}>
                      placement
                    </td>
                    <td style={{ padding: "12px 5px", color: "#0f172a" }}>
                      3 (Highest)
                    </td>
                    <td style={{ padding: "12px 5px", color: "#16a34a" }}>
                      Active Enforced
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 5px", fontWeight: "500" }}>
                      result
                    </td>
                    <td style={{ padding: "12px 5px", color: "#0f172a" }}>
                      2 (Medium)
                    </td>
                    <td style={{ padding: "12px 5px", color: "#16a34a" }}>
                      Active Enforced
                    </td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 5px", fontWeight: "500" }}>
                      event
                    </td>
                    <td style={{ padding: "12px 5px", color: "#0f172a" }}>
                      1 (Standard)
                    </td>
                    <td style={{ padding: "12px 5px", color: "#16a34a" }}>
                      Active Enforced
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Structured Production CSS Configurations
const inlineLayoutStyles = {
  appViewport: {
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    margin: 0,
    padding: 0,
  },
  navBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    padding: "15px 40px",
    boxShadow: "0 1px 3px 0 rgba(0,0,0,0.05)",
  },
  brandIdentity: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "0.95rem",
  },
  brandText: {
    fontWeight: "700",
    color: "#1e3a8a",
    letterSpacing: "-0.025em",
  },
  divider: {
    color: "#cbd5e1",
    fontWeight: "300",
  },
  subBrandText: {
    fontWeight: "500",
    color: "#475569",
  },
  navigationLinkGroup: {
    display: "flex",
    gap: "12px",
  },
  activeLink: {
    padding: "8px 16px",
    backgroundColor: "#eff6ff",
    color: "#1d4ed8",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
  inactiveLink: {
    padding: "8px 16px",
    backgroundColor: "transparent",
    color: "#64748b",
    border: "none",
    borderRadius: "6px",
    fontWeight: "500",
    cursor: "pointer",
    fontSize: "0.85rem",
    transition: "all 0.15s ease",
  },
  contentContainer: {
    maxWidth: "1280px",
    margin: "40px auto",
    padding: "0 40px",
  },
  viewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "35px",
    flexWrap: "wrap",
    gap: "20px",
  },
  primaryHeading: {
    fontSize: "2.25rem",
    fontWeight: "800",
    margin: "0 0 8px 0",
    letterSpacing: "-0.04em",
    color: "#0f172a",
  },
  captionText: {
    margin: 0,
    color: "#64748b",
    fontSize: "0.95rem",
    maxWidth: "650px",
    lineHeight: "1.5",
  },
  actionControlBar: {
    display: "flex",
    gap: "10px",
  },
  buttonPrimary: {
    padding: "10px 18px",
    backgroundColor: "#1e40af",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "0.85rem",
    cursor: "pointer",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  },
  buttonSecondary: {
    padding: "10px 18px",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "0.85rem",
    cursor: "pointer",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    transition: "background-color 0.2s ease",
  },
  buttonDanger: {
    padding: "10px 18px",
    backgroundColor: "#475569",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "0.85rem",
    cursor: "pointer",
  },
  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
    gap: "30px",
  },
  dataCard: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    boxShadow:
      "0 4px 6px -1px rgba(0,0,0,0.03), 0 2px 4px -1px rgba(0,0,0,0.03)",
    overflow: "hidden",
  },
  cardHeaderLayout: {
    padding: "18px 24px",
    backgroundColor: "#fafafa",
    borderBottom: "1px solid #e2e8f0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    margin: 0,
    fontSize: "1.05rem",
    fontWeight: "700",
    color: "#1e293b",
    letterSpacing: "-0.01em",
  },
  counterBadge: {
    fontSize: "0.75rem",
    backgroundColor: "#f1f5f9",
    color: "#475569",
    padding: "4px 10px",
    borderRadius: "9999px",
    fontWeight: "600",
    border: "1px solid #e2e8f0",
  },
  cardBodyListing: {
    padding: "10px 0",
    maxHeight: "520px",
    overflowY: "auto",
  },
  rowStructure: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    borderBottom: "1px solid #f1f5f9",
    transition: "background-color 0.15s ease",
  },
  rowMetaDetails: {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
  },
  indexIdentifier: {
    fontSize: "0.9rem",
    fontWeight: "700",
    color: "#2563eb",
    minWidth: "24px",
    marginTop: "2px",
  },
  mainMessageBody: {
    fontSize: "0.9rem",
    fontWeight: "500",
    color: "#334155",
    lineHeight: "1.4",
    marginBottom: "4px",
  },
  timestampMeta: {
    fontSize: "0.75rem",
    color: "#94a3b8",
  },
  typeBadgeContainer: {
    fontSize: "0.7rem",
    padding: "3px 8px",
    borderRadius: "4px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.025em",
  },
  noDataFallback: {
    textAlign: "center",
    padding: "40px 0",
    color: "#94a3b8",
    fontSize: "0.9rem",
    margin: 0,
  },
};
