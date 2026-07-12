# Task Manager Frontend

A full-stack task management application built with Next.js and Tailwind CSS, consuming the [Auth API](https://github.com/Hanc2004/auth-api) backend.

## Live Demo
**App:** `https://task-manager-frontend-jjjp.vercel.app/dashboard`  
**Backend API:** `https://auth-api-2zd0.onrender.com`

## Features
- User registration and login with JWT authentication
- Persistent login state via localStorage and React Context
- Create, edit, and delete tasks with status tracking
- Role-based UI — admin and regular user see different views
- Admin panel with user overview and task completion progress bars
- Protected routes — unauthenticated users redirected to login
- Non-admins redirected away from admin panel automatically
- Responsive design with Tailwind CSS

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **State management:** React Context API
- **Auth:** JWT stored in localStorage
- **Deployment:** Vercel

## Project Structure

## Pages

| Page | Route | Access | Description |
|------|-------|--------|-------------|
| Home | `/` | Public | Redirects based on auth state |
| Login | `/login` | Public | Email/password login form |
| Register | `/register` | Public | New account registration |
| Dashboard | `/dashboard` | Protected | Create, edit, delete tasks |
| Admin Panel | `/admin` | Admin only | User overview + all tasks |

## Role-Based Access

**Regular users:**
- See only their own tasks on the dashboard
- Cannot access the admin panel (redirected to dashboard)

**Admins:**
- See all tasks across all users on the dashboard
- Each task shows the owner's name
- Access to admin panel with user overview cards and completion progress bars
- Full task table showing every task in the system

## Getting Started

### Prerequisites
- Node.js 18+
- Auth API running locally or deployed

### Local Setup
```bash
# Clone the repo
git clone https://github.com/Hanc2004/task-manager-frontend.git
cd task-manager-frontend

# Install dependencies
npm install

# Create environment file
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

# Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Variables

For production, set this to your deployed backend URL in the Vercel dashboard.

## Deployment
The frontend is deployed on Vercel with automatic deployments on every push to `main`. The `NEXT_PUBLIC_API_URL` environment variable is configured in the Vercel dashboard to point to the Render backend.

## Related
- Backend repository: [auth-api](https://github.com/Hanc2004/auth-api)
- Data pipeline: [fintech-pipeline](https://github.com/Hanc2004/fintech-pipeline)