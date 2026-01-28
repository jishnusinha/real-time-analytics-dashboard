# Real-Time Analytics Dashboard

## Overview
This project is a full stack real-time dashboard that visualizes live data streams using WebSockets.

It demonstrates how modern applications handle real-time communication between backend services and frontend clients.

## Tech Stack
Frontend:
- React
- Recharts

Backend:
- Node.js
- Express
- WebSockets
- MongoDB

Infrastructure:
- Docker
- Docker Compose

## How It Works
- The backend generates or ingests live data streams.
- WebSockets push updates to connected clients.
- The frontend updates charts and metrics in real time.

## Key Features
- Real-time data streaming
- Live charts and dashboards
- Multi-client WebSocket support
- Clean separation of frontend and backend

## Design Decisions
- WebSockets are used for low-latency updates.
- Stateless backend services.
- Modular frontend component design.

## Use Cases
- Live monitoring dashboards
- Financial or transactional systems
- IoT or telemetry visualization
- Operational analytics platforms

## Future Improvements
- Authentication and role-based views
- Horizontal scaling with Redis-backed WebSocket adapters
- Historical data playback
- Performance optimizations for high-frequency updates

## Local Development (without Docker)

- **Backend**
  - In `backend/`, create a `.env` file with:
    - `MONGO_URI=mongodb://localhost:27017/realtime-analytics`
    - `PORT=4000`
    - `WS_PATH=/ws`
    - `CORS_ORIGIN=http://localhost:3000`
  - Start MongoDB locally.
  - Run:
    - `cd backend`
    - `npm install` (first run only)
    - `npm run dev`

- **Frontend**
  - In `frontend/`:
    - `npm install` (first run only)
    - `npm run dev`
  - Vite will start on `http://localhost:3000`.
  - The app expects the backend at `http://localhost:4000` and WebSockets at `ws://localhost:4000/ws`.

## Running with Docker

Prerequisites:
- Docker
- Docker Compose

From the project root:

- Build and start all services:

```bash
docker-compose up --build
```

- Services:
  - Frontend: `http://localhost:3000`
  - Backend API: `http://localhost:4000`
  - MongoDB: `mongodb://localhost:27017` (mapped from the `mongo` container)

## Architecture

```mermaid
flowchart LR
  userBrowser["ReactDashboard"] -->|"HTTP: /api/metrics/*"| backendApi["ExpressServer"]
  userBrowser -->|"WebSocket: /ws"| wsServer["WebSocketServer"]
  wsServer -->|"persist metrics"| mongoDb["MongoDB"]
  backendApi -->|"query history"| mongoDb
```

The backend generates synthetic metrics, persists them in MongoDB, and broadcasts them over WebSockets.  
The React frontend bootstraps with recent metrics via REST and then stays up to date via the WebSocket stream, so all connected clients see the same live view.


