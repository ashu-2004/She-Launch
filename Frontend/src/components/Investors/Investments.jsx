import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,Label 
} from 'recharts';
import axios from 'axios';
import { Modal } from 'react-bootstrap';
import { loadStripe } from "@stripe/stripe-js";
import { toast } from 'react-toastify';


const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
const Investments = () => {
  const [activeTab, setActiveTab] = useState('connected');
  const [selectedEntrepreneurId,setSelectedEntrepreneurId] = useState(null);
  const [selectedEntrepreneur, setSelectedEntrepreneur] = useState(null);
  const [investmentAmount, setInvestmentAmount] = useState("");
const [investmentMessage, setInvestmentMessage] = useState("");


  const handleStripePayment = async () => {
    if (!selectedEntrepreneurId) {
      toast.error("No entrepreneur selected!");
      return;
    }
    try {
      const token = localStorage.getItem("token");
     
      const res = await axios.post(
        "/api/investors/create-checkout-session",
        {
          amount: investmentAmount,
          entrepreneurId: selectedEntrepreneurId, // <--- add this
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const stripe = await stripePromise; // <--- this is important
      const result = await stripe.redirectToCheckout({
        sessionId: res.data.id,
      });

      if (result.error) {
        toast.error(result.error.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "Payment failed");
    }
  };

  const [totalInvestments, setTotalInvestments] = useState(0);

  const handleGetTotalInvestments = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get("/api/investors/getTotalInvestemnts", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTotalInvestments(response.data.totalInvestments);
  } catch (error) {
    toast.error("Error fetching total investments");
  }
};

  useEffect(() => {
    handleGetTotalInvestments();
  }, []);


  const [lineData, setLineData] = useState([]);

const fetchMonthlyInvestments = async () => {
  try {
    const token = localStorage.getItem("token");
    // const investorId = "someInvestorId"; // or extract from token

    const response = await axios.get(`/api/investors/getMonthlyInvestments`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setLineData(response.data); // [{ month: "Jan", total: 12000 }, ...]
  } catch (error) {
    console.error("Error fetching monthly investments:", error);
  }
};

useEffect(() => {
  fetchMonthlyInvestments();
}, []);


  const [entrepreneurs, setEntrepreneurs] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    const fetchEntrepreneurs = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No token found");
          return;
        }

        const res = await axios.get("/api/investors/invested-entrepreneurs", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Fetched Entrepreneurs:", res.data.entrepreneurs);
        setEntrepreneurs(res.data.entrepreneurs);
      } catch (error) {
        console.error("Error fetching entrepreneurs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntrepreneurs();
  }, []);



  // Dummy investment data
  const pieData = [
    { name: 'Percentage discount', value: 72 },

  ];

  const COLORS = ['#4c6ef5', '#a5d8ff', '#1971c2'];


   const [acceptedConnections, setAcceptedConnections] = useState([]);

     const [showModal, setShowModal] = useState(false);
     


   const fetchConnections = async () => {
    try {
       const token = localStorage.getItem("token");

      const response = await axios.get("/api/investors/get-connections", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const allConnections = response.data.connections || [];
      console.log("All Connections:", allConnections);
      setAcceptedConnections(
        allConnections.filter((c) => c.status === "Accepted")
      );
    } catch (error) {
      console.error("Error fetching connections:", error);
    }
  };
   
  useEffect(() => {
  fetchConnections();
  }, []);

  
  const bufferToBase64 = (bufferData) => {
    if (!bufferData) return null;
    const binary = new Uint8Array(bufferData).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ''
    );
    return window.btoa(binary);
  };

  const base64Image = entrepreneurs?.profileImage?.data?.data
    ? `data:${entrepreneurs.profileImage.contentType};base64,${bufferToBase64(entrepreneurs.profileImage.data.data)}`
    : "/default-avatar.png";

  

  return (
    <div className="container mt-2">
      <h3 className="mb-2">Investments Page</h3>

      {/* Filter-style Tabs */}
   <div className="d-flex gap-3 mb-4" style={{ justifyContent: 'center' }}>
  <button
    className={`btn px-4 py-2 rounded-pill shadow-sm border-0 transition-all ${
      activeTab === 'connected'
        ? 'btn-dark fw-bold'
        : 'btn-outline-primary text-primary bg-white'
    }`}
    onClick={() => setActiveTab('connected')}
  >
    <i className="bi bi-people-fill me-2"></i> Connected Users
  </button>

  <button
    className={`btn px-4 py-2 rounded-pill shadow-sm border-0 transition-all ${
      activeTab === 'invested'
        ? 'btn-dark fw-bold'
        : 'btn-outline-primary text-primary bg-white'
    }`}
    onClick={() => setActiveTab('invested')}
  >
    <i className="bi bi-currency-dollar me-2"></i> Invested Investors
  </button>
</div>


      {/* Content based on selected tab */}
      <div className="border p-3 rounded bg-light">
        {activeTab === 'connected' && (
          <div>
            <h5 className='mb-4'>Connected Users</h5>
{/* Investor Cards */}
      <div className="row">
       {acceptedConnections.map((ent, index) => {
  const entrepreneur = ent.entrepreneur;

  const bufferToBase64 = (bufferData) => {
    if (!bufferData) return null;
    const binary = new Uint8Array(bufferData).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ''
    );
    return window.btoa(binary);
  };

  const base64Image = entrepreneur?.profileImage?.data?.data
    ? `data:${entrepreneur.profileImage.contentType};base64,${bufferToBase64(entrepreneur.profileImage.data.data)}`
    : "/default-avatar.png";

  return (

    <div className="col-md-6 mb-4" key={index}>
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex">
         <img
  src={
   base64Image
  }
  alt={entrepreneur?.name || "User"}
  className="rounded-circle me-3"
  width="70"
  height="70"
/>


          <div>
            <h5 className="card-title mb-0">{entrepreneur?.name}</h5>
            <small className="text-muted">{entrepreneur?.startupname}</small>
            <br />
            {entrepreneur?.handle && (
              <a href="#" className="text-primary small">
                {entrepreneur.handle}
              </a>
            )}
             <p className="card-text">{entrepreneur?.contactno}</p>
            <p className="card-text">{entrepreneur?.description}</p>
<button
  className="btn btn-sm"
  style={{ backgroundColor: "#a754e6", color: "white" }}
  data-bs-toggle="modal"
  data-bs-target="#investModal"
  onClick={() =>{ setShowModal(true)
    setSelectedEntrepreneurId(entrepreneur?._id);
    setSelectedEntrepreneur(entrepreneur);
  }
  } // Optional for sending ID
  
>
  Invest Now
</button>

          </div>
        </div>
      </div>
    </div>
  );
})}

      </div>
          </div>
        )}

  {activeTab === 'invested' && (
  <div>
    <h5 className="mb-4">Invested Investors</h5>

    <div className="row">
      {/* Donut Chart */}
      <div className="col-md-6 mb-4">
        <div className="card p-3">
          <h6>Total Investments</h6>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}

                {/* Center Label */}
                <Label
                  value={totalInvestments}
                  position="center"
                  fontSize="24px"
                  fontWeight="bold"
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>

         {/* <ul className="list-unstyled">
  {pieData.map((item, index) => {
    const percentage = ((item.value / totalInvestments) * 100).toFixed(1);
    return (
      <li key={index} className="d-flex justify-content-between">
        <span style={{ color: COLORS[index] }}>{item.name}</span>
        <span>{percentage}%</span>
      </li>
    );
  })}
</ul> */}

        </div>
      </div>

      {/* Line Chart */}
  
<div className="col-md-6 mb-4">
  <div className="card p-3">
    <h6>Monthly Investment Trends</h6>
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="total"   
          stroke="#1c7ed6"
          strokeWidth={3}
          name="Investments"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>

    </div>

    {/* Invested Entreprenurs Cards */}

   <div className="row">
  {entrepreneurs.map((ent, index) => (
    <div className="col-md-6 mb-4" key={index}>
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex">
          <img
         src={
  ent.profileImage?.data
    ? `data:${ent.profileImage.contentType};base64,${ent.profileImage.data}`
    : "/default-avatar.png"
}

            alt={ent.name}
            className="rounded-circle me-3"
            width="70"
            height="70"
          />
          <div>
            <h5 className="card-title mb-0">{ent.name}</h5>
            <small className="text-muted">{ent.role}</small>
            <br />
            <a href="#" className="text-primary small">{ent.handle}</a>
            <p className="card-text mt-2">{ent.description}</p>

            {/* ✅ Show total invested amount */}
            <p className="fw-bold text-success">
              Invested: ₹{ent.totalInvested.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

  </div>
)}


  <Modal
  show={showModal}
  onHide={() => setShowModal(false)}
  centered
  size="lg"
>
  <Modal.Body style={{ padding: "0", background: "transparent" }}>
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Invest in {selectedEntrepreneur?.name}</h5>
        <p className="card-text">
          Are you sure you want to invest in this entrepreneur?
        </p>

        {/* Input for investment amount */}
        <div className="mb-3">
          <label htmlFor="investmentAmount" className="form-label">Investment Amount</label>
          <input
            type="number"
            className="form-control"
            id="investmentAmount"
            placeholder="Enter amount"
            value={investmentAmount}
            onChange={(e) => setInvestmentAmount(e.target.value)}
          />
        </div>

        {/* Input for message */}
        <div className="mb-3">
          <label htmlFor="investmentMessage" className="form-label">Message</label>
          <textarea
            className="form-control"
            id="investmentMessage"
            rows="3"
            placeholder="Enter a message (optional)"
            value={investmentMessage}
            onChange={(e) => setInvestmentMessage(e.target.value)}
          ></textarea>
        </div>

        {/* Action buttons */}
        <button
          className="btn btn-primary"
          onClick={() => {
            // Handle investment logic here
            console.log("Amount:", investmentAmount);
            console.log("Message:", investmentMessage);
            setShowModal(false);
            handleStripePayment();
          }}
        >
          Confirm Investment
        </button>
        <button
          className="btn btn-secondary ms-2"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  </Modal.Body>
</Modal>

      </div>



    </div>
  );
};

export default Investments;
