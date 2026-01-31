# Experimental Analysis of Server-Side Caching for Web Performance

This repository contains the complete source code used in the experimental study
titled **"Experimental Analysis of Server-Side Caching for Web Performance"**.

The objective of this experiment is to analyze and compare the response time
of two functionally identical server-side web applications:
- One implemented **without caching**
- One implemented **with in-memory caching (TTL-based)**

---

## 📁 Project Structure

Caching-experiment/
├── index.js # Express.js server without caching
├── index_2.js # Express.js server with in-memory caching
├── package.json
└── README.md


---

## 🚀 Technologies Used
- Node.js
- Express.js
- JavaScript (in-memory caching using server RAM)
- Postman (for sending HTTP requests)

---

## ⚙️ How to Run the Experiment

### 1️⃣ Install dependencies
```bash
npm install

2️⃣ Run the server WITHOUT caching
node index.js
3️⃣ Run the server WITH caching
node index_2.js
Each server exposes the same HTTP GET endpoint and is intended to be run
independently (in separate terminal windows) to ensure a fair performance
comparison.

🧪 Experimental Methodology

Both servers are executed on the same machine

Identical request endpoints, headers, and payloads are used

Requests are sent sequentially using Postman

Response time is measured on the server side

The cached server uses a fixed Time-To-Live (TTL) value to invalidate cache entries

📊 Results Summary

The non-cached server consistently exhibits higher response times due to repeated computation

The cached server demonstrates a significant reduction in response time after the initial request

Subsequent requests within the TTL window are served directly from memory

🎓 Academic Purpose

This repository is provided to ensure reproducibility of the experimental
results presented in the associated research paper. It is intended for:

Academic research

Educational demonstrations

Performance optimization studies

👤 Author

Mohammad Umar
Department of Computer Engineering
Allenhouse Business School, Kanpur, India
