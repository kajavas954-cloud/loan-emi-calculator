
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [interest, setInterest] = useState('')
  const [tenure, setTenure] = useState('')

  const [emi, setEmi] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)
  const [totalPayment, setTotalPayment] = useState(0)

  function calculateEMI() {
    const P = Number(amount)
    const annualRate = Number(interest)
    const R = annualRate / 12 / 100
    const N = Number(tenure) * 12

    // Input validation
    if (
      amount === '' ||
      interest === '' ||
      tenure === '' ||
      P <= 0 ||
      annualRate < 0 ||
      annualRate > 100 ||
      Number(tenure) <= 0 ||
      Number(tenure) > 50
    ) {
      alert('Please enter valid values')
      return
    }

    let monthlyEMI

    // EMI calculation
    if (R === 0) {
      monthlyEMI = P / N
    } else {
      monthlyEMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1)
    }

    const interestAmount = (monthlyEMI * N) - P
    const paymentAmount = monthlyEMI * N

    setEmi(monthlyEMI)
    setTotalInterest(interestAmount)
    setTotalPayment(paymentAmount)
  }

  function formatAmount(value) {
    return value.toLocaleString('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    })
  }

  return (
    <div className="container">
      <div className="calculator">

        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payment</p>

        <label>Loan Amount (₹)</label>
        <input
          type="number"
          min="1"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Interest Rate (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          placeholder="Enter annual interest rate"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        />

        <label>Loan Tenure (Years)</label>
        <input
          type="number"
          min="1"
          max="50"
          placeholder="Enter loan tenure"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
        />

        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {emi > 0 && (
          <div className="result">
            <h2>Loan Summary</h2>

            <p>
              Monthly EMI:
              <strong> ₹{formatAmount(emi)}</strong>
            </p>

            <p>
              Total Interest:
              <strong> ₹{formatAmount(totalInterest)}</strong>
            </p>

            <p>
              Total Payment:
              <strong> ₹{formatAmount(totalPayment)}</strong>
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
