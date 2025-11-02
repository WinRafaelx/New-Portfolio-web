# Quick Start Guide

## Fast Setup (3 Steps)

### Step 1: Install Backend Dependencies
```bash
cd backend
go mod download
```

### Step 2: Start Backend Server
```bash
go run main.go
```
The backend will run on `http://localhost:8080`

### Step 3: Start Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`

## That's it! 🎉

- **View Portfolio**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin

## Admin Panel Features

The admin panel allows you to easily:
- ✏️ Edit personal information
- ➕ Add/Edit/Delete work experiences
- ➕ Add/Edit/Delete projects
- ➕ Add/Edit/Delete activities
- ➕ Add/Edit/Delete education entries
- ➕ Add/Edit/Delete certifications
- 🔧 Update technologies and skills
- 💫 Update interests

All changes are saved immediately and reflected in the portfolio view!

## Troubleshooting

### Port Already in Use
If port 8080 or 5173 is already in use:
- **Backend**: Change port in `backend/main.go` (line 692)
- **Frontend**: Change port in `frontend/vite.config.js`

### CORS Issues
If you see CORS errors, ensure:
- Backend is running on port 8080
- Frontend is running on port 5173
- CORS origins in `backend/main.go` match your frontend URL

### Data Not Loading
- Ensure `backend/data/portfolio.json` exists (it's auto-created)
- Check backend server logs for errors
- Verify the backend is running before starting frontend
