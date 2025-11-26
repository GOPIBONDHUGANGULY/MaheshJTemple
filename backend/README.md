# Temple Website Admin Backend

Express.js backend for managing temple website content (Events, Gallery, CCTV).

## Setup Instructions

### 1. Install Dependencies
\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Configure Database
- Create a MySQL database named `temple_admin`
- Run the SQL script in `scripts/create-tables.sql` to create tables

### 3. Environment Variables
Copy `.env.example` to `.env` and update:
\`\`\`
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=temple_admin
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
\`\`\`

### 4. Start Server
\`\`\`bash
npm run dev
\`\`\`

Server will run on http://localhost:5000

## API Endpoints

### Authentication
- POST `/api/auth/login` - Admin login
- POST `/api/auth/register` - Create admin user

### Events
- GET `/api/events` - Get all events
- GET `/api/events/:id` - Get single event
- POST `/api/events` - Create event (auth required)
- PUT `/api/events/:id` - Update event (auth required)
- DELETE `/api/events/:id` - Delete event (auth required)

### Gallery
- GET `/api/gallery` - Get all gallery images
- POST `/api/gallery/upload` - Upload image (auth required)
- DELETE `/api/gallery/:id` - Delete image (auth required)

### CCTV
- GET `/api/cctv` - Get all CCTV records
- POST `/api/cctv/upload` - Upload CCTV footage (auth required)
- DELETE `/api/cctv/:id` - Delete CCTV record (auth required)
\`\`\`

## Authentication

All protected endpoints require JWT token in header:
\`\`\`
Authorization: Bearer YOUR_TOKEN_HERE
\`\`\`
