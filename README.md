
# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React and Vite. It helps users calculate their monthly loan payments based on the loan amount, annual interest rate, and loan tenure.

## Features

- Enter loan amount, interest rate, and loan tenure.
- Calculate monthly EMI.
- View total interest payable.
- View total payment amount.
- Validate user inputs.
- Supports zero-interest calculations.
- Responsive layout for different screen sizes.
- Displays amounts in Indian Rupee format.

## Technologies Used

- React
- JavaScript
- CSS
- Vite

## EMI Formula

For loans with an interest rate greater than zero:

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:
- P = Loan amount
- R = Monthly interest rate
- N = Loan tenure in months

For a zero-interest loan, EMI = Loan Amount / Number of Months.

## Run Locally

1. Clone the repository:

   `git clone https://github.com/kajavas954-cloud/loan-emi-calculator.git`

2. Open the project folder:

   `cd loan-emi-calculator`

3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local URL shown in your terminal.

## Project Structure

```text
loan-emi-calculator/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## GitHub Repository

https://github.com/kajavas954-cloud/loan-emi-calculator

