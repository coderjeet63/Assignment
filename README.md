Task Management Mini-Application

A full-stack (MERN) Task Management application built for the technical assessment at CandiClie Consultancy. This application allows users to register, log in, and manage their daily tasks with status tracking.

🚀 Features

User Authentication: Secure Registration and Login using JWT (JSON Web Tokens).

Create Tasks: Add new tasks with titles.

Task Status: Track tasks as Pending, In-Progress, or Completed.

Filter: Filter the task list based on status.

Data Persistence: Data is stored locally using MongoDB.

Responsive UI: Clean and mobile-friendly interface built with Tailwind CSS.

Security: Passwords are hashed using bcryptjs.

🛠️ Tech Stack

Frontend: React.js (Vite), Tailwind CSS, React Router DOM, Axios.

Backend: Node.js, Express.js.

Database: MongoDB (Local Community Server).

Authentication: JWT (JSON Web Token), BcryptJS.

⚙️ Prerequisites

Before running the project, ensure you have the following installed:

Node.js (v16 or higher)

MongoDB Community Server (installed and running locally)

📦 Installation & Setup Guide

1. Clone the Repository

git clone <your-github-repo-link>
cd task-manager-assessment


2. Backend Setup (Server)

The backend runs on Port 5000.

Navigate to the server folder:

cd backend


Install dependencies:

npm install


Start MongoDB: Open a separate terminal and run:

mongod


Start the Server:

node index.js
# OR if you installed nodemon
npm run dev


You should see: ✅ MongoDB Connected Successfully and 🚀 Server running on Port 5000

3. Frontend Setup (Client)

The frontend runs on Port 5173 (Vite default).

Open a new terminal and navigate to the client folder:

cd ../frontend


Install dependencies:

npm install


Start the React App:

npm run dev


Open your browser and go to: http://localhost:5173

📂 Project Structure

Assignment-2/
├── backend/                 # Backend (Node/Express)
│   ├── config/             # DB Connection
│   ├── controllers/        # Business Logic
│   ├── models/             # Mongoose Schemas (User, Task)
│   ├── routes/             # API Routes
│   ├── middleware/         # Auth Middleware
│   └── index.js           # Entry Point
│
└── frontend/
│
├── src/
│   │
│   ├── serice/
│   │   └── api.js                # Axios instance + interceptors
│   │
│   ├── components/
│   │   └── TaskCard.jsx          # Reusable Component
│   │
│   ├── pages/
│   │   ├── Login.jsx             # Login Page
│   │   ├── Register.jsx          # Register Page
│   │   └── Dashboard.jsx         # Task Dashboard
│   │
│   ├── App.jsx                   # All Routes
│   └── main.jsx                  # Entry Point (ReactDOM + App)
│
├── index.html                    # Vite root HTML
│
├── package.json                  
├── vite.config.js                # Vite configuration
└── tailwind.config.js            # Tailwind configuration



🔗 API Endpoints

Method

Endpoint

Description

Auth Required

POST

/api/register

Register a new user

No

POST

/api/login

Login and receive JWT

No

GET

/api/tasks

Get all tasks (supports ?status=)

Yes

POST

/api/tasks

Create a new task

Yes

PUT

/api/tasks/:id

Update task status

Yes

DELETE

/api/tasks/:id

Delete a task

Yes

👤 Author

Jitendra Sharma

Email: jitendrasharma.developer@gmail.com

