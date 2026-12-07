
# Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React.js.

## Features

- Enter loan amount.
- Enter annual interest rate.
- Enter loan tenure in months.
- Calculate monthly EMI.
- Calculate total interest payable.
- Calculate total repayment amount.
- Input validation.
- Supports zero-interest calculations.
- Responsive design.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Vite

## EMI Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Loan period in months

For zero interest:

EMI = Principal / Number of months.

## How to Run the Project

1. Clone this repository.
2. Open the project folder.
3. Run npm install.
4. Run npm run dev.
5. Open the local URL in your browser.

## Note

This calculator provides estimated EMI values.
Actual loan terms may vary.
