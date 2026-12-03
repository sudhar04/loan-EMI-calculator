# 💰 Loan EMI Calculator

A modern, responsive Loan EMI Calculator built using **React, TypeScript, Vite, and Tailwind CSS**. It helps users calculate their monthly loan instalments, total interest, and total repayment amount based on their loan details.

---

## 🚀 Live Demo

🔗 **Live Website:** https://loan-emi-calculator1.vercel.app/

💻 **GitHub Repository:** https://github.com/sudhar04/loan-EMI-calculator

---

## ✨ Features

- 💵 **Loan Amount Input** – Enter the required loan principal amount.
- 📊 **Interest Rate Input** – Specify the annual interest rate.
- 📅 **Loan Tenure** – Enter the repayment duration in years.
- 🧮 **Monthly EMI Calculation** – Calculate monthly instalments using the standard EMI formula.
- 📈 **Total Interest** – View the total interest payable throughout the loan period.
- 💳 **Total Payment** – Calculate the complete repayment amount, including principal and interest.
- ✅ **Input Validation** – Prevent invalid values and display appropriate error messages.
- 🔄 **Reset Functionality** – Clear all inputs and calculation results.
- 📱 **Responsive Design** – Optimized for mobile, tablet, laptop, and desktop screens.
- ⚡ **Fast Performance** – Powered by Vite and React.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React.js | Frontend development |
| 📘 TypeScript | Type safety |
| ⚡ Vite | Development and build tool |
| 🎨 Tailwind CSS v4 | Styling and responsive design |
| 🧩 Lucide React | Icons |
| 🔧 Git & GitHub | Version control |

---

## 📸 Application Preview

<!-- Add your project screenshots here -->

### 🖥️ Desktop View

Add your desktop screenshot here.

### 📱 Mobile View

Add your mobile screenshot here.

---

## 🧮 EMI Calculation Formula

The application uses the standard Equated Monthly Instalment (EMI) formula:

**EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]**

Where:

- **P** = Principal loan amount
- **R** = Monthly interest rate (Annual interest rate / 12 / 100)
- **N** = Total number of monthly instalments

### 📌 Additional Calculations

**Total Payment = Monthly EMI × Number of Months**

**Total Interest = Total Payment - Principal Amount**

The application also handles zero-interest loans separately.

---

## 📂 Project Structure

```text
loan-emi-calculator/
│
├── src/
│   ├── components/
│   │   ├── CalculatorForm.tsx
│   │   ├── EmiResult.tsx
│   │   └── Header.tsx
│   │
│   ├── utils/
│   │   └── calculateEMI.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/sudhar04/loan-EMI-calculator.git
```

### 2️⃣ Navigate to the project directory

```bash
cd web-app
```

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start the development server

```bash
npm run dev
```

### 5️⃣ Open in your browser

```text
http://localhost:5173/
```

---

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 🧪 Test Scenarios

| Loan Amount | Interest Rate | Tenure |
|---:|---:|---:|
| ₹5,00,000 | 10% | 5 Years |
| ₹2,00,000 | 5% | 3 Years |
| ₹1,20,000 | 0% | 2 Years |
| ₹10,00,000 | 12% | 10 Years |

---

## 📱 Responsive Design

The application is designed to provide a consistent user experience across different devices:

- 📱 Mobile Phones
- 📲 Tablets
- 💻 Laptops
- 🖥️ Desktop Screens

---

## 🎯 Project Objective

The objective of this project is to develop a simple, user-friendly financial calculator that helps users estimate monthly loan repayments and understand the overall cost of borrowing.

---

## ⚠️ Disclaimer

This calculator provides estimated loan repayment values for informational and financial planning purposes only. Actual EMI amounts may vary depending on lender policies, processing fees, additional charges, and loan terms.

---

## 👨‍💻 Developer

**Sudharsanan R.**

Junior Frontend Developer | Full Stack Developer

- 🌐 Portfolio: https://sudharsanan-portfolio.web.app
- 💼 LinkedIn: https://linkedin.com/in/sudharsanan-r-developer
- 🐙 GitHub: https://github.com/sudhar04

---

⭐ If you find this project useful, feel free to explore the repository!

**Built with ❤️ using React, TypeScript, and Tailwind CSS.**
