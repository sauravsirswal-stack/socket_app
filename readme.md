# Socket App

A simple real-time chat application built with **Node.js**, **Express.js**, **Socket.IO**, and **EJS** templating.

This project demonstrates how to create socket rooms to allow real-time messaging between users (1-on-1 chat or group chat) using Socket.IO. Both server and clients can exchange custom events and messages using rooms.

---

## 🚀 Features

✔️ Real-time messaging between connected users  
✔️ Room-based communication (private or group chat)  
✔️ EJS templating for dynamic UI  
✔️ Easy setup and configurable routing  
✔️ Supports multiple message event types

---

## 🧠 How It Works

1. Users connect via Socket.IO  
2. Each user joins a **room** by room ID  
3. The server broadcasts messages to users in the same room  
4. Real-time events are emitted between clients using server routing

Socket.IO rooms are logical groupings — you use `socket.join(roomId)` on the server, and then `io.to(roomId).emit()` to broadcast messages to those clients. This setup enables private or group chats. (Source: our Socket.IO implementation) 

---

## 🛠 Installation

### 📦 Requirements

- Node.js (>= 14.x)
- npm or Yarn

---

### 📥 Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/sauravsirswal-stack/socket_app.git
   cd socket_app
