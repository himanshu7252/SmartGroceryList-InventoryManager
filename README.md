# Smart Grocery List & Inventory Manager

A full-stack MERN project for managing grocery lists, inventory stock, expiry dates, alerts, and shopping reminders. This repository is designed as a proof-of-work project for GitHub, interviews, and a full stack development course.

## 1. Project Explanation

### What is it?
Smart Grocery List & Inventory Manager is a web application that lets users register, log in, add grocery items, update stock quantity, track expiry dates, and see low-stock alerts on a dashboard. It acts like a small inventory management system for groceries.

### What problem does it solve?
People often forget what is already at home, buy duplicates, miss expiry dates, or run out of items without noticing. This project solves that by combining a grocery list and an inventory tracker in one place.

### Why is it useful?
It is useful for:
- Families who manage shared groceries
- Students and hostels who need to control weekly food items
- Small shops that want a simple stock tracker
- Cloud kitchens that must watch ingredient availability
- Grocery stores that want a basic digital inventory view

### What users can do
- Add items such as rice, milk, bread, eggs, and vegetables
- Store quantity, unit, category, minimum stock level, and expiry date
- Update inventory after usage or purchase
- Receive low-stock and expiry-soon alerts
- See a shopping list automatically generated from low-stock items
- Use a dashboard to understand stock status at a glance

### How this demonstrates full-stack skills
This project shows skills across the full stack:
- Frontend UI design and state management
- React routing and reusable components
- Express REST API development
- JWT authentication
- MongoDB schema design and CRUD operations
- Validation and error handling
- Dashboard summary logic and business rules
- GitHub documentation and project presentation

### Workflow
User login -> add grocery item -> update quantity -> track inventory -> generate shopping list -> low-stock or expiry alert -> dashboard

## 2. Tech Stack Options

### Option A: Easy
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- Bootstrap

Best for very first-time MERN learners.

### Option B: Intermediate
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- REST APIs
- Tailwind CSS or Bootstrap
- Chart.js optional

Best balance of simplicity and real-world value.

### Option C: Advanced
- React.js with advanced state architecture
- Node.js and Express.js
- MongoDB with aggregation pipelines
- JWT and refresh tokens
- Role-based access control
- Chart.js or Recharts
- Pagination, search optimization, and deployment pipeline

Best for stronger portfolio projects but more complex for students.

### Best option for students
Option B is the best choice. It is realistic, interview-friendly, and still manageable for a course project.

## 3. Project Architecture

### Frontend
- Login page
- Register page
- Dashboard
- Add grocery item form
- Grocery list
- Inventory list
- Edit/delete item
- Low-stock alerts
- Expiry alerts
- Category filter and search

### Backend
- Authentication APIs
- Grocery item CRUD APIs
- Inventory quantity update APIs
- Alert APIs
- Dashboard summary APIs
- Validation middleware

### Database
- User collection
- Grocery item collection
- Inventory fields inside grocery item documents

### Text architecture diagram

```text
React Frontend
   |
   | 1. Login/Register request
   v
Express Backend
   |
   | 2. JWT authentication
   v
MongoDB Database
   |
   | 3. Save user and grocery item documents
   v
Dashboard Summary
   |
   | 4. Low-stock / expiry / shopping list results
   v
React Frontend UI
```

### API flow
```text
Login/Register -> JWT token -> API requests with Authorization header -> CRUD data -> summary calculation -> dashboard display
```

### Database flow
```text
User registers -> user saved in MongoDB -> user adds grocery item -> item stored with user id -> dashboard queries user items -> low-stock and expiry logic runs -> results shown in UI
```

## 4. Implementation Plan

### Phase 1: Setup
What to do: Create client and server folders, package files, environment examples, and base structure.
Why: A clean setup avoids confusion later.
Expected output: A GitHub-ready monorepo.
Common beginner mistakes: Mixing frontend and backend files in the same folder, missing environment examples, skipping package scripts.

### Phase 2: Frontend creation
What to do: Build the React app, routing, and reusable components.
Why: This creates the user experience.
Expected output: Login, register, and dashboard pages.
Common beginner mistakes: Putting all UI in one file, not separating components, forgetting protected routes.

### Phase 3: Backend setup
What to do: Create the Express server, routes, controllers, and middleware.
Why: This powers the app logic.
Expected output: API endpoints for auth and groceries.
Common beginner mistakes: Missing middleware, weak folder structure, not handling errors.

### Phase 4: MongoDB connection
What to do: Connect Express to MongoDB using Mongoose.
Why: Data persistence is required.
Expected output: Users and grocery items stored in MongoDB.
Common beginner mistakes: Wrong connection string, forgetting .env, not checking connection errors.

### Phase 5: Authentication
What to do: Build register, login, password hashing, and JWT token logic.
Why: Users need secure access.
Expected output: Each user has a private inventory.
Common beginner mistakes: Storing plain passwords, forgetting token validation, not protecting routes.

### Phase 6: Grocery item CRUD
What to do: Add create, read, update, delete endpoints and UI forms.
Why: CRUD is the core of the project.
Expected output: Users can manage grocery items.
Common beginner mistakes: Incomplete forms, no validation, updating the wrong user’s data.

### Phase 7: Inventory quantity update
What to do: Build stock increase/decrease/set APIs and buttons.
Why: Inventory management is more than just listing items.
Expected output: Users can update quantity quickly.
Common beginner mistakes: Letting quantity go negative, not refreshing UI after update.

### Phase 8: Low-stock and expiry alert logic
What to do: Compare stock quantity with minimum stock and expiry date with current date.
Why: These are the smart features.
Expected output: Alerts and shopping list generation.
Common beginner mistakes: Incorrect date math, forgetting timezone differences, hardcoding alert values.

### Phase 9: Dashboard and filters
What to do: Create summary cards, search, and category filter.
Why: A dashboard makes the app useful and professional.
Expected output: Better visibility of inventory health.
Common beginner mistakes: Not reusing API results, poor filter behavior.

### Phase 10: UI polishing
What to do: Improve colors, spacing, responsive layout, and feedback messages.
Why: Presentation matters for GitHub and interviews.
Expected output: A polished portfolio-style app.
Common beginner mistakes: Overcrowded UI, inconsistent spacing, unreadable cards.

### Phase 11: Testing
What to do: Test API endpoints in Postman or Thunder Client and verify UI behavior.
Why: You need to prove the system works.
Expected output: Working screenshots and proof of features.
Common beginner mistakes: Testing only the frontend, ignoring backend errors, not checking edge cases.

### Phase 12: GitHub upload
What to do: Push code, add README, screenshots, and seed information.
Why: This is the final proof-of-work step.
Expected output: A clean repository that recruiters can review.
Common beginner mistakes: Uploading .env, weak commit messages, missing documentation.

## 5. Folder Structure

```text
Smart-Grocery-Inventory-Manager/
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── package.json
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   └── package.json
├── docs/
├── README.md
├── .gitignore
└── package.json
```

### Folder explanation
- client: React app and UI logic
- server: Express API and database logic
- src: Source code for each side
- components: Reusable UI parts
- pages: Route-level pages
- services: API helpers
- models: MongoDB schemas
- routes: Express route definitions
- controllers: Business logic
- middleware: Auth, validation, and error handling
- config: Database connection
- utils: Helper functions
- docs: Extra project documentation and screenshots guidance

## 6. Installation Guide

### Prerequisites
- Node.js 18 or newer
- MongoDB local server or MongoDB Atlas
- Git
- VS Code

### Windows setup
1. Install Node.js from the official website.
2. Install MongoDB Community Server or use MongoDB Atlas.
3. Open this folder in VS Code.
4. Run the install command from the project root.

### Mac setup
1. Install Node.js using the official installer or Homebrew.
2. Install MongoDB locally or use Atlas.
3. Open the project folder in VS Code.
4. Run the install command from the root.

### Environment variables
Create these files:
- server/.env
- client/.env

Use the example files as templates.

### Root install command
```bash
npm run install:all
```

If you prefer manual installs, use:
```bash
npm install --prefix server
npm install --prefix client
```

## 7. Full Project Code Overview

### Backend features
- Express server
- MongoDB connection
- User model
- GroceryItem model
- Auth routes
- Grocery routes
- Dashboard routes
- JWT middleware
- Controllers and validation middleware
- Error handling

### Frontend features
- React app with routing
- Register page
- Login page
- Dashboard page
- Add grocery form
- Grocery inventory list
- Edit/delete controls
- Quantity update buttons
- Low-stock alert section
- Expiry alert section
- Category filter and search
- API integration

### Database design
#### User
- name
- email
- password
- timestamps

#### GroceryItem
- user reference
- name
- category
- quantity
- unit
- minStockLevel
- expiryDate
- notes
- timestamps

## 8. API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Grocery
- GET /api/grocery
- POST /api/grocery
- PUT /api/grocery/:id
- PATCH /api/grocery/:id/stock
- DELETE /api/grocery/:id

### Dashboard
- GET /api/dashboard/summary
- GET /api/dashboard/alerts

### Health
- GET /api/health

## 9. How to Run the Project

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment files
Create:
- server/.env
- client/.env

Example server values:
```bash
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_grocery_inventory_manager
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Example client values:
```bash
VITE_API_URL=http://localhost:5000/api
```

### 3. Start the backend
```bash
npm run dev --prefix server
```

### 4. Start the frontend
```bash
npm run dev --prefix client
```

### 5. Or run both together from the root
```bash
npm run dev
```

### 6. Seed sample data
```bash
npm run seed
```

If you want to seed without the root scripts, use:
```bash
npm run seed --prefix server
```

### Expected output
- Frontend running on http://localhost:5173
- Backend running on http://localhost:5000
- API available at http://localhost:5000/api

## 10. Virtual Simulation

### How to simulate a real grocery inventory system
1. Create a sample user using the register page or the seed script.
2. Add grocery items such as rice, milk, bread, eggs, tomatoes, and onions.
3. Enter quantity, unit, category, minimum stock level, and expiry date.
4. Use the +1 and -1 buttons to simulate item usage or purchase.
5. Let quantity drop below minimum stock to trigger low-stock alerts.
6. Set expiry dates close to today to trigger expiry alerts.
7. Watch the shopping list auto-generate from low-stock items.
8. Review the dashboard summary for total items, low stock count, and expiry count.

### Screenshots to capture
- Register page
- Login page
- Dashboard page
- Add grocery item form
- Grocery inventory list
- Edit item state
- Low-stock alert section
- Expiry alert section
- Generated shopping list
- MongoDB data view
- API testing screenshot
- GitHub repository preview

### Outputs to upload on GitHub
- UI screenshots
- Postman or Thunder Client screenshots
- MongoDB documents screenshot
- README.md
- Sample seed instructions
- Final project repository link

## 11. GitHub Upload Steps

### Recommended repository name
Smart-Grocery-Inventory-Manager

### Suggested repository description
A full-stack MERN grocery inventory manager with authentication, stock tracking, expiry alerts, and a smart shopping list dashboard.

### Suggested GitHub tags
- MERN
- React
- Node.js
- Express
- MongoDB
- Full Stack
- Inventory Management
- JWT Authentication
- Student Project

### Upload steps
1. Create a new GitHub repository.
2. Push the root project folder.
3. Commit in small steps with clear messages.
4. Add screenshots to the repo or docs folder.
5. Keep .env files out of GitHub.
6. Use .env.example instead.
7. Add README before final push.

### Good commit messages
- Initial project structure
- Add Express backend and MongoDB models
- Build React authentication pages
- Add grocery CRUD and dashboard alerts
- Add README and proof-of-work docs

### Important
Never upload .env files. Use .env.example files for sharing setup values.

## 12. Proof Building Strategy

### Day 1: Frontend setup
What to commit: React scaffold, routing, base styles.
Commit message: `Set up React frontend scaffold`
Screenshots to save: Initial landing or login page.

### Day 2: Backend setup
What to commit: Express app, routes, database connection.
Commit message: `Set up Express backend structure`
Screenshots to save: API health check.

### Day 3: Database models
What to commit: User and GroceryItem schemas.
Commit message: `Add MongoDB data models`
Screenshots to save: MongoDB collection design.

### Day 4: Authentication
What to commit: Register/login, JWT, protected routes.
Commit message: `Implement JWT authentication`
Screenshots to save: Register and login pages.

### Day 5: Grocery CRUD
What to commit: Add, edit, delete, and list items.
Commit message: `Build grocery CRUD features`
Screenshots to save: Add form and inventory table.

### Day 6: Inventory and alert logic
What to commit: Stock updates, low-stock logic, expiry alerts.
Commit message: `Add inventory alerts and stock tracking`
Screenshots to save: Low-stock and expiry alerts.

### Day 7: Dashboard and documentation
What to commit: Dashboard summary, filters, README, screenshots.
Commit message: `Finalize dashboard and documentation`
Screenshots to save: Dashboard, shopping list, GitHub preview.

## 13. Screenshots / Outputs

Capture these exactly:
- Register page
- Login page
- Dashboard
- Add grocery item page or panel
- Grocery inventory list
- Edit item page or edit state
- Low-stock alert section
- Expiry alert section
- Generated shopping list
- MongoDB data screenshot
- API testing screenshot
- GitHub repo preview

## 14. Interview Preparation

### 1. Explain your project.
Strong answer:
This project is a full-stack MERN application that helps users manage grocery items and inventory in one dashboard. Users can register, log in, add items with quantity and expiry date, update stock after usage, and see automatic low-stock and expiry alerts. I built it with React for the frontend, Express and Node.js for the backend, and MongoDB with Mongoose for data storage. It demonstrates authentication, CRUD operations, validation, dashboard analytics, and real-world inventory logic.

### 2. Why did you build this project?
Strong answer:
I wanted to build something practical and useful for daily life while also showing my ability to work on both frontend and backend. Grocery management is a simple real-world problem, but the project still covers authentication, database design, APIs, and UI logic.

### 3. What makes it a full-stack project?
Strong answer:
The frontend handles forms, routing, alerts, and dashboard display, while the backend handles authentication, item CRUD, validation, and business logic. MongoDB stores the user and inventory data. All layers communicate through REST APIs.

### 4. How does authentication work?
Strong answer:
When a user registers or logs in, the backend hashes the password using bcrypt and generates a JWT token. The frontend stores the token locally and sends it in the Authorization header. Protected API routes verify the token before allowing access.

### 5. How do low-stock alerts work?
Strong answer:
Each grocery item has a quantity and a minimum stock level. If quantity is less than or equal to the minimum level, the item appears in the low-stock alert list and shopping list.

### 6. How do expiry alerts work?
Strong answer:
The backend checks whether an item's expiry date is within the next 7 days. If it is, the item appears in the expiry alert section.

### 7. Why did you choose MongoDB?
Strong answer:
MongoDB is flexible for document-based data like grocery items because each item can have fields such as quantity, unit, expiry date, and notes without forcing a rigid relational structure.

### 8. What challenges did you face?
Strong answer:
The biggest challenge was combining inventory logic with clean frontend state management. I solved this by separating service calls, reusable components, and backend validation rules.

### 9. How would you improve this project?
Strong answer:
I would add roles, recurring reminders, charts, pagination, cloud deployment, and barcode scanning. I could also support multiple users in teams or households.

### 10. What did you learn from this project?
Strong answer:
I learned how to build a complete MERN app, connect frontend and backend properly, design MongoDB schemas, secure routes with JWT, and present a project in a professional GitHub-ready format.

### HR explanation
Use this simple version in HR interviews:
I built a smart grocery and inventory management app that helps users track items, stock levels, and expiry dates. It is useful in daily life and shows that I can build real-world software using the MERN stack.

### Technical explanation
Use this in technical interviews:
The frontend is a React app with routing, protected routes, reusable forms, and dashboard panels. The backend is an Express API with JWT auth, CRUD routes, validation middleware, and summary logic. MongoDB stores user-specific grocery items, and the dashboard computes low-stock and expiry alerts from the data.

## 15. Learning Outcomes
- React component design
- REST API integration
- JWT authentication
- MongoDB schema modeling
- Inventory alert logic
- Responsive UI design
- GitHub project presentation
- Full-stack workflow understanding

## 16. Sample Login for Seed Data
If you run the seed script, use:
- Email: student@example.com
- Password: Password123

## 17. Final Note
This project is suitable for a course submission, GitHub portfolio, interview demo, and full stack development proof-of-work.
