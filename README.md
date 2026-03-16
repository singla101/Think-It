# Thinkit - Quick Commerce Platform

A scalable quick commerce platform with three separate applications:
- **thinkit-frontend**: React + Vite frontend application
- **thinkit**: Vanilla TypeScript application
- **thinkit-backend**: FastAPI Python backend

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Python** (v3.12 or higher) - [Download](https://www.python.org/)
- **Poetry** (Python dependency manager) - [Install](https://python-poetry.org/docs/#installation)
- **Git** (for version control)

## 📁 Project Structure

```
Think-It/
├── thinkit/                    # Vanilla TypeScript application
├── thinkit-frontend/           # React + Vite frontend
├── thinkit-backend/            # FastAPI Python backend
└── README.md
```

## 🚀 Quick Start

### 1. Clone/Setup the Repository

```bash
cd Think-It
```

### 2. Setup Frontend (React + Vite)

```bash
cd thinkit-frontend

# Install dependencies
npm install

# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

The frontend includes:
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- React Router for navigation
- Recharts for data visualization

### 3. Setup Vanilla TypeScript Application

```bash
cd thinkit

# Install dependencies
npm install

# For development (using serve)
npm run dev

# Or for static server (http-server)
npm run serve
# Access at http://localhost:8080
```

Features:
- TypeScript compilation
- Vanilla JavaScript (no framework)
- Watch mode for development: `npm run watch`
- Build TypeScript: `npm run build`

### 4. Setup Backend (FastAPI)

```bash
cd thinkit-backend

# Install dependencies using Poetry
poetry install

# Activate the virtual environment
poetry shell

# Start the development server
fastapi dev app/main.py

# The backend will be available at http://localhost:8000
```

The backend includes:
- FastAPI framework
- SQLite database with async support
- JWT authentication
- User authentication with password hashing

API Documentation will be available at:
- OpenAPI/Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🛠️ Development Workflow

### Running All Services Simultaneously

You'll need to open multiple terminals or use a terminal multiplexer:

**Terminal 1 - Frontend (React):**
```bash
cd thinkit-frontend
npm run dev
```

**Terminal 2 - Backend (Python):**
```bash
cd thinkit-backend
poetry shell
fastapi dev app/main.py
```

**Terminal 3 - Vanilla TypeScript (Optional):**
```bash
cd thinkit
npm run dev
```

### Building for Production

**Frontend:**
```bash
cd thinkit-frontend
npm run build
npm run preview
```

**Vanilla TypeScript:**
```bash
cd thinkit
npm run build
```

**Backend:**
```bash
cd thinkit-backend
poetry build
```

## 📝 Configuration

### Frontend (.env setup if needed)
Check `thinkit-frontend/vite.config.ts` for Vite configuration.

### Backend Database
- Default: SQLite (aiosqlite)
- Database configuration is in `thinkit-backend/app/main.py`

### Linting
```bash
cd thinkit-frontend
npm run lint
```

## 🧪 Testing & Quality

### Frontend Linting
```bash
cd thinkit-frontend
npm run lint
```

### TypeScript Checking
```bash
# In any TypeScript project
npm run build
```

## 🔗 API Integration

The frontend is configured to communicate with the backend API. Update the API base URL in:
- **thinkit-frontend**: `src/lib/api.ts`
- **thinkit**: `js/utils/api.ts`

Default backend URL: `http://localhost:8000`

## 📚 Useful Commands

| Command | Location | Purpose |
|---------|----------|---------|
| `npm run dev` | thinkit-frontend | Start Vite dev server |
| `npm run build` | thinkit-frontend | Build for production |
| `npm run lint` | thinkit-frontend | Run ESLint |
| `fastapi dev app/main.py` | thinkit-backend | Start FastAPI server |
| `npm run watch` | thinkit | Watch TypeScript files |
| `npm run serve` | thinkit | Serve static files |

## 🔐 Authentication

The backend uses JWT for authentication:
- Password hashing with bcrypt
- JWT token generation and validation
- Check `thinkit-backend/app/main.py` for auth implementation

## 📦 Dependencies

### Frontend
- React, React DOM, React Router Dom
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for analytics
- ESLint for code quality

### Backend
- FastAPI with standard extras
- psycopg for PostgreSQL (if needed)
- aiosqlite for async SQLite
- PyJWT for JWT tokens
- passlib with bcrypt for password hashing

## 🐛 Troubleshooting

### Port Already in Use
If ports are already in use, you can specify different ports:

**Frontend:**
```bash
npm run dev -- --port 5174
```

**Backend:**
```bash
fastapi dev app/main.py --port 8001
```

### Poetry Issues
```bash
# Update Poetry
poetry self update

# Clear cache
poetry cache clear . --all

# Reinstall dependencies
poetry install --no-cache
```

### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📖 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 📄 License

MIT

## 👥 Contributing

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For issues or questions, please refer to the individual README files:
- [thinkit-frontend/README.md](./thinkit-frontend/README.md)
- [thinkit-backend/README.md](./thinkit-backend/README.md)
- [thinkit/README.md](./thinkit/README.md)
