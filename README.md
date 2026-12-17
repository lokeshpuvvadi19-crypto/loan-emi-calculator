# Loan EMI Calculator

A responsive Loan EMI Calculator built using React.js and CSS. This application helps users calculate their monthly loan EMI, total interest, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly loan EMI.
- Display total interest payable.
- Display total repayment amount.
- Input validation with user-friendly error messages.
- Reset functionality to clear all inputs and results.
- Responsive design for desktop and mobile devices.
- Supports zero-interest loan calculations.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## Installation and Setup

1. Clone the repository:

   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Navigate to the project folder:

   `cd loan-emi-calculator`

3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local URL displayed in your terminal.

## EMI Formula

For a loan with monthly interest:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Total number of monthly payments

For zero interest, EMI = P / n.

## Validation

- Loan amount must be greater than zero.
- Annual interest rate must be between 0% and 100%.
- Loan tenure must be greater than zero and not exceed 40 years.

## Author

Developed as a React.js frontend assignment.