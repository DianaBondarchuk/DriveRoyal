# 🚘 Drive Royal — Full-Stack Car Catalog

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![.NET](https://img.shields.io/badge/.NET_10-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

A full-stack car catalog web application built with **React** and **ASP.NET Core Web API (.NET 10)**. Users can browse vehicles, filter them by multiple parameters, inspect detailed specifications, and manage the catalog with full CRUD functionality.

---

## ✨ Key Features

- **Car Catalog:** Browse available vehicles with clean summary cards displaying photos, year, engine volume, and price.
- **Multi-Criteria Filtering:** Filter cars simultaneously by model name, manufacturer, year, color, engine volume, and min/max price range.
- **Detailed Vehicle View:** Inspect full specifications (including color and description) on a dedicated details page (`/car/:id`).
- **Full CRUD Management:** Create new listings (`/add`), edit existing cars (`/edit/:id`), and delete records via REST API.

---

## 🛠 Tech Stack

- **Frontend:** React, React Router, Bootstrap 5, Fetch API, Vite
- **Backend:** C#, ASP.NET Core Web API (.NET 10), RESTful API, CORS
- **Tools:** Visual Studio, VS Code, Git

---

## 📁 Project Structure

```text
DriveRoyal/
├── client/                  # React frontend application
│   └── src/
│       ├── components/      # Reusable UI components (Navbar, CarCard, CarList, Filter, Footer)
│       └── pages/           # Application pages (HomePage, AddCar, EditCar, CarDetail)
└── server/
    └── DriveRoyal.API/      # ASP.NET Core Web API backend
        ├── Controllers/     # CarsController (REST endpoints)
        └── Models/          # Car data model
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/cars` | Get all cars |
| `GET` | `/api/cars/{id}` | Get a specific car by ID |
| `POST` | `/api/cars` | Add a new car |
| `PUT` | `/api/cars/{id}` | Update an existing car |
| `DELETE` | `/api/cars/{id}` | Delete a car |

---

## 🚀 Getting Started

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18 or higher)

### 1. Start the Backend (.NET Web API)
```bash
cd server/DriveRoyal.API
dotnet run
```
The API will start at `http://localhost:5023`.

### 2. Start the Frontend (React)
Open a second terminal window:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.