# Pocketplan EMI Calculator

A responsive React app for estimating a loan’s monthly EMI, total interest, and total repayment.

## Project structure

```text
.
├── index.html
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── features/
│   │   └── emi-calculator/
│   │       └── EmiCalculator.jsx
│   └── styles/
│       └── index.css
├── package.json
├── package-lock.json
└── .gitignore
```

## Run locally

```bash
npm install
npm run dev
```

Use `npm run build` to create a production build.

## Inputs and calculation

- Loan amount: ₹10,000–₹10 crore
- Annual interest rate: 0%–36% (zero interest is supported)
- Tenure: 1–30 years

EMI uses the standard reducing-balance formula with monthly compounding. The displayed payment count is the tenure in months. This estimate excludes fees, taxes, and lender-specific adjustments.
