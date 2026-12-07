import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [interest, setInterest] = useState("");
  const [period, setPeriod] = useState("");

  const [errors, setErrors] = useState({});

  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  // Calculate EMI
  const calculateEMI = (e) => {
    e.preventDefault();

    let newErrors = {};

    const principal = Number(amount);
    const annualInterest = Number(interest);
    const months = Number(period);

    // Validate loan amount
    if (
      amount.trim() === "" ||
      !Number.isFinite(principal) ||
      principal <= 0
    ) {
      newErrors.amount = "Please enter a valid loan amount.";
    }

    // Validate interest rate
    if (
      interest.trim() === "" ||
      !Number.isFinite(annualInterest) ||
      annualInterest < 0
    ) {
      newErrors.interest = "Please enter a valid interest rate.";
    }

    // Validate loan duration
    if (
      period.trim() === "" ||
      !Number.isInteger(months) ||
      months <= 0
    ) {
      newErrors.period = "Please enter a valid duration in months.";
    }

    setErrors(newErrors);

    // Stop calculation if errors exist
    if (Object.keys(newErrors).length > 0) {
      setEmi(null);
      setTotalInterest(null);
      setTotalPayment(null);
      return;
    }

    // Convert annual interest rate into monthly interest rate
    const monthlyRate = annualInterest / 12 / 100;

    let monthlyEMI;

    // Handle zero interest rate
    if (monthlyRate === 0) {
      monthlyEMI = principal / months;
    } else {
      const ratePower = Math.pow(1 + monthlyRate, months);

      monthlyEMI =
        (principal * monthlyRate * ratePower) / (ratePower - 1);
    }

    // Calculate total payment and interest
    const totalAmount = monthlyEMI * months;
    const interestAmount = totalAmount - principal;

    setEmi(monthlyEMI);
    setTotalInterest(interestAmount);
    setTotalPayment(totalAmount);
  };

  // Format amount into Indian currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="container">
      <div className="calculator">

        <h1>Loan EMI Calculator</h1>

        <p className="description">
          Calculate your monthly loan EMI easily.
        </p>

        <form onSubmit={calculateEMI}>

          {/* Loan Amount */}
          <div className="input-group">
            <label>Loan Amount (₹)</label>

            <input
              type="number"
              placeholder="Enter loan amount"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            {errors.amount && (
              <p className="error">{errors.amount}</p>
            )}
          </div>

          {/* Interest Rate */}
          <div className="input-group">
            <label>Annual Interest Rate (%)</label>

            <input
              type="number"
              placeholder="Enter interest rate"
              min="0"
              step="any"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            />

            {errors.interest && (
              <p className="error">{errors.interest}</p>
            )}
          </div>

          {/* Loan Duration */}
          <div className="input-group">
            <label>Loan Duration (Months)</label>

            <input
              type="number"
              placeholder="Enter loan duration in months"
              min="1"
              step="1"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            />

            {errors.period && (
              <p className="error">{errors.period}</p>
            )}
          </div>

          <button type="submit">
            Calculate EMI
          </button>

        </form>

        {/* Display Results */}
        {emi !== null && (
          <div className="result">

            <h2>Loan Summary</h2>

            <div className="result-item">
              <span>Monthly EMI</span>
              <strong>{formatCurrency(emi)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatCurrency(totalInterest)}</strong>
            </div>

            <div className="result-item">
              <span>Total Payment</span>
              <strong>{formatCurrency(totalPayment)}</strong>
            </div>

          </div>
        )}

        <p className="footer">
          Note: This calculator provides estimated values.
          Actual loan terms may vary.
        </p>

      </div>
    </div>
  );
}

export default App;
