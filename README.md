# AI-Based Plant Disease Detection System

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/Frontend-React_18-61DAFB.svg?logo=react&logoColor=black)](https://react.dev/)
[![TensorFlow](https://img.shields.io/badge/Deep_Learning-TensorFlow_/_Keras_3-FF6F00.svg?logo=tensorflow&logoColor=white)](https://www.tensorflow.org)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL_18-336791.svg?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

A professional, full-stack Deep Learning web application for automatic detection and prevention of tomato plant leaf diseases using Convolutional Neural Networks (CNN).

---

## 🌟 Key Features

- **Trained Deep CNN Inference**: Reuses the pre-trained `best_cnn.keras` model with verified 160×160 RGB tensor input and built-in normalization layer.
- **10 Pathology Classifications**: Distinguishes between 9 severe tomato diseases and healthy foliage.
- **Agronomic Prevention Guidelines**: Every prediction delivers detailed symptoms and agricultural prevention/treatment advice.
- **Interactive SaaS Dashboard**: Real-time KPI cards, Recharts disease distribution pie/bar charts, and recent scan logs.
- **JWT Authentication & Security**: Complete user registration, login, password hashing with `bcrypt`, and protected routes.
- **Persistent Scan History**: Automatically stores scan records, uploaded leaf images, timestamps, and confidence scores in PostgreSQL.
- **Graceful DB Resiliency**: Seamlessly connects to PostgreSQL and includes automatic local SQLite fallback during local development if PostgreSQL is temporarily offline.
- **Agricultural Disclaimer**: Clearly informs users that outputs are AI-driven probabilistic estimates.

---

## 🔬 Model Specifications

| Parameter | Specification |
| :--- | :--- |
| **Model File** | `backend/ml_models/best_cnn.keras` |
| **Input Shape** | `(None, 160, 160, 3)` (RGB) |
| **Output Shape** | `(None, 10)` (Softmax probabilities) |
| **Internal Preprocessing** | Built-in `Rescaling(scale=1/255.0)` layer (Input receives raw `[0, 255]` pixel values) |
| **Data Augmentation** | Built-in `RandomFlip`, `RandomRotation`, `RandomZoom` (Automatically bypassed during inference) |
| **Architecture** | 3× [Conv2D + MaxPool] + Flatten + Dense(128) + Dropout + Dense(10, softmax) |

### Supported 10 Classes:
1. `Tomato_Bacterial_spot` (Bacterial Spot)
2. `Tomato_Early_blight` (Early Blight)
3. `Tomato_Late_blight` (Late Blight)
4. `Tomato_Leaf_Mold` (Leaf Mold)
5. `Tomato_Septoria_leaf_spot` (Septoria Leaf Spot)
6. `Tomato_Spider_mites_Two_spotted_spider_mite` (Two-Spotted Spider Mites)
7. `Tomato__Target_Spot` (Target Spot)
8. `Tomato__Tomato_YellowLeaf__Curl_Virus` (Yellow Leaf Curl Virus)
9. `Tomato__Tomato_mosaic_virus` (Mosaic Virus)
10. `Tomato_healthy` (Healthy Tomato Leaf)

---

## 📁 Project Architecture

```text
Plant-Disease-Detection/
├── backend/
│   ├── app/
│   │   ├── main.py                # FastAPI entry point & lifespan model warmup
│   │   ├── database.py            # SQLAlchemy engine, session & auto fallback
│   │   ├── core/
│   │   │   ├── config.py          # App settings & environment loading
│   │   │   └── security.py        # Bcrypt hashing & JWT token handling
│   │   ├── models/
│   │   │   ├── user.py            # User ORM model
│   │   │   └── prediction.py      # PredictionHistory ORM model
│   │   ├── schemas/
│   │   │   ├── user.py            # User request/response schemas
│   │   │   └── prediction.py      # Prediction & dashboard analytics schemas
│   │   ├── services/
│   │   │   ├── model_service.py   # Singleton model loader & inference engine
│   │   ├── routers/
│   │   │   ├── auth.py            # /api/v1/auth (Register, Login, Me)
│   │   │   ├── prediction.py      # /api/v1/predict (Upload & diagnose)
│   │   │   └── history.py         # /api/v1/history (History & Stats)
│   │   └── utils/
│   │       └── image_processing.py# Pillow validation & 160x160 RGB formatting
│   ├── ml_models/
│   │   ├── best_cnn.keras         # Trained CNN model
│   │   └── class_indices.json     # Class mapping & agronomic metadata
│   ├── uploads/                   # Uploaded leaf images storage
│   ├── requirements.txt           # Python dependencies
│   └── .env                       # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/            # Navbar, Footer, ProtectedRoute
│   │   ├── context/               # AuthContext (JWT state management)
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx    # Hero, how-it-works & disease list
│   │   │   ├── DetectPage.jsx     # Drag & drop upload, diagnosis, symptoms
│   │   │   ├── DashboardPage.jsx  # Recharts graphs & scan summary
│   │   │   ├── HistoryPage.jsx    # Archival table with filter & delete
│   │   │   ├── LoginPage.jsx      # Authentication & demo account fill
│   │   │   ├── RegisterPage.jsx   # Researcher signup
│   │   │   └── ProfilePage.jsx    # User profile & account details
│   │   ├── services/api.js        # Axios instance with JWT interceptor
│   │   ├── App.jsx                # React Router setup
│   │   └── main.jsx               # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## 🚀 Getting Started (Windows PowerShell)

### Prerequisites:
- Python 3.10+ installed
- Node.js (v18+) and npm installed
- PostgreSQL 14+ (Optional; app will automatically fallback to SQLite if PostgreSQL is offline)

---

### Step 1: Start Backend Server

Open **Terminal 1** (PowerShell) and navigate to the project root:

```powershell
cd E:\Plant-Disease-Detection\backend

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Run the FastAPI server with auto-reload
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

- **Backend API**: `http://127.0.0.1:8000`
- **Swagger Documentation**: `http://127.0.0.1:8000/docs`
- **Health Check**: `http://127.0.0.1:8000/health`

---

### Step 2: Start Frontend Application

Open **Terminal 2** (PowerShell):

```powershell
cd E:\Plant-Disease-Detection\frontend

# Start Vite React development server
npm run dev
```

- **Frontend App**: `http://localhost:5173`

---

## 🧪 Testing Credentials

You can create a new account from the **Get Started** page, or use the pre-configured test account:
- **Email**: `student@example.com`
- **Password**: `password123`
*(A convenient one-click "Fill Demo Test Account" button is available on the Login page).*

---

## 🔒 Security Best Practices

- Password hashing is enforced using `bcrypt` with dynamic 12-round salts.
- Authenticated endpoints utilize signed JSON Web Tokens (`HS256`).
- Uploaded leaf images are strictly checked against file MIME types (`image/jpeg`, `image/png`, `image/webp`) and capped at 10 MB.
- Database passwords and secrets are loaded through `.env` and kept out of version control.
