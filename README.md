# 🧪 2110583 – Practical Software Testing and Quality Assurance  
## 📘 Section 119 – Individual Assignment  

### 🧑🏻‍💻 Submitted by: Worachart Poungtubtim (6733226921)

This repository contains the individual assignment for **2110583 – Practical Software Testing and Quality Assurance (Section 119)**.

The objective of this assignment is to design and implement automated end-to-end test cases for an ATM Web Application using **Playwright with JavaScript**. The test suite covers functional validation, negative testing, and boundary value analysis to ensure system reliability and correctness.

---

## 📋 Assignment Overview

The automated test suite validates the core functionalities of the ATM system, including:

- User Authentication (Login and Logout)  
- Deposit Transactions  
- Withdrawal Transactions  
- Transfer Transactions
- Transaction History Verification  

The implementation follows structured test design principles and incorporates reusable components to improve maintainability and readability.

**Source Website:**  
[ATM Banking Web Application](https://atm-buddy-lite.lovable.app/?fbclid=IwY2xjawOBoDxleHRuA2FlbQIxMABicmlkETFwekE4U2hZY1JsSzQ1VGdTc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHrA7efRDrz7nH4dkJdp7L8CCzTtIVBE8ShlMBHksDCKRedwWMCGi2T-ZEB8-_aem_abDokkmapiecX9CfG2r-6g)

---

## ✅ Scope of Testing

### 🔐 Login Module
- Valid login with correct credentials  
- Invalid account number  
- Invalid PIN  
- Empty input fields  
- Incorrect input format  

### 💰 Deposit Module
- Valid deposit transaction  
- Negative amount  
- Zero amount  
- Empty input  
- Alphabet input (invalid type)  
- Amount exceeding maximum limit  
- Amount below minimum limit  
- Amount contains decimal value

### 💵 Withdrawal Module
- Valid withdrawal transaction  
- Negative amount  
- Zero amount  
- Empty input 
- Alphabet input (invalid type) 
- Amount exceeding maximum limit  
- Amount exceeding current balance  
- Amount below minimum limit  
- Amount not multiple of 100   

### 🔁 Transfer Module
- Valid transfer transaction  
- Self-transfer attempt  
- Non-existent account  
- Empty account input 
- Invalid account format  
- Negative amount  
- Zero amount 
- Empty amount input 
- Invalid amount format  
- Amount exceeding maximum limit  
- Amount below minimum limit  
- Amount contains decimal value
- Remark exceeding maximum allowed length  

### 📜 Transaction History Module
- Verification of deposit records  
- Verification of withdrawal records  
- Verification of transfer records  

---

## 🛠 Technology Stack

- [Node.js](https://nodejs.org/)
- [Playwright](https://playwright.dev/)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSV (for data-driven testing)](https://datatracker.ietf.org/doc/html/rfc4180)

---

## ⚙️ Project Structure

- `tests/` – Contains test cases organized by module  
- `utils/` – Reusable utility functions (e.g., login helper)  
- `test-data/` – CSV files for data-driven testing  

The project applies:

- Data-driven testing using CSV files  
- Modular test organization  
- Reusable login utilities  
- Clear and structured test naming convention  

Example naming format:

```
[Module][Type] - TCxx - Description
```

Example:

```
[Transfer][Invalid] - TC04 - Alphabet Account
```

---

## ▶️ Installation and Execution

### 1️⃣ Install project dependencies

```
npm install
```

### 2️⃣ Install Playwright browsers

```
npx playwright install
```

### 3️⃣ Execute all test cases

```
npx playwright test
```

### 4️⃣ Execute a specific module

```
npx playwright test tests/deposit
```

### 5️⃣ View HTML test report

```
npx playwright show-report
```

---

## 🧪 Testing Techniques Applied

The following testing techniques are incorporated in this assignment:

- Positive and Negative Testing  
- Boundary Value Analysis (BVA)  
- Input Validation Testing  
- Data-Driven Testing  
- Functional Testing  

The test cases are designed to validate both expected behaviors and error-handling mechanisms of the system.

---

## 📝 Additional Notes

- The implementation follows best practices introduced during the course workshop.  
- Assertions are implemented using Playwright’s strict locator strategy to ensure deterministic element targeting and reduce test flakiness. 
- The test suite is structured for clarity, scalability, and maintainability.  

---

**Course:** 2110583 – Practical Software Testing and Quality Assurance  
**Section:** 119  