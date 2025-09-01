import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";

const chartData = [
  { name: "Invested", value: 238098 },
  { name: "Remaining", value: 100000 },
];

const lineChartData = [
  { day: "Mon", investment: 20000 },
  { day: "Tue", investment: 18000 },
  { day: "Wed", investment: 24000 },
  { day: "Thu", investment: 22000 },
  { day: "Fri", investment: 30000 },
  { day: "Sat", investment: 18000 },
  { day: "Sun", investment: 21000 },
];

const COLORS = ["#0f3d2e", "#e6fff3"];

const investors = [
  {
    name: "Sam Monic",
    role: "Founder",
    handle: "@sam_monic23",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    description:
      "I’ve established pagedone in 2022 and it was one of the best ideas I’ve had in my life.",
  },
  {
    name: "Radhika Lesli",
    role: "Sales Executive",
    handle: "@radhika_lesli",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    description:
      "I’m the chief executive of sales and closed valuable deals that helped pagedone in growth.",
  },
  {
    name: "Harshita Patel",
    role: "Co-Founder & CEO",
    handle: "@harshita_11",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    description:
      "I am the co-founder of pagedone and we’ve pushed our limit so far to make it successful.",
  },
  {
    name: "Alexa Kimberly",
    role: "Lead Designer",
    handle: "@alexakim.11",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    description:
      "I’ve been lead designer for pagedone since the beginning of it and enjoyed every bit.",
  },
];

function Investments() {
  return (
    <div className="container py-5">
      {/* Top Chart Section */}
      <div className="row justify-content-center align-items-start mb-5">
        {/* Donut Chart */}
        <div className="col-md-5 mb-4">
          <div
            className="p-4 rounded text-center"
            style={{
              width: "100%",
              backgroundColor: "#ffffffff",
              position: "relative",
            }}
          >
            <div
              className="d-flex justify-content-center align-items-center mb-2"
              style={{ height: "25px" }}
            >
              <span
                style={{
                  fontWeight: "500",
                  fontSize: "14px",
                  textAlign: "center",
                }}
              >
                Total Investment
              </span>
            </div>

            <div
              className="d-flex justify-content-center"
              style={{ position: "relative" }}
            >
              <PieChart width={212} height={188}>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={85}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>

              {/* Center Text */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  lineHeight: "1.2",
                }}
              >
                <div
                  style={{ fontSize: "14px", color: "#999", fontWeight: "500" }}
                >
                  Investment
                </div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#0f3d2e",
                  }}
                >
                  ₹238,098
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Line Graph */}
        <div className="col-md-7">
          <div className="p-3 rounded" style={{ backgroundColor: "#ffffffff" }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="mb-0 fw-bold">Statistics</h6>
              <div className="d-flex gap-2 align-items-center">
                <span style={{ fontSize: "12px", color: "#222" }}>
                  ● Investment
                </span>

                <select className="form-select form-select-sm w-auto">
                  <option>Monthly</option>
                  <option>Weekly</option>
                </select>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value}`} />
                <Line
                  type="monotone"
                  dataKey="investment"
                  stroke="#0f3d2e"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#7fe0c4"
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Investor Cards */}
      <div className="row">
        {investors.map((inv, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex">
                <img
                  src={inv.image}
                  alt={inv.name}
                  className="rounded-circle me-3"
                  width="70"
                  height="70"
                />
                <div>
                  <h5 className="card-title mb-0">{inv.name}</h5>
                  <small className="text-muted">{inv.role}</small>
                  <br />
                  <a href="#" className="text-primary small">
                    {inv.handle}
                  </a>
                  <p className="card-text mt-2">{inv.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Investments;
