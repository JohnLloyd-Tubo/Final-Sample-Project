# AquaFlow | Barangay Water Billing Management System
AquaFlow is a comprehensive web-based management platform designed for barangays to streamline water utility operations, including resident registries, meter readings, automated billing, and payment tracking.

🚀 Features
- **Dashboard:** Real-time statistics of total residents, total bills generated, paid/unpaid status, and total revenue collected.
- **Resident Management:** Secure management of resident details, including contact information and meter numbers.
- **Meter Reading:** Advanced reading input that automatically calculates consumption based on previous records and generates bills instantly.
- **Billing System:** Organized tracking of monthly bills with automated due date calculation and status monitoring (Paid/Unpaid).
- **Payment Processing:** Secure recording of payments with support for various payment methods and receiver tracking.
- **Admin Management:** Dedicated portal for managing administrative users and roles within the system.
- **Responsive UI:** A modern, clean interface built with React and Vanilla CSS for seamless desktop and tablet usage.

🛠️ Tech Stack
### Frontend
- **React (Vite):** Fast and modern component-based UI development.
- **Vanilla CSS:** Custom-styled layouts using CSS Grid and Flexbox for a unique aesthetic.
- **React Router:** Smooth client-side navigation between management modules.
- **Axios:** Efficient API communication with the backend.

### Backend
- **Node.js & Express:** Scalable and performant server-side environment.
- **SQLite & Sequelize:** Reliable relational data management with an ORM for structured operations.
- **CORS & Dotenv:** Enhanced security and flexible environment configuration.

📁 Project Structure
```
water-bill-app/
├── backend/               # Backend API & Database
│   ├── models/            # Sequelize Data Models
│   ├── db.js              # Database Configuration
│   ├── index.js           # Server Entry Point & Routes
│   └── database.sqlite    # SQLite Local Database
├── frontend/              # Frontend Application
│   ├── src/               # React Source Files
│   │   ├── components/    # Reusable UI Components
│   │   ├── pages/         # Module Views (Dashboard, Residents, etc.)
│   │   └── App.jsx        # Main Application Component
│   ├── index.html         # Main Entry Point
│   └── vite.config.js     # Build Configuration
└── API_DOCUMENTATION.md   # Detailed API Endpoint Reference
```

⚙️ Setup Instructions
### Prerequisites
- Node.js (v16 or higher)
- npm (v7 or higher)

### 1. Backend Setup
1. Navigate to the `backend/` directory.
2. Create a `.env` file based on your environment:
   ```env
   PORT=5000
   ```
3. Install dependencies and start the server:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The server will start at `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the `frontend/` directory.
2. Install dependencies and start the development server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The application will be accessible at the URL provided by Vite (usually `http://localhost:5173`).

### 3. Database Initialization
The database initializes automatically on the first run of the backend. Tables are created based on the defined Sequelize models.
