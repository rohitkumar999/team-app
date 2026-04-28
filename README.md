# Team Blue – Student Team Members Management Application

A full-stack web application built with React.js, Node.js, Express, and MongoDB.

---

## Project Description

This app allows a student team to manage their members. It supports adding members with profile photos, viewing all members in a card grid, and viewing detailed profiles for each member.

---

## Tech Stack

- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js, Multer
- **Database:** MongoDB (via Mongoose)

---

## Installation Steps

### Prerequisites
- Node.js installed
- MongoDB running locally on port `27017`

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd team-app
```

### 2. Setup Backend
```bash
cd backend
npm install
node server.js
```
Backend runs at: `http://localhost:5000`

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs at: `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint          | Description               |
|--------|-------------------|---------------------------|
| POST   | /members          | Add a new team member     |
| GET    | /members          | Get all team members      |
| GET    | /members/:id      | Get a single member by ID |
| GET    | /api/members      | Alias – Get all members   |
| GET    | /api/members/:id  | Alias – Get member by ID  |

---

## How to Run the App

1. Start MongoDB locally.
2. Run `node server.js` in the `backend/` folder.
3. Run `npm start` in the `frontend/` folder.
4. Open `http://localhost:3000` in your browser.

---

## Folder Structure

```
team-app/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── uploads/          ← uploaded images stored here
├── frontend/
│   ├── public/
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── index.css
│       └── pages/
│           ├── HomePage.js
│           ├── AddMemberPage.js
│           ├── ViewMembersPage.js
│           └── MemberDetailPage.js
├── .gitignore
└── README.md
```
