# Portfolio Website

A modern, editable portfolio website built with React and Golang, allowing easy management of resume data through a user-friendly admin interface.

## Features

- 🎨 Beautiful, responsive portfolio display
- ✏️ Admin panel for easy content management
- 🔄 Real-time updates
- 📱 Mobile-friendly design
- 🎯 Organized sections: Personal Info, Work Experience, Projects, Education, Activities, Certifications, Technologies, and Interests

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router

### Backend
- Golang
- Gorilla Mux
- JSON-based data storage

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Go 1.21+

### Installation

1. **Clone the repository**
```bash
cd Mawin_resume
```

2. **Backend Setup**

```bash
cd backend
go mod download
go run main.go
```

The backend will start on `http://localhost:8080`

3. **Frontend Setup**

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### Usage

1. **View Portfolio**: Navigate to `http://localhost:5173` to see your portfolio
2. **Admin Panel**: Click "Admin Panel" in the navigation or go to `http://localhost:5173/admin`
3. **Edit Content**: Use the admin panel to add, edit, or delete portfolio items:
   - Personal Information
   - Technologies
   - Education
   - Work Experience
   - Projects
   - Activities
   - Certifications
   - Interests

## Project Structure

```
Mawin_resume/
├── backend/
│   ├── main.go          # Go API server
│   ├── go.mod           # Go dependencies
│   └── data/
│       └── portfolio.json  # Data storage (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Portfolio.jsx  # Portfolio display component
│   │   │   └── Admin.jsx      # Admin panel component
│   │   ├── App.jsx           # Main app with routing
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints

### Portfolio
- `GET /api/portfolio` - Get entire portfolio
- `PUT /api/portfolio` - Update entire portfolio

### Personal Info
- `PUT /api/personal-info` - Update personal information

### Work Experience
- `POST /api/work-experience` - Add work experience
- `PUT /api/work-experience/{id}` - Update work experience
- `DELETE /api/work-experience/{id}` - Delete work experience

### Projects
- `POST /api/projects` - Add project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Activities
- `POST /api/activities` - Add activity
- `PUT /api/activities/{id}` - Update activity
- `DELETE /api/activities/{id}` - Delete activity

### Education
- `POST /api/education` - Add education
- `PUT /api/education/{id}` - Update education
- `DELETE /api/education/{id}` - Delete education

### Certifications
- `POST /api/certifications` - Add certification
- `PUT /api/certifications/{id}` - Update certification
- `DELETE /api/certifications/{id}` - Delete certification

### Technologies
- `PUT /api/technologies` - Update technologies

### Interests
- `PUT /api/interests` - Update interests

## Data Storage

Data is stored in `backend/data/portfolio.json`. This file is automatically created when you first run the backend. You can also manually edit this JSON file if needed.

## Customization

### Styling
The portfolio uses Tailwind CSS. You can customize colors in `frontend/tailwind.config.js`.

### Adding New Sections
To add new sections:
1. Update the data model in `backend/main.go`
2. Add API endpoints in `backend/main.go`
3. Update the Portfolio component to display the new section
4. Add admin form components in `Admin.jsx`

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`.

### Backend
```bash
cd backend
go build -o portfolio-server main.go
./portfolio-server
```

## License

MIT

## Support

For issues or questions, please open an issue on the repository.
