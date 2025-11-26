# Admin Dashboard Frontend Integration Guide

This guide explains how to connect your Next.js/React frontend with the Express backend APIs.

## Backend Setup Complete

The backend provides these APIs:
- Authentication (Login/Register)
- Events Management (CRUD operations)
- Gallery Management (Image upload/delete)
- CCTV Management (Footage upload/delete)

## Frontend Integration

### 1. Environment Configuration

Add to your `.env.local`:
\`\`\`
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

For production, update to your deployed backend URL:
\`\`\`
REACT_APP_API_URL=https://your-backend-domain.com/api
\`\`\`

### 2. Using the API Client

Copy `backend/services/api-client.js` to your frontend's `lib/` or `services/` folder.

### 3. Authentication Example

\`\`\`jsx
import ApiClient from '@/services/api-client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await ApiClient.login(email, password);
      ApiClient.setToken(response.token);
      // Redirect to admin dashboard
      window.location.href = '/admin/dashboard';
    } catch (error) {
      console.error('Login failed:', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Admin email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
\`\`\`

### 4. Events Management Example

\`\`\`jsx
'use client';

import { useEffect, useState } from 'react';
import ApiClient from '@/services/api-client';

export default function EventsManager() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const data = await ApiClient.getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (eventData) => {
    try {
      await ApiClient.createEvent(eventData);
      fetchEvents(); // Refresh list
    } catch (error) {
      console.error('Failed to create event:', error);
    }
  };

  const handleDeleteEvent = async (id) => {
    try {
      await ApiClient.deleteEvent(id);
      fetchEvents(); // Refresh list
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Events Management</h1>
      {events.map((event) => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <button onClick={() => handleDeleteEvent(event.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
\`\`\`

### 5. Gallery Upload Example

\`\`\`jsx
'use client';

import { useRef, useState } from 'react';
import ApiClient from '@/services/api-client';

export default function GalleryUpload() {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileInputRef.current.files[0];

    if (!file) {
      alert('Please select a file');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', e.target.title?.value || file.name);
      formData.append('description', e.target.description?.value || '');

      const response = await ApiClient.uploadGalleryImage(formData);
      console.log('Upload successful:', response);
      
      // Reset form
      e.target.reset();
      setPreview(null);
      alert('Image uploaded successfully');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleUpload}>
      <h2>Upload Gallery Image</h2>
      
      <input
        type="text"
        name="title"
        placeholder="Image title"
      />
      
      <textarea
        name="description"
        placeholder="Image description"
      />
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        required
      />

      {preview && (
        <img src={preview || "/placeholder.svg"} alt="Preview" style={{ maxWidth: '200px' }} />
      )}

      <button type="submit" disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload'}
      </button>
    </form>
  );
}
\`\`\`

### 6. CORS Configuration

The backend is configured with CORS enabled for your frontend URL. Update in backend `.env`:
\`\`\`
FRONTEND_URL=http://localhost:3000
\`\`\`

## Protected Routes

Create a middleware to protect admin pages:

\`\`\`jsx
// middleware/auth-guard.js
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function withAuthGuard(Component) {
  return function ProtectedPage(props) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        router.push('/admin/login');
      } else {
        setIsAuthenticated(true);
      }
      setLoading(false);
    }, [router]);

    if (loading) return <div>Loading...</div>;
    if (!isAuthenticated) return null;

    return <Component {...props} />;
  };
}
\`\`\`

Usage:
\`\`\`jsx
import { withAuthGuard } from '@/middleware/auth-guard';

function AdminDashboard() {
  return <div>Admin Dashboard</div>;
}

export default withAuthGuard(AdminDashboard);
\`\`\`

## Error Handling

All API methods throw errors with descriptive messages. Implement global error handling:

\`\`\`jsx
try {
  await ApiClient.createEvent(eventData);
} catch (error) {
  // error.message contains the backend error message
  console.error('API Error:', error.message);
  // Show user-friendly message
  showNotification(error.message, 'error');
}
\`\`\`

## API Response Format

All successful responses include:
\`\`\`json
{
  "id": 1,
  "message": "Operation successful",
  "data": { ... }
}
\`\`\`

Error responses:
\`\`\`json
{
  "error": "Error description",
  "status": 400
}
\`\`\`

## Testing Endpoints

Use curl or Postman to test:

\`\`\`bash
# Login
curl -X POST http://localhost:5000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"admin@temple.com","password":"password123"}'

# Get Events (no auth required)
curl http://localhost:5000/api/events

# Create Event (auth required)
curl -X POST http://localhost:5000/api/events \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{"title":"New Event","event_date":"2024-01-15"}'

# Upload Image
curl -X POST http://localhost:5000/api/gallery/upload \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -F "image=@/path/to/image.jpg" \\
  -F "title=Gallery Image"
\`\`\`

## File Upload Limits

- Max file size: 5MB (configurable in `.env`)
- Allowed formats: JPEG, PNG, GIF, WebP

## Next Steps

1. Copy the backend files to your server
2. Set up MySQL database with provided SQL script
3. Copy `api-client.js` to your frontend
4. Implement the authentication pages
5. Build admin dashboard components
6. Test endpoints with provided examples

For deployment, update API URLs and database credentials in environment variables.
