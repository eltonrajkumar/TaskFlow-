# TaskFlow — DevOps-Based Task Management System

A full-stack task manager built with React + Vite, Node.js/Express, MongoDB/Mongoose, JWT authentication, Docker, Jenkins, Docker Swarm, and Nginx.

## Prerequisites
- Node.js 20+
- npm
- MongoDB Atlas account (or a local MongoDB instance)
- Docker Desktop (for containerized run)

## 1. Configure environment
Copy `.env.example` to `backend/.env` and set your MongoDB connection string and JWT secret.

PowerShell:
```powershell
Copy-Item .env.example backend/.env
```

For local development, edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

## 2. Run backend
```powershell
cd backend
npm install
npm run dev
```
API health check: http://localhost:5000/api/health

## 3. Run frontend (new terminal)
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

## 4. Run tests
```powershell
cd backend
npm test
```

## 5. Run with Docker Compose
Set `MONGODB_URI` and `JWT_SECRET` in a root `.env` file (copy `.env.example` to `.env`), then:
```powershell
docker compose up --build
```
Open http://localhost. The frontend is served by Nginx and `/api` is proxied to the backend.

## 6. GitHub
```powershell
git init
git add .
git commit -m "Initial TaskFlow implementation"
git branch -M main
git remote add origin https://github.com/<your-username>/TaskFlow.git
git push -u origin main
```

## 7. Jenkins / Docker Hub
Configure Jenkins credentials:
- `dockerhub`: username/password for Docker Hub.
- `ec2-ssh`: SSH private key credential for deployment (only needed after configuring the deploy stage).

Update the Docker Hub image names in `jenkins/Jenkinsfile` and the deployment command for your EC2 host. Do not commit secrets.

## 8. Docker Swarm
On a Swarm manager, create a `.env` file with `MONGODB_URI`, `JWT_SECRET`, and your Docker Hub image names, then:
```bash
docker swarm init
docker stack deploy -c docker-stack.yml taskflow
docker stack services taskflow
```
The stack file expects prebuilt images. Update image names before deployment.

## Notes
- User passwords are hashed with bcrypt.
- JWT-protected task routes only return tasks belonging to the authenticated user.
- MongoDB Atlas is external to the Docker Compose stack.
- Set Atlas Network Access to allow your development/deployment host. Avoid `0.0.0.0/0` for production if possible.
- The frontend uses `VITE_API_URL` only for direct local development. In Docker, Nginx proxies `/api` to the backend service.
