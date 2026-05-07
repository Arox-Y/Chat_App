# Real-Time Chat App

A full-stack real-time chat application built with React, Node.js, Socket.IO, and Firebase Google Authentication.

---

## Features

- Google Sign-In via Firebase Authentication
- Real-time messaging using WebSockets (Socket.IO)
- Last 50 messages loaded on connect
- Sender name, profile picture, and timestamp on every message
- Sent/received messages styled differently (right/left alignment)
- Auto-scroll to latest message

---

## Project Structure

```
chat_app/
├── client/          # React frontend (port 3000)
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Chat.js
│       │   └── Login.js
│       ├── firebase.js
│       ├── socket.js
│       └── App.js
└── server/          # Node.js backend (port 3001)
    └── server.js
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A Firebase project with Google Authentication enabled

---

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd chat_app
```

### 2. Install server dependencies

```bash
cd server
npm install
```

### 3. Install client dependencies

```bash
cd ../client
npm install
```

### 4. Configure Firebase

The Firebase config is already set in `client/src/firebase.js`. If you want to use your own Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Google** as a sign-in provider under Authentication → Sign-in method
4. Copy your Firebase config and replace the values in `client/src/firebase.js`

---

## Running the App

You need **two terminals** open at the same time.

**Terminal 1 — Start the backend server:**

```bash
cd server
node server.js
```

You should see:
```
Server running on http://localhost:3001
```

**Terminal 2 — Start the frontend:**

```bash
cd client
npm start
```

The app will open automatically at `http://localhost:3000`.

---

## Testing with Two Users

To test real-time messaging between two users on the same machine:

1. Open `http://localhost:3000` in a normal browser window → sign in with Account A
2. Open `http://localhost:3000` in an **incognito window** → sign in with Account B
3. Send messages from either window — they should appear on both sides instantly

---

## Notes

- Messages are stored **in memory only**. Restarting the server clears all message history.
- The server allows connections from any `localhost` port, so the frontend can run on 3000, 3001, 3002, etc.
- If you are storing this project inside a OneDrive or Dropbox folder, exclude `node_modules` from sync to avoid slow installations.
