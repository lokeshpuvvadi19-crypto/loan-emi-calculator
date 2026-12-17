
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [interest, setInterest] = useState("");
  const [tenure, setTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = () => {
    const P = Number(amount);
    const annualRate = Number(interest);
    const years = Number(tenure);

    setError("");

    if (amount === "" || interest === "" || tenure === "") {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(P) || P <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0 and 100.");
      return;
    }

    if (!Number.isFinite(years) || years <= 0 || years > 40) {
      setError("Tenure must be between 1 and 40 years.");
      return;
    }

    const r = annualRate / 12 / 100;
    const n = years * 12;

    let monthlyEMI;

    if (r === 0) {
      monthlyEMI = P / n;
    } else {
      monthlyEMI =
        (P * r * Math.pow(1 + r, n)) /
        (Math.pow(1 + r, n) - 1);
    }

    const payment = monthlyEMI * n;
    const interestAmount = payment - P;

    setEmi(monthlyEMI);
    setTotalInterest(interestAmount);
    setTotalPayment(payment);
  };

  const resetCalculator = () => {
    setAmount("");
    setInterest("");
    setTenure("");
    setEmi(null);
    setTotalInterest(null);
    setTotalPayment(null);
    setError("");
  };

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>

      <label>Loan Amount (₹)</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter loan amount"
      />

      <label>Interest Rate (%)</label>
      <input
        type="number"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
        placeholder="Enter annual interest rate"
      />

      <label>Loan Tenure (Years)</label>
      <input
        type="number"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
        placeholder="Enter tenure"
      />

      {error && <p className="error">{error}</p>}

      <button onClick={calculateEMI}>
        Calculate EMI
      </button>

      <button className="reset-btn" onClick={resetCalculator}>
        Reset
      </button>

      {emi !== null && (
        <div className="result">
          <h2>Monthly EMI: ₹{emi.toFixed(2)}</h2>
          <h3>Total Interest: ₹{totalInterest.toFixed(2)}</h3>
          <h3>Total Payment: ₹{totalPayment.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
