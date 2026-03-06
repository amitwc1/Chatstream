# ChatStream — Random Video Chat Platform

A real-time random video chat platform similar to OmeTV, built with WebRTC for peer-to-peer video/audio communication and Socket.io for signaling.

## Tech Stack

### Frontend
- **React 18** — UI framework
- **TailwindCSS** — Utility-first styling
- **WebRTC** — Peer-to-peer video/audio connections
- **Socket.io Client** — Real-time signaling transport
- **React Router** — Client-side routing
- **Vite** — Build tool & dev server

### Backend
- **Node.js** — Runtime
- **Express** — HTTP framework
- **Socket.io** — WebSocket signaling server

## Project Structure

```
chatstream/
├── client/                     # React frontend
│   ├── stitch/                 # Original UI design references
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ChatPanel.jsx   # Text chat sidebar
│   │   │   ├── Header.jsx      # Landing page header
│   │   │   ├── LandingPage.jsx # Landing page with hero/features
│   │   │   ├── ReportModal.jsx # User report dialog
│   │   │   └── VideoChat.jsx   # Main video chat interface
│   │   ├── context/
│   │   │   └── ChatContext.jsx  # Global chat state provider
│   │   ├── hooks/
│   │   │   └── useChat.js      # Core chat logic hook
│   │   ├── pages/
│   │   │   ├── HomePage.jsx    # Landing page route
│   │   │   └── ChatPage.jsx    # Video chat route
│   │   ├── services/
│   │   │   ├── socket.js       # Socket.io client service
│   │   │   └── webrtc.js       # WebRTC peer connection service
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                     # Node.js backend
│   ├── api/
│   │   └── socket.js          # Socket.io event handlers
│   ├── services/
│   │   └── matchmaking.js     # Queue-based matchmaking logic
│   ├── controllers/
│   │   └── reportController.js # Report REST endpoint
│   ├── server.js              # Express + Socket.io entry
│   ├── .env.example
│   └── package.json
│
├── vercel.json                # Vercel deployment config
├── .gitignore
├── package.json               # Root monorepo scripts
└── README.md
```

## WebRTC Architecture

```
┌──────────┐                    ┌──────────────┐                    ┌──────────┐
│  User A  │                    │   Signaling   │                    │  User B  │
│ (Browser)│                    │    Server     │                    │ (Browser)│
└────┬─────┘                    └──────┬───────┘                    └────┬─────┘
     │                                 │                                 │
     │  1. join_queue                  │                                 │
     ├────────────────────────────────►│                                 │
     │                                 │  2. join_queue                  │
     │                                 │◄────────────────────────────────┤
     │                                 │                                 │
     │  3. match_found (initiator)     │  3. match_found (receiver)     │
     │◄────────────────────────────────┤────────────────────────────────►│
     │                                 │                                 │
     │  4. Create RTCPeerConnection    │                                 │
     │  5. Create Offer (SDP)          │                                 │
     │  6. offer ─────────────────────►│ ── receive_offer ─────────────►│
     │                                 │                                 │
     │                                 │  7. Create Answer (SDP)         │
     │  8. receive_answer ◄────────────│◄── answer ──────────────────────│
     │                                 │                                 │
     │  9. ice_candidate ◄────────────►│◄────────── ice_candidate ──────►│
     │     (Trickle ICE)               │            (Trickle ICE)        │
     │                                 │                                 │
     │◄─────────────── P2P Video/Audio ───────────────────────────────►│
     │                (Direct connection via STUN/TURN)                  │
```

**Flow:**
1. Both users emit `join_queue` to enter the matchmaking pool
2. Server pairs them and sends `match_found` with roles
3. The **initiator** creates an SDP offer and sends it through the signaling server
4. The **receiver** creates an SDP answer and sends it back
5. Both peers exchange ICE candidates for NAT traversal
6. Once ICE negotiation completes, a direct P2P connection is established
7. Video/audio streams flow directly between browsers (not through the server)

**STUN/TURN:** STUN servers help peers discover their public IP. If direct P2P fails (symmetric NAT), a TURN relay server is used as fallback.

## Socket Events

### Client → Server
| Event | Payload | Description |
|-------|---------|-------------|
| `join_queue` | — | Enter matchmaking queue |
| `skip_user` | — | Skip current partner, re-queue |
| `send_message` | `{ message }` | Send text chat message |
| `stop_chat` | — | End session completely |
| `offer` | `{ offer, to }` | WebRTC SDP offer |
| `answer` | `{ answer, to }` | WebRTC SDP answer |
| `ice_candidate` | `{ candidate, to }` | ICE candidate |
| `report_user` | `{ reason }` | Report current partner |

### Server → Client
| Event | Payload | Description |
|-------|---------|-------------|
| `match_found` | `{ role, partnerId }` | Matched with a partner |
| `receive_offer` | `{ offer, from }` | Incoming WebRTC offer |
| `receive_answer` | `{ answer, from }` | Incoming WebRTC answer |
| `ice_candidate` | `{ candidate, from }` | Incoming ICE candidate |
| `receive_message` | `{ message, from, timestamp }` | Incoming chat message |
| `partner_disconnected` | — | Partner left |
| `online_count` | `number` | Current online user count |
| `waiting` | — | Added to queue, waiting |

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone the repository

```bash
git clone https://github.com/username/chatstream.git
cd chatstream
```

### 2. Install dependencies

```bash
# Install all dependencies (root + client + server)
npm run install:all
```

### 3. Configure environment variables

```bash
# Client
cp client/.env.example client/.env
# Edit client/.env and set VITE_BACKEND_URL

# Server
cp server/.env.example server/.env
# Edit server/.env and set CLIENT_URL
```

### 4. Run in development

```bash
# Start both client and server concurrently
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Environment Variables

### Frontend (`client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_BACKEND_URL` | Yes | Backend server URL (e.g., `http://localhost:3001`) |
| `VITE_TURN_SERVER` | No | TURN server URL for NAT traversal fallback |
| `VITE_TURN_USERNAME` | No | TURN server username |
| `VITE_TURN_PASSWORD` | No | TURN server password |

### Backend (`server/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: `3001`) |
| `CLIENT_URL` | Yes | Frontend URL for CORS (e.g., `http://localhost:5173`) |
| `MONGODB_URI` | No | MongoDB connection string (for persistent reports) |
| `TURN_SERVER` | No | TURN server URL |
| `TURN_USERNAME` | No | TURN server username |
| `TURN_PASSWORD` | No | TURN server password |

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Set the following:
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add environment variable `VITE_BACKEND_URL` pointing to your deployed server

### Backend (Render / Railway / Fly.io)

> **Note:** Socket.io requires persistent WebSocket connections, which Vercel serverless functions do not support. Deploy the server to a platform that supports long-running processes.

1. Create a new Web Service on [Render](https://render.com) (or Railway/Fly.io)
2. Set the following:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add environment variable `CLIENT_URL` pointing to your Vercel frontend URL

### After deployment

Update `VITE_BACKEND_URL` in Vercel to match the deployed server URL, and `CLIENT_URL` in the server to match the Vercel frontend URL.

## Features

- **Random matchmaking** — Queue-based pairing system
- **WebRTC video/audio** — Peer-to-peer with STUN/TURN support
- **Text chat** — Real-time messaging alongside video
- **Start / Next / Stop** — Full session lifecycle
- **Mute microphone** — Toggle audio track
- **Toggle camera** — Toggle video track
- **User reporting** — Report inappropriate behavior
- **Connection status** — Real-time connection state indicator
- **Online count** — Live user count

## License

MIT
