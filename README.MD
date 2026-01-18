🛢️ Asset Management System

Internship Project – IOCL Bongaigaon Refinery

📌 Project Overview

This project is a full-stack Asset Management System (AMS) developed during the internship at Indian Oil Corporation Limited (IOCL), Bongaigaon Refinery.

The system is designed to digitize, track, and manage physical assets across their complete lifecycle, including asset creation, categorization, issuance, maintenance, history tracking, and reporting — all through a centralized web application.

The goal of this project was to replace manual / spreadsheet-based asset tracking with a secure, role-based, scalable, and maintainable digital system suitable for an industrial refinery environment.

🎯 Problem Statement

Before digitization, asset management involved:

Manual registers and spreadsheets

No real-time asset status visibility

No centralized maintenance history

Difficulty in generating reports

No structured role-based access

High chances of data inconsistency

This project solves these issues by introducing a centralized Asset Management System with proper database design, REST APIs, role-based access control, and a modern UI.

✅ Objectives of the Project

Digitize asset records and lifecycle tracking

Maintain asset categories and types

Track complete asset history automatically

Manage maintenance requests and resolutions

Provide dashboards and reports

Enable export of asset and history data

Enforce role-based access control (RBAC)

Ensure clean separation of frontend and backend

🧩 Scope of the Project
Included

Asset CRUD operations

Asset categorization and types

Asset lifecycle management

Maintenance workflow

Asset history tracking

Role-based access control

Dashboard KPIs and reports

Data export functionality

Not Included

Barcode / RFID scanning

IoT or hardware integration

SAP or ERP integration

Mobile application

Loaders or skeleton UI states

👥 System Users & Roles

The system supports role-based access control (RBAC):

Role	Responsibilities
Admin	Full system access, user & asset control
Manager / Supervisor	Asset monitoring, maintenance handling
User / Operator	View assets, raise maintenance

RBAC is enforced through backend middleware and frontend route-level control.

🧰 Technology Stack
Frontend

React.js (Component-based UI)

Vite (Fast build tool)

Tailwind CSS (Utility-first styling)

shadcn/ui (Reusable UI components)

Lucide Icons

Axios (API communication)

React Context API (Dialog & state handling)

Backend

Node.js

Express.js (REST API framework)

MySQL (Relational database)

mysql2 (Database driver)

dotenv (Environment configuration)

cors (Cross-origin handling)

Development Tools

Nodemon (Backend auto-reload)

ESLint (Frontend linting)

PostCSS

Git & GitHub

🏗️ High-Level System Architecture

The application follows a client–server architecture:

Frontend (React + Vite)
        |
        | REST APIs (Axios)
        |
Backend (Node.js + Express)
        |
        |
Database (MySQL)


Frontend communicates with backend using REST APIs

Backend handles all business logic and database operations

Database stores assets, users, history, and maintenance data

🧠 Backend Architecture (Layered Design)

The backend follows a clean, layered architecture:

routes → controllers → services → database

Folder Breakdown
src/
├── config/         # Database & environment config
├── controllers/    # Request/response handling
├── services/       # Business logic
├── routes/         # API endpoints
├── middlewares/    # Auth, RBAC, validation
├── utils/          # Helpers & utilities
├── validations/    # Request validation
└── app.js          # Express app setup

Key Design Principles

Separation of concerns

Reusable services

Centralized error handling

Consistent API responses

🎨 Frontend Architecture

The frontend follows a feature-based and component-driven structure.

src/
├── api/            # Axios API wrappers
├── components/     # Reusable UI & feature components
├── dialogs/        # Centralized dialog system
├── pages/          # Page-level components
├── layout/         # Sidebar, Navbar, Layout
├── utils/          # Helpers
└── App.jsx

UI System

Built using shadcn/ui

Dialog-based interactions (Confirm, Alert, Prompt)

Consistent styling using Tailwind

Modular and reusable components

⚠️ Note:
No loaders, skeletons, or fake UI states were implemented.

🗄️ Database Design

The database is designed using relational principles.

Core Tables

users

assets

categories

asset_types

asset_history

maintenance

Key Concepts

Foreign key relationships

Asset lifecycle tracking through history

Maintenance linked to assets

Normalized structure to reduce redundancy

🔗 Entity Relationship (ER) Overview

One category → many assets

One asset → many history records

One asset → many maintenance records

Users interact with assets and maintenance

(ER diagram included in final internship report)

🔌 REST API Design

The backend exposes RESTful APIs following standard conventions:

API Characteristics

Resource-based URLs

Proper HTTP methods (GET, POST, PUT, DELETE)

Centralized error handling

Validation middleware

Export endpoints for reports

Example Modules

Asset APIs

Maintenance APIs

Report APIs

User APIs

🔁 Asset Lifecycle Management

Assets move through defined states:

Available → Issued → Maintenance → Available → Scrap


Each state change:

Is recorded in asset history

Updates current asset status

Maintains auditability

🔐 Security & Validation

Implemented security features:

Authentication middleware

Role-based access control (RBAC)

Input validation

Protected routes

Centralized error handling

📊 Dashboard & Reporting

The system provides:

KPI cards

Asset distribution by category

Maintenance status overview

Exportable reports

Reports can be generated through backend export controllers.

⚙️ Installation & Setup
Backend Setup
cd backend
npm install
npm run dev


Create .env file:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=iocl_ams

Frontend Setup
cd frontend
npm install
npm run dev

🧪 Testing & Validation

API endpoints tested manually

Role-based access verified

CRUD flows validated

Maintenance lifecycle tested

UI edge cases checked manually

🚧 Limitations

No real-time loaders or skeletons

No mobile responsiveness optimization

No barcode/RFID integration

No third-party ERP integration

🔮 Future Enhancements

Barcode / RFID-based asset tagging

Mobile application

Advanced analytics dashboard

SAP integration

Notification system

Improved UI states (loaders, skeletons)

🏁 Conclusion

This project provided hands-on experience in:

Full-stack application development

REST API design

Database modeling

Role-based security

Real-world industrial problem solving

The system demonstrates a production-ready foundation for asset management in an industrial environment like IOCL.