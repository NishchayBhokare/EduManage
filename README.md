
# 🎓 EduManage – School Management System

![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

## 📖 About the Project

**EduManage** is a full-stack School Management System built using the **MEAN Stack (MongoDB, Express.js, Angular, and Node.js)**.

The application provides a centralized platform for managing school information, teachers, events, notices, gallery content, and contact inquiries through an administrative dashboard and a public-facing website.

The project focuses on modular architecture, RESTful API development, secure authentication, reusable components, and efficient database management.

---

## ✨ Key Highlights

- 🚀 Full-stack application built using Angular and Node.js.
- 📊 Administrative dashboard supporting 5 functional modules.
- 🔗 20+ RESTful API endpoints.
- 🔐 JWT-based authentication and password hashing.
- 🗄️ MongoDB database integration using Mongoose.
- 🧩 Modular and maintainable backend architecture.
- 🛡️ Protected frontend routes and backend APIs.
- 📝 Reactive forms and input validation.

---

## 🌟 Features

### 🏫 Public-Facing Website

- View school information and announcements.
- Explore upcoming school events.
- Browse school gallery content.
- View teacher information.
- Submit contact inquiries.

### 📊 Admin Dashboard

A centralized dashboard for managing school-related information.

| Module | Functionality |
|--------|---------------|
| 👨‍🏫 Teacher Management | Manage teacher information |
| 📅 Event Management | Create, view, update, and delete events |
| 📢 Notice Management | Manage school notices and announcements |
| 🖼️ Gallery Management | Manage school gallery content |
| 📩 Contact Management | View and manage contact inquiries |

### 🔐 Authentication & Security

- User registration and login.
- JWT-based authentication.
- Secure password hashing using bcryptjs.
- Express authentication middleware.
- Angular route guards for protected routes.
- HTTP interceptors for authentication token management.
- Protection against unauthorized API access.

---

## 🛠️ Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | Angular, TypeScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| API Communication | RESTful APIs, Angular HttpClient, RxJS |
| Form Handling | Angular Reactive Forms |
| API Testing | Postman |
| Version Control | Git, GitHub |

---

## 🏗️ Application Architecture

EduManage follows a modular client-server architecture with separation of concerns between the frontend, backend, and database.

```mermaid
flowchart TD
    A[Angular Frontend] --> B[Angular Services / HttpClient]
    B --> C[RESTful APIs]
    C --> D[Express Routes]
    D --> E[Authentication Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Database)]
```

### Frontend

- Angular components and services.
- Angular routing and route guards.
- Reactive forms.
- HTTP interceptors.
- REST API integration.

### Backend

- Express routes for API endpoints.
- Controllers for application logic.
- Middleware for authentication.
- Mongoose models for database operations.

### Database

- MongoDB for data persistence.
- Mongoose for schema design and validation.
- CRUD operations across application modules.

---

## 🔗 REST API Overview

The backend provides RESTful APIs for authentication and school management operations.

| HTTP Method | Purpose |
|-------------|---------|
| GET | Retrieve existing records |
| POST | Create new records |
| PUT / PATCH | Update existing records |
| DELETE | Remove existing records |

### API Modules

- Authentication APIs
- Teacher Management APIs
- Event Management APIs
- Notice Management APIs
- Gallery Management APIs
- Contact Management APIs

Protected endpoints require a valid JWT authentication token.

---

## 🔒 Authentication Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Angular Frontend
    participant B as Express Backend
    participant D as MongoDB

    U->>F: Enter login credentials
    F->>B: Send login request
    B->>D: Retrieve user details
    D-->>B: Return user record
    B->>B: Verify password using bcryptjs
    B-->>F: Return JWT token
    F->>B: Request protected API with JWT
    B->>B: Validate token using middleware
    B-->>F: Return authorized response
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Angular CLI
- MongoDB
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/NishchayBhokare/EduManage.git
cd EduManage
```

### 2️⃣ Backend Setup

Navigate to the backend directory and install the dependencies.

```bash
cd backend
npm install
```

Create a `.env` file and configure the required environment variables.

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/edumanage
JWT_SECRET=your_secret_key
```

Start the backend server using the configured npm start script.

```bash
npm start
```

### 3️⃣ Frontend Setup

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
ng serve
```

Open the application in your browser:

```text
http://localhost:4200
```

> Update directory names, environment variables, and startup commands according to the actual project configuration.

---

## 📸 Application Screenshots

Screenshots will be added after project completion.

- 🏠 Home Page
- 🔑 Login Page
- 📊 Admin Dashboard
- 👨‍🏫 Teacher Management
- 📅 Event Management
- 📢 Notice Management
- 🖼️ Gallery Management

---

## 📚 Key Learnings

Through the development of EduManage, I gained practical experience in:

- End-to-end MEAN Stack application development.
- Designing and implementing RESTful APIs.
- Modular backend architecture.
- MongoDB schema design and data modeling.
- JWT-based authentication and authorization.
- Password hashing and protected API routes.
- Angular route guards and HTTP interceptors.
- Frontend and backend integration.
- API testing and debugging using Postman.

---

## 🚧 Future Enhancements

- Role-based access control for multiple user roles.
- Student and attendance management.
- Advanced search, filtering, and pagination.
- Email notifications.
- Automated unit and integration testing.
- Cloud deployment and CI/CD integration.

---

## 🚀 Project Development

EduManage is a full-stack application built to demonstrate practical expertise in MEAN Stack development, modular architecture, RESTful APIs, secure authentication, and end-to-end application development.

---

## 👨‍💻 Author

### Nishchay Bhokare

Software Developer | Angular | MEAN Stack | Problem Solving

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nishchay-bhokare/)

[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NishchayBhokare)


---

## ⭐ Show Your Support

If you found this project interesting or helpful, consider giving the repository a ⭐!

**Built with curiosity, continuous learning, and a passion for software development. 🚀**
